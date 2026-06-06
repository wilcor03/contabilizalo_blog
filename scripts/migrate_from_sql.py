#!/usr/bin/env python3
"""
migrate_from_sql.py — ETL directo desde el dump phpMyAdmin, SIN servidor MySQL.

Lee COMPLEMENTARY_DATA/admin_conta_blog.sql, extrae posts, categorías, imágenes,
archivos y vídeos, y escribe los JSON listos para Next.js modo local:

  ../public/data/posts.json
  ../public/data/categories.json

Variables de entorno (scripts/.env o variables de sistema):
  LARAVEL_ROOT       — clon Laravel v1 (default: ../contabilizalo_laravel_v1.0.0)
  MEDIA_BASE_URL     — URL raíz de public/media/ (default: http://localhost:3000/media)
  CURRENT_SITE_URL   — URL canónica antigua (para reescribir imgs en el HTML)
  REFERENCE_SQL_PATH — ruta absoluta al .sql (opcional)

Uso:
  cd scripts
  python migrate_from_sql.py
  python migrate_from_sql.py --sql /ruta/al/dump.sql
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from typing import Any

from bs4 import BeautifulSoup
import bleach
from dotenv import load_dotenv
from tqdm import tqdm

# Consola Windows (cp1252) no imprime bien algunos Unicode; UTF-8 evita fallos al finalizar.
if sys.platform == "win32":
    for _stream in (sys.stdout, sys.stderr):
        try:
            _stream.reconfigure(encoding="utf-8")
        except (AttributeError, OSError):
            pass

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------

SCRIPT_DIR = Path(__file__).parent.resolve()
load_dotenv(SCRIPT_DIR / ".env")

MEDIA_BASE_URL = os.getenv("MEDIA_BASE_URL", "http://localhost:3000/media").rstrip("/")
CURRENT_SITE_URL = os.getenv("CURRENT_SITE_URL", "https://contabilizalo.com").rstrip("/")
LARAVEL_ROOT = os.getenv("LARAVEL_ROOT", str(SCRIPT_DIR.parent.parent / "contabilizalo_laravel_v1.0.0"))

PUBLIC_DATA = SCRIPT_DIR.parent / "public" / "data"

MORPH_POST = "App\\Models\\Blog\\Post"

# type_files.id → fileType slug usado en el frontend
TYPE_FILE_MAP: dict[int, str] = {1: "pdf", 2: "excel", 3: "ppt", 4: "txt", 5: "word"}

ALLOWED_TAGS = [
    "p", "br", "strong", "b", "em", "i", "u", "s",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li", "blockquote", "pre", "code",
    "a", "img", "table", "thead", "tbody", "tr", "th", "td",
    "div", "span", "iframe", "figure", "figcaption",
]
ALLOWED_ATTRS: dict[str, list[str]] = {
    "a": ["href", "title", "target", "rel"],
    "img": ["src", "alt", "title", "width", "height", "loading"],
    "iframe": ["src", "width", "height", "allowfullscreen", "frameborder", "allow"],
    "td": ["colspan", "rowspan"],
    "th": ["colspan", "rowspan", "scope"],
    "*": ["class"],
}

# ---------------------------------------------------------------------------
# SQL dump parser
# ---------------------------------------------------------------------------

class SqlDumpParser:
    """
    Parsea un dump phpMyAdmin y devuelve los datos como dict de tabla → list[dict].
    Maneja: multi-row INSERTs, escape MySQL (\', \\, \\n, \\r, \\t, \\0), NULL, números.
    """

    def parse_file(self, path: Path) -> dict[str, list[dict]]:
        print(f"Leyendo dump: {path} ({path.stat().st_size // 1024 // 1024} MiB)…")
        text = path.read_text(encoding="utf-8", errors="replace")
        tables: dict[str, list[dict]] = {}
        for m in re.finditer(
            r"INSERT INTO `(\w+)` \(([^)]+)\) VALUES\s*\n?",
            text,
        ):
            table_name = m.group(1)
            col_raw = m.group(2)
            columns = [c.strip().strip("`") for c in col_raw.split(",")]
            values_start = m.end()
            # Find the end of this INSERT (first ';' outside any string)
            values_end = self._find_statement_end(text, values_start)
            values_text = text[values_start:values_end]
            rows = self._parse_rows(values_text, columns)
            if table_name not in tables:
                tables[table_name] = []
            tables[table_name].extend(rows)

        totals = {t: len(r) for t, r in tables.items()}
        print("Tablas encontradas:", json.dumps(totals, ensure_ascii=False))
        return tables

    # ------------------------------------------------------------------

    @staticmethod
    def _find_statement_end(text: str, start: int) -> int:
        i = start
        n = len(text)
        in_str = False
        while i < n:
            c = text[i]
            if in_str:
                if c == "\\" and i + 1 < n:
                    i += 2
                    continue
                if c == "'":
                    in_str = False
            else:
                if c == "'":
                    in_str = True
                elif c == ";":
                    return i
            i += 1
        return n

    @staticmethod
    def _unescape(s: str) -> str:
        return (
            s.replace("\\'", "'")
             .replace("\\\\", "\\")
             .replace("\\n", "\n")
             .replace("\\r", "\r")
             .replace("\\t", "\t")
             .replace("\\0", "\x00")
        )

    def _parse_rows(self, text: str, columns: list[str]) -> list[dict]:
        rows: list[dict] = []
        i = 0
        n = len(text)
        while i < n:
            # Find next '('
            while i < n and text[i] != "(":
                i += 1
            if i >= n:
                break
            i += 1  # consume '('
            values = self._parse_one_row(text, i)
            if values is None:
                break
            raw_vals, i = values
            row = dict(zip(columns, raw_vals))
            rows.append(row)
        return rows

    def _parse_one_row(self, text: str, start: int) -> tuple[list[Any], int] | None:
        """Returns (values_list, new_index) after the closing ')'."""
        values: list[Any] = []
        i = start
        n = len(text)

        while i < n:
            # Skip whitespace
            while i < n and text[i] in " \t\n\r":
                i += 1
            if i >= n:
                break

            c = text[i]

            if c == ")":
                i += 1
                break

            if c == ",":
                i += 1
                continue

            # NULL
            if text[i : i + 4] == "NULL":
                values.append(None)
                i += 4
                continue

            # String
            if c == "'":
                i += 1
                chars: list[str] = []
                while i < n:
                    ch = text[i]
                    if ch == "\\" and i + 1 < n:
                        nc = text[i + 1]
                        escape_map = {
                            "'": "'", "\\": "\\", "n": "\n",
                            "r": "\r", "t": "\t", "0": "\x00",
                        }
                        chars.append(escape_map.get(nc, nc))
                        i += 2
                    elif ch == "'":
                        # Handle '' as escaped quote (SQL standard)
                        if i + 1 < n and text[i + 1] == "'":
                            chars.append("'")
                            i += 2
                        else:
                            i += 1
                            break
                    else:
                        chars.append(ch)
                        i += 1
                values.append("".join(chars))
                continue

            # Number / unquoted token
            j = i
            depth = 0
            while j < n:
                ch = text[j]
                if ch == "(":
                    depth += 1
                elif ch == ")":
                    if depth == 0:
                        break
                    depth -= 1
                elif ch == "," and depth == 0:
                    break
                j += 1
            raw = text[i:j].strip()
            if raw == "":
                i = j
                continue
            try:
                values.append(float(raw) if "." in raw else int(raw))
            except ValueError:
                values.append(raw)
            i = j

        return values, i


# ---------------------------------------------------------------------------
# HTML cleaning (same as migrate.py)
# ---------------------------------------------------------------------------

def _build_file_url_map(files: list[dict]) -> dict[int, str]:
    m: dict[int, str] = {}
    for f in files:
        fid = f.get("id")
        url = _media_url(f.get("path"), f.get("encode_name"))
        if fid and url:
            m[int(fid)] = url
    return m


def _media_url(path: str | None, encode_name: str | None) -> str | None:
    p = (path or "").replace("\\", "/").strip("/")
    enc = (encode_name or "").strip()
    if not enc:
        return None
    rel = f"{p}/{enc}" if p else enc
    # Mismo origen: rutas relativas sirven en cualquier puerto (3000, 3001, …)
    if "localhost" in MEDIA_BASE_URL.lower() or MEDIA_BASE_URL == "":
        return f"/media/{rel}"
    return f"{MEDIA_BASE_URL.rstrip('/')}/{rel}"


def _media_base_for_html() -> str:
    """Prefijo para reescritura en HTML (coherente con _media_url)."""
    if "localhost" in MEDIA_BASE_URL.lower() or MEDIA_BASE_URL == "":
        return "/media"
    return MEDIA_BASE_URL.rstrip("/")


def clean_html(raw_html: str | None, file_url_map: dict[int, str]) -> str:
    if not raw_html:
        return ""
    soup = BeautifulSoup(raw_html, "html.parser")
    base = _media_base_for_html()

    for a in soup.find_all("a", href=True):
        href = (a.get("href") or "").strip()
        m = re.search(r"file-download/(\d+)", href, re.IGNORECASE)
        if m:
            fid = int(m.group(1))
            if fid in file_url_map:
                a["href"] = file_url_map[fid]

    legacy_lower = CURRENT_SITE_URL.lower()
    for img in soup.find_all("img"):
        src = (img.get("src") or "").strip()
        if not src:
            continue
        low = src.lower()
        if low.startswith("/images/"):
            img["src"] = f"{base}{src}"
        elif low.startswith("images/"):
            img["src"] = f"{base}/{src}"
        elif legacy_lower in low and "/images/" in low:
            tail = src.split("/images/", 1)[-1]
            img["src"] = f"{base}/images/{tail}"
        elif low.startswith("/storage/"):
            img["src"] = f"{base}{src[len('/storage'):]}"
        elif low.startswith(f"{legacy_lower}/storage/"):
            idx = low.find("/storage/")
            tail = src[idx + len("/storage"):]
            img["src"] = f"{base}{tail}"
        img["loading"] = "lazy"

    for p in soup.find_all("p"):
        if not p.get_text(strip=True) and not p.find("img") and not p.find("iframe"):
            p.decompose()

    return bleach.clean(
        str(soup),
        tags=ALLOWED_TAGS,
        attributes=ALLOWED_ATTRS,
        strip=True,
    ).strip()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _int(v: Any) -> int | None:
    try:
        return int(v)
    except (TypeError, ValueError):
        return None


def _str(v: Any) -> str:
    if v is None:
        return ""
    return str(v)


def _keywords(raw: str | None) -> list[str]:
    if not raw:
        return []
    return [k.strip() for k in raw.split(",") if k.strip()]


def _make_id(prefix: str, legacy_id: int) -> str:
    return f"{prefix}-{legacy_id}"


def _to_iso(v: Any) -> str | None:
    if v is None:
        return None
    s = str(v).strip()
    return s if s else None


def _normalize_post_status(raw: Any) -> str:
    """Laravel v1 usa 'public' para publicados; el front Next espera 'publish'."""
    s = _str(raw).strip().lower()
    if s in ("publish", "published", "public"):
        return "publish"
    return "draft"


# ---------------------------------------------------------------------------
# Main migration
# ---------------------------------------------------------------------------

def run(sql_path: Path) -> None:
    parser = SqlDumpParser()
    tables = parser.parse_file(sql_path)

    # ---- Look-up tables ----
    categories_raw = tables.get("categories", [])
    users_raw = tables.get("users", [])
    images_raw = tables.get("images", [])
    files_raw = tables.get("files", [])
    fileables_raw = tables.get("fileables", [])
    videos_raw = tables.get("videos", [])
    videoables_raw = tables.get("videoables", [])
    posts_raw = tables.get("posts", [])

    # categories: id → doc
    cats: dict[int, dict] = {}
    for row in categories_raw:
        cid = _int(row.get("id"))
        if cid is None:
            continue
        slug_val = _str(row.get("slug")) or f"categoria-{cid}"
        cats[cid] = {
            "_id": _make_id("category", cid),
            "_type": "category",
            "legacyId": cid,
            "title": _str(row.get("title")) or f"Categoría {cid}",
            "slug": {"_type": "slug", "current": slug_val},
            "description": _str(row.get("description")),
            "seoTitle": _str(row.get("title")),
            "seoDescription": _str(row.get("meta_description")),
            "seoKeywords": _keywords(row.get("meta_keywords")),
            "_createdAt": _to_iso(row.get("created_at")),
            "_updatedAt": _to_iso(row.get("updated_at")),
        }

    # users: id → author doc
    authors: dict[int, dict] = {}
    for row in users_raw:
        uid = _int(row.get("id"))
        if uid is None:
            continue
        authors[uid] = {
            "_id": _make_id("author", uid),
            "_type": "author",
            "legacyId": uid,
            "name": _str(row.get("name")) or "Autor",
        }

    # files: id → dict (for url map and fileable lookup)
    files_by_id: dict[int, dict] = {}
    for row in files_raw:
        fid = _int(row.get("id"))
        if fid is None:
            continue
        files_by_id[fid] = row

    file_url_map = _build_file_url_map(files_raw)

    # fileables: post_id → list[file_id]
    post_files: dict[int, list[int]] = {}
    for row in fileables_raw:
        if _str(row.get("fileable_type")) == MORPH_POST:
            pid = _int(row.get("fileable_id"))
            fid = _int(row.get("file_id"))
            if pid and fid:
                post_files.setdefault(pid, []).append(fid)

    # images: post_id → first image (featured)
    featured_image_by_post: dict[int, dict] = {}
    for row in images_raw:
        if _str(row.get("imageable_type")) != MORPH_POST:
            continue
        pid = _int(row.get("imageable_id"))
        if pid is None:
            continue
        if pid in featured_image_by_post:
            continue  # keep first
        url = _media_url(row.get("path"), row.get("encode_name"))
        if url:
            featured_image_by_post[pid] = {
                "_type": "image",
                "url": url,
                "alt": _str(row.get("alt")) or "",
            }

    # videos: id → dict
    videos_by_id: dict[int, dict] = {}
    for row in videos_raw:
        vid = _int(row.get("id"))
        if vid is None:
            continue
        videos_by_id[vid] = row

    # videoables: post_id → list[video_id]
    post_videos: dict[int, list[int]] = {}
    for row in videoables_raw:
        if _str(row.get("videoable_type")) == MORPH_POST:
            pid = _int(row.get("videoable_id"))
            vid = _int(row.get("video_id"))
            if pid and vid:
                post_videos.setdefault(pid, []).append(vid)

    # ---- Process posts ----
    posts_by_id: dict[int, dict] = {}
    print(f"Procesando {len(posts_raw)} posts…")
    for row in tqdm(posts_raw, unit="post"):
        pid = _int(row.get("id"))
        if pid is None:
            continue
        slug_val = _str(row.get("slug")).strip() or f"post-{pid}"
        status = _normalize_post_status(row.get("status"))

        # HTML body
        body_html = clean_html(_str(row.get("description")), file_url_map)

        # Category reference
        cat_id = _int(row.get("category_id"))
        category_doc = cats.get(cat_id) if cat_id else None

        # Author reference
        user_id = _int(row.get("user_id"))
        author_doc = authors.get(user_id) if user_id else None

        # Featured image
        feat_img = featured_image_by_post.get(pid)

        # Videos
        video_list = []
        for idx, vid in enumerate(post_videos.get(pid, [])):
            vrow = videos_by_id.get(vid)
            if vrow:
                video_list.append({
                    "_key": f"v{pid}-{idx}",
                    "_type": "videoEmbed",
                    "title": _str(vrow.get("title")),
                    "youtubeUrl": _str(vrow.get("url")),
                })

        # Downloadable files
        dl_files = []
        for idx, fid in enumerate(post_files.get(pid, [])):
            frow = files_by_id.get(fid)
            if not frow:
                continue
            furl = file_url_map.get(fid)
            if not furl:
                continue
            type_id = _int(frow.get("type_file_id")) or 0
            dl_files.append({
                "_key": f"f{pid}-{idx}",
                "_type": "downloadableFile",
                "title": _str(frow.get("title")) or _str(frow.get("original_name")),
                "fileUrl": furl,
                "fileType": TYPE_FILE_MAP.get(type_id, "pdf"),
                "downloads": _int(frow.get("downloads")) or 0,
            })

        # Related posts from complements JSON
        related_ids: list[int] = []
        complements_raw = row.get("complements")
        if complements_raw:
            try:
                comp = json.loads(_str(complements_raw))
                for k in ("related_post_ids", "relatedPostIds", "related"):
                    if isinstance(comp.get(k), list):
                        related_ids = [int(x) for x in comp[k] if x]
                        break
            except (json.JSONDecodeError, ValueError, TypeError):
                pass

        post_doc = {
            "_id": _make_id("post", pid),
            "_type": "post",
            "legacyId": pid,
            "title": _str(row.get("title")),
            "slug": {"_type": "slug", "current": slug_val},
            "status": status,
            "publishedAt": _to_iso(row.get("created_at")),
            "_updatedAt": _to_iso(row.get("updated_at")),
            "seoTitle": _str(row.get("title")),
            "seoDescription": _str(row.get("meta_description")),
            "seoKeywords": _keywords(row.get("meta_keywords")),
            "category": {
                "_id": category_doc["_id"],
                "title": category_doc["title"],
                "slug": category_doc["slug"],
                "description": category_doc.get("description"),
                "seoTitle": category_doc.get("seoTitle"),
                "seoDescription": category_doc.get("seoDescription"),
            } if category_doc else None,
            "author": {
                "_id": author_doc["_id"],
                "name": author_doc["name"],
            } if author_doc else None,
            "featuredImage": feat_img,
            "bodyHtml": body_html,
            "videos": video_list or None,
            "downloadableFiles": dl_files or None,
            "_relatedPostLegacyIds": related_ids or None,  # resolved in second pass
        }
        posts_by_id[pid] = post_doc

    # Second pass: resolve relatedPosts references
    print("Resolviendo relatedPosts…")
    for post in posts_by_id.values():
        related_ids = post.pop("_relatedPostLegacyIds", None) or []
        resolved = []
        for rid in related_ids:
            rp = posts_by_id.get(rid)
            if rp:
                resolved.append({
                    "_id": rp["_id"],
                    "title": rp["title"],
                    "slug": rp["slug"],
                    "featuredImage": rp.get("featuredImage"),
                    "status": rp.get("status"),
                    "publishedAt": rp.get("publishedAt"),
                })
        post["relatedPosts"] = resolved or None

    # ---- Write output ----
    PUBLIC_DATA.mkdir(parents=True, exist_ok=True)

    posts_list = list(posts_by_id.values())
    cats_list = [
        {
            "_id": c["_id"],
            "title": c["title"],
            "slug": c["slug"],
            "description": c.get("description"),
            "seoTitle": c.get("seoTitle"),
            "seoDescription": c.get("seoDescription"),
        }
        for c in cats.values()
    ]

    posts_file = PUBLIC_DATA / "posts.json"
    cats_file = PUBLIC_DATA / "categories.json"

    with open(posts_file, "w", encoding="utf-8") as f:
        json.dump(posts_list, f, ensure_ascii=False, default=str, indent=None)
    with open(cats_file, "w", encoding="utf-8") as f:
        json.dump(cats_list, f, ensure_ascii=False, default=str, indent=None)

    published = sum(1 for p in posts_list if p.get("status") == "publish")
    print(f"\nOK: {len(posts_list)} posts ({published} publicados) -> {posts_file}")
    print(f"OK: {len(cats_list)} categorias -> {cats_file}")
    print(f"\nEn .env.local configura:")
    print(f"  NEXT_PUBLIC_BLOG_DATA_SOURCE=local")
    print(f"  NEXT_PUBLIC_MEDIA_BASE_URL={MEDIA_BASE_URL}")


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def resolve_sql_path(arg: str | None) -> Path:
    if arg:
        p = Path(arg)
        if not p.is_file():
            print(f"ERROR: No existe el archivo SQL: {p}", file=sys.stderr)
            sys.exit(1)
        return p

    # From REFERENCE_SQL_PATH env
    env_path = os.getenv("REFERENCE_SQL_PATH", "").strip()
    if env_path:
        p = Path(env_path)
        if p.is_file():
            return p

    # From LARAVEL_ROOT
    root = Path(LARAVEL_ROOT)
    default = root / "COMPLEMENTARY_DATA" / "admin_conta_blog.sql"
    if default.is_file():
        return default

    print(
        "ERROR: No se encontró el dump SQL.\n"
        "  Define LARAVEL_ROOT o REFERENCE_SQL_PATH en scripts/.env, "
        "o pasa --sql /ruta/al/dump.sql",
        file=sys.stderr,
    )
    sys.exit(1)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="ETL desde dump SQL a public/data/*.json")
    ap.add_argument("--sql", default=None, help="Ruta absoluta al archivo .sql")
    args = ap.parse_args()

    sql_path = resolve_sql_path(args.sql)
    run(sql_path)
