#!/usr/bin/env python3
"""
ETL Script: admin_conta_blog (MySQL legado, solo migración) → NDJSON para import en Sanity.io
Contabilizalo.com — Migración Jamstack

El sitio v2 no usa MySQL en runtime: el contenido operativo vive en Sanity tras
`sanity dataset import`. Este script lee una copia del legado Laravel.

Uso:
    pip install -r requirements.txt
    cp .env.example .env          # rellenar con credenciales reales
    python migrate.py

Genera en ./output/:
    - authors.ndjson
    - categories.ndjson
    - posts.ndjson
    - migration_report.json
    - migration_errors.log
"""

import os
import sys
import json
import re
import logging
import datetime
from pathlib import Path
from typing import Optional

import mysql.connector
import bleach
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from tqdm import tqdm

from lib_migration import (
    MORPH_POST,
    media_absolute_url,
)

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------

load_dotenv()

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "port": int(os.getenv("DB_PORT", 3306)),
    "database": os.getenv("DB_NAME", "admin_conta_blog"),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", ""),
    "charset": "utf8mb4",
    "use_unicode": True,
}

CURRENT_SITE_URL = os.getenv("CURRENT_SITE_URL", "https://contabilizalo.com").rstrip("/")
# URL base donde Next.js servirá los archivos copiados a public/media/ (ver copy_storage_assets.py)
MEDIA_BASE_URL = os.getenv("MEDIA_BASE_URL", f"{CURRENT_SITE_URL}/media").rstrip("/")
LARAVEL_ROOT = os.getenv("LARAVEL_ROOT", "").strip()
BATCH_SIZE = int(os.getenv("BATCH_SIZE", 100))

OUTPUT_DIR = Path(__file__).parent / "output"
OUTPUT_DIR.mkdir(exist_ok=True)

# Tags HTML permitidos en el contenido final (whitelist segura)
ALLOWED_TAGS = [
    "p", "br", "strong", "b", "em", "i", "u", "s", "strike",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "ul", "ol", "li",
    "blockquote", "pre", "code",
    "a", "img",
    "table", "thead", "tbody", "tr", "th", "td",
    "div", "span",
    "iframe",  # para YouTube embeds
    "figure", "figcaption",
]

ALLOWED_ATTRS = {
    "a": ["href", "title", "target", "rel"],
    "img": ["src", "alt", "title", "width", "height", "loading"],
    "iframe": ["src", "width", "height", "allowfullscreen", "frameborder", "allow"],
    "td": ["colspan", "rowspan"],
    "th": ["colspan", "rowspan", "scope"],
    "*": ["class"],
}

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.StreamHandler(sys.stdout),
        logging.FileHandler(OUTPUT_DIR / "migration_errors.log", encoding="utf-8"),
    ],
)
logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def make_sanity_id(prefix: str, legacy_id: int) -> str:
    """Genera un _id determinista para Sanity basado en el ID MySQL."""
    return f"{prefix}-{legacy_id}"


def clean_html(raw_html: Optional[str], file_id_to_url: dict[int, str]) -> str:
    """
    Limpia HTML generado por Summernote:
    - Enlaces file-download/{id} → URL estática /media/... (misma relación que en BD).
    - Imágenes /images/ y /storage/uploads/ → prefijo MEDIA_BASE_URL (en localhost, /media).
    - bleach whitelist.
    """
    if not raw_html:
        return ""

    base = (
        "/media"
        if "localhost" in MEDIA_BASE_URL.lower() or not MEDIA_BASE_URL.strip()
        else MEDIA_BASE_URL.rstrip("/")
    )

    soup = BeautifulSoup(raw_html, "html.parser")

    # Enlaces de descarga Laravel route('file.download', $file)
    for a in soup.find_all("a", href=True):
        href = (a.get("href") or "").strip()
        m = re.search(r"file-download/(\d+)", href, re.IGNORECASE)
        if m:
            fid = int(m.group(1))
            if fid in file_id_to_url:
                a["href"] = file_id_to_url[fid]

    for img in soup.find_all("img"):
        src = (img.get("src") or "").strip()
        if not src:
            continue
        low = src.lower()
        legacy = CURRENT_SITE_URL.lower()

        if low.startswith("/images/"):
            img["src"] = f"{base}{src}"
        elif low.startswith("images/"):
            img["src"] = f"{base}/{src}"
        elif legacy in low and "/images/" in low:
            tail = src.split("/images/", 1)[-1]
            img["src"] = f"{base}/images/{tail}"
        elif low.startswith("/storage/"):
            img["src"] = f"{base}{src[len('/storage'):]}"
        elif low.startswith(f"{legacy}/storage/"):
            idx = low.find("/storage/")
            tail = src[idx + len("/storage") :]
            img["src"] = f"{base}{tail}"

        img["loading"] = "lazy"

    # Eliminar párrafos completamente vacíos
    for p in soup.find_all("p"):
        if not p.get_text(strip=True) and not p.find("img") and not p.find("iframe"):
            p.decompose()

    cleaned = bleach.clean(
        str(soup),
        tags=ALLOWED_TAGS,
        attributes=ALLOWED_ATTRS,
        strip=True,
    )
    return cleaned.strip()


def parse_keywords(raw: Optional[str]) -> list[str]:
    """Convierte 'contabilidad, nómina, DIAN' en ['contabilidad', 'nómina', 'DIAN']."""
    if not raw:
        return []
    return [kw.strip() for kw in raw.split(",") if kw.strip()]


def to_iso(dt) -> Optional[str]:
    """Convierte datetime de MySQL a string ISO 8601."""
    if dt is None:
        return None
    if isinstance(dt, datetime.datetime):
        return dt.isoformat()
    return str(dt)


def normalize_post_status(raw) -> str:
    """Laravel v1 usa 'public' para publicados; el schema Next/Sanity usa 'publish'."""
    s = (str(raw or "")).strip().lower()
    if s in ("publish", "published", "public"):
        return "publish"
    return "draft"


def image_url(path: Optional[str], encode_name: Optional[str]) -> Optional[str]:
    """URL pública de imagen bajo /media/... (copiada desde Laravel public/)."""
    return media_absolute_url(path, encode_name, MEDIA_BASE_URL)


def file_url(path: Optional[str], encode_name: Optional[str]) -> Optional[str]:
    """URL pública de archivo bajo /media/... (copiado desde Laravel storage/)."""
    return media_absolute_url(path, encode_name, MEDIA_BASE_URL)


def build_file_id_url_map(cursor) -> dict[int, str]:
    """Mapa file.id → URL final (para reescribir enlaces file-download en el HTML)."""
    cursor.execute("SELECT id, path, encode_name FROM files")
    out: dict[int, str] = {}
    for row in cursor.fetchall():
        u = media_absolute_url(row["path"], row["encode_name"], MEDIA_BASE_URL)
        if u:
            out[int(row["id"])] = u
    return out


def fetch_duplicate_slugs(cursor) -> list[dict]:
    """Slugs duplicados (riesgo SEO): no se deben alterar slugs desde la BD."""
    cursor.execute(
        """
        SELECT slug, COUNT(*) AS cnt, GROUP_CONCAT(id ORDER BY id) AS post_ids
        FROM posts
        WHERE slug IS NOT NULL AND TRIM(slug) <> ''
        GROUP BY slug
        HAVING cnt > 1
        """
    )
    return list(cursor.fetchall())


def export_files_manifest(cursor, path: Path) -> None:
    """Lista todos los archivos con posts relacionados (pivot fileables)."""
    cursor.execute(
        """
        SELECT f.id, f.title, f.original_name, f.encode_name, f.path, f.downloads, f.type_file_id,
               GROUP_CONCAT(DISTINCT CONCAT(fa.fileable_id) ORDER BY fa.fileable_id) AS post_ids
        FROM files f
        INNER JOIN fileables fa ON fa.file_id = f.id
        WHERE fa.fileable_type = %s
        GROUP BY f.id, f.title, f.original_name, f.encode_name, f.path, f.downloads, f.type_file_id
        ORDER BY f.id
        """,
        (MORPH_POST,),
    )
    rows = cursor.fetchall()
    manifest = []
    for row in rows:
        pid_raw = row.get("post_ids") or ""
        post_ids = [int(x) for x in pid_raw.split(",") if x.isdigit()]
        manifest.append({
            "id": row["id"],
            "title": row["title"],
            "original_name": row["original_name"],
            "encode_name": row["encode_name"],
            "path": row["path"],
            "downloads": row["downloads"],
            "type_file_id": row["type_file_id"],
            "post_ids": post_ids,
            "public_url": media_absolute_url(row["path"], row["encode_name"], MEDIA_BASE_URL),
        })
    with open(path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2, default=str)
    logger.info(f"Manifest de archivos: {len(manifest)} registros → {path}")


def export_images_manifest(cursor, path: Path) -> None:
    """Imágenes de posts con URL pública bajo /media/..."""
    cursor.execute(
        """
        SELECT i.id, i.alt, i.path, i.encode_name, i.original_name, i.imageable_id AS post_id
        FROM images i
        WHERE i.imageable_type = %s
        ORDER BY i.id
        """,
        (MORPH_POST,),
    )
    rows = cursor.fetchall()
    manifest = []
    for row in rows:
        manifest.append({
            "id": row["id"],
            "post_id": row["post_id"],
            "alt": row["alt"],
            "path": row["path"],
            "encode_name": row["encode_name"],
            "original_name": row["original_name"],
            "public_url": media_absolute_url(row["path"], row["encode_name"], MEDIA_BASE_URL),
        })
    with open(path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2, default=str)
    logger.info(f"Manifest de imágenes: {len(manifest)} registros → {path}")


# ---------------------------------------------------------------------------
# Database queries
# ---------------------------------------------------------------------------


def fetch_authors(cursor) -> dict[int, dict]:
    """Extrae los autores (users) de la base de datos."""
    cursor.execute("SELECT id, name, email, created_at FROM users ORDER BY id")
    rows = cursor.fetchall()
    authors = {}
    for row in rows:
        author_id = row["id"]
        authors[author_id] = {
            "_id": make_sanity_id("author", author_id),
            "_type": "author",
            "legacyId": author_id,
            "name": row["name"] or f"Autor {author_id}",
            "email": row["email"] or "",
            "_createdAt": to_iso(row["created_at"]),
        }
    logger.info(f"Authors extraídos: {len(authors)}")
    return authors


def fetch_categories(cursor) -> dict[int, dict]:
    """Extrae las categorías (incluye slug SEO desde la columna MySQL `categories.slug`)."""
    cursor.execute(
        "SELECT id, title, slug, description, meta_keywords, meta_description, "
        "related_post_id, created_at, updated_at FROM categories ORDER BY id"
    )
    rows = cursor.fetchall()
    categories = {}
    for row in rows:
        cat_id = row["id"]
        categories[cat_id] = {
            "_id": make_sanity_id("category", cat_id),
            "_type": "category",
            "legacyId": cat_id,
            "title": row["title"] or f"Categoría {cat_id}",
            "slug": {"_type": "slug", "current": row["slug"] or f"categoria-{cat_id}"},
            "description": row["description"] or "",
            "seoTitle": row["title"] or "",
            "seoDescription": row["meta_description"] or "",
            "seoKeywords": parse_keywords(row["meta_keywords"]),
            "relatedPostLegacyId": row["related_post_id"],
            "_createdAt": to_iso(row["created_at"]),
            "_updatedAt": to_iso(row["updated_at"]),
        }
    logger.info(f"Categories extraídas: {len(categories)}")
    return categories


def fetch_images_for_post(cursor, post_id: int) -> list[dict]:
    """Obtiene todas las imágenes asociadas a un post."""
    cursor.execute(
        "SELECT id, alt, path, encode_name, original_name "
        "FROM images "
        "WHERE imageable_type = %s AND imageable_id = %s "
        "ORDER BY id",
        (MORPH_POST, post_id),
    )
    return cursor.fetchall()


def fetch_videos_for_post(cursor, post_id: int) -> list[dict]:
    """Obtiene los videos asociados a un post via tabla pivot videoables."""
    cursor.execute(
        "SELECT v.id, v.title, v.url "
        "FROM videos v "
        "INNER JOIN videoables va ON va.video_id = v.id "
        "WHERE va.videoable_type = %s AND va.videoable_id = %s",
        (MORPH_POST, post_id),
    )
    return cursor.fetchall()


def fetch_files_for_post(cursor, post_id: int) -> list[dict]:
    """Obtiene los archivos descargables asociados a un post via tabla pivot fileables."""
    cursor.execute(
        "SELECT f.id, f.title, f.encode_name, f.path, f.downloads, tf.name AS type_name "
        "FROM files f "
        "INNER JOIN fileables fa ON fa.file_id = f.id "
        "LEFT JOIN type_files tf ON tf.id = f.type_file_id "
        "WHERE fa.fileable_type = %s AND fa.fileable_id = %s",
        (MORPH_POST, post_id),
    )
    return cursor.fetchall()


def fetch_related_posts_for_post(cursor, post_id: int) -> list[int]:
    """Obtiene IDs de posts relacionados via tabla recommendedables."""
    cursor.execute(
        "SELECT recommendedable_id "
        "FROM recommendedables "
        "WHERE recommendedable_type = %s AND post_id = %s",
        (MORPH_POST, post_id),
    )
    return [row["recommendedable_id"] for row in cursor.fetchall()]


def count_posts(cursor) -> int:
    cursor.execute("SELECT COUNT(*) AS total FROM posts")
    return cursor.fetchone()["total"]


# ---------------------------------------------------------------------------
# Transform
# ---------------------------------------------------------------------------


def transform_post(
    row: dict,
    images: list,
    videos: list,
    files: list,
    related_ids: list[int],
    categories: dict,
    authors: dict,
    errors: list,
    file_id_to_url: dict[int, str],
) -> dict:
    """Convierte un row de MySQL al formato Sanity NDJSON."""

    post_id = row["id"]
    sanity_id = make_sanity_id("post", post_id)

    # Imagen destacada: primera imagen del post
    featured_image = None
    body_images = []
    for idx, img in enumerate(images):
        url = image_url(img["path"], img["encode_name"])
        if url is None:
            errors.append(f"Post {post_id}: imagen {img['id']} sin path/encode_name")
            continue
        img_obj = {
            "_type": "image",
            "url": url,
            "alt": img["alt"] or row.get("title", ""),
            "originalName": img["original_name"],
        }
        if idx == 0:
            featured_image = img_obj
        else:
            body_images.append(img_obj)

    # Videos YouTube
    videos_list = []
    for v in videos:
        if v["url"]:
            videos_list.append({
                "_type": "videoEmbed",
                "_key": f"video-{v['id']}",
                "title": v["title"] or "",
                "youtubeUrl": v["url"],
            })

    # Archivos descargables
    files_list = []
    type_map = {
        "Pdf": "pdf", "Excel": "excel", "P. point": "ppt",
        "TXT": "txt", "Word": "word",
    }
    for f in files:
        url = file_url(f["path"], f["encode_name"])
        if url is None:
            errors.append(f"Post {post_id}: archivo {f['id']} sin path/encode_name")
            continue
        files_list.append({
            "_type": "downloadableFile",
            "_key": f"file-{f['id']}",
            "title": f["title"] or f["encode_name"] or "",
            "fileUrl": url,
            "fileType": type_map.get(f.get("type_name", ""), "pdf"),
            "downloads": f.get("downloads") or 0,
        })

    # Posts relacionados → referencias por _id
    related_refs = [
        {"_type": "reference", "_ref": make_sanity_id("post", rid), "_key": f"related-{rid}"}
        for rid in related_ids
        if rid is not None
    ]

    # Categoría
    cat_id = row.get("category_id")
    category_ref = None
    if cat_id and cat_id in categories:
        category_ref = {"_type": "reference", "_ref": categories[cat_id]["_id"]}
    elif cat_id:
        errors.append(f"Post {post_id}: category_id={cat_id} no encontrada en categories dict")

    # Autor
    user_id = row.get("user_id")
    author_ref = None
    if user_id and user_id in authors:
        author_ref = {"_type": "reference", "_ref": authors[user_id]["_id"]}
    elif user_id:
        errors.append(f"Post {post_id}: user_id={user_id} no encontrado en authors dict")

    # Limpiar HTML del cuerpo (respeta slugs en enlaces internos; reescribe descargas)
    try:
        body_html = clean_html(row.get("description"), file_id_to_url)
    except Exception as exc:
        body_html = ""
        errors.append(f"Post {post_id}: error limpiando HTML — {exc}")

    # Parsear complements JSON (puede ser None o inválido)
    complements = None
    raw_complements = row.get("complements")
    if raw_complements:
        try:
            complements = json.loads(raw_complements)
        except json.JSONDecodeError:
            errors.append(f"Post {post_id}: campo complements no es JSON válido")

    # Slug: SIEMPRE el valor de MySQL (SEO / URLs existentes). Solo fallback si vacío.
    slug_raw = (row.get("slug") or "").strip()
    slug_value = slug_raw if slug_raw else f"post-{post_id}"

    return {
        "_id": sanity_id,
        "_type": "post",
        "legacyId": post_id,
        "title": row.get("title") or f"Post {post_id}",
        "slug": {"_type": "slug", "current": slug_value},
        "status": normalize_post_status(row.get("status")),
        "publishedAt": to_iso(row.get("created_at")),
        "_updatedAt": to_iso(row.get("updated_at")),
        "seoTitle": row.get("title") or "",
        "seoDescription": row.get("meta_description") or "",
        "seoKeywords": parse_keywords(row.get("meta_keywords")),
        "category": category_ref,
        "author": author_ref,
        "featuredImage": featured_image,
        "bodyHtml": body_html,
        "bodyImages": body_images if body_images else None,
        "videos": videos_list if videos_list else None,
        "downloadableFiles": files_list if files_list else None,
        "relatedPosts": related_refs if related_refs else None,
        "complements": complements,
    }


# ---------------------------------------------------------------------------
# Main ETL
# ---------------------------------------------------------------------------


def run_migration():
    logger.info("=" * 60)
    logger.info("Iniciando migración ETL: admin_conta_blog → Sanity JSON")
    logger.info("=" * 60)

    errors: list[str] = []
    stats = {
        "authors": 0,
        "categories": 0,
        "posts_total": 0,
        "posts_ok": 0,
        "posts_error": 0,
        "images_mapped": 0,
        "videos_mapped": 0,
        "files_mapped": 0,
    }

    try:
        conn = mysql.connector.connect(**DB_CONFIG)
    except mysql.connector.Error as err:
        logger.error(f"No se pudo conectar a MySQL: {err}")
        logger.error("Verifica las credenciales en el archivo .env")
        sys.exit(1)

    conn.set_charset_collation("utf8mb4", "utf8mb4_unicode_ci")
    cursor = conn.cursor(dictionary=True)

    logger.info(f"MEDIA_BASE_URL (archivos e imágenes estáticos): {MEDIA_BASE_URL}")
    logger.info(f"Sitio legacy (enlaces en HTML): {CURRENT_SITE_URL}")

    file_id_to_url = build_file_id_url_map(cursor)
    logger.info(f"Archivos en BD (mapa file-download): {len(file_id_to_url)}")

    duplicate_slugs = fetch_duplicate_slugs(cursor)
    if duplicate_slugs:
        logger.warning(
            f"¡Atención! Hay {len(duplicate_slugs)} slug(s) duplicado(s) en MySQL — revisar slug_audit.json"
        )

    export_files_manifest(cursor, OUTPUT_DIR / "files_manifest.json")
    export_images_manifest(cursor, OUTPUT_DIR / "images_manifest.json")

    slug_audit_path = OUTPUT_DIR / "slug_audit.json"
    with open(slug_audit_path, "w", encoding="utf-8") as f:
        json.dump(
            {
                "duplicate_slugs": duplicate_slugs,
                "note": "Los slugs exportados en posts.ndjson son los de la columna posts.slug sin modificar (salvo vacío → post-{id}).",
            },
            f,
            ensure_ascii=False,
            indent=2,
            default=str,
        )
    logger.info(f"Guardado: {slug_audit_path}")

    # --- Fase 1: Extraer entidades base ---
    logger.info("Extrayendo autores...")
    authors = fetch_authors(cursor)
    stats["authors"] = len(authors)

    logger.info("Extrayendo categorías...")
    categories = fetch_categories(cursor)
    stats["categories"] = len(categories)

    # --- Fase 2: Escribir authors.ndjson y categories.ndjson ---
    authors_path = OUTPUT_DIR / "authors.ndjson"
    with open(authors_path, "w", encoding="utf-8") as f:
        for doc in authors.values():
            f.write(json.dumps(doc, ensure_ascii=False, default=str) + "\n")
    logger.info(f"Guardado: {authors_path}")

    categories_path = OUTPUT_DIR / "categories.ndjson"
    with open(categories_path, "w", encoding="utf-8") as f:
        for doc in categories.values():
            f.write(json.dumps(doc, ensure_ascii=False, default=str) + "\n")
    logger.info(f"Guardado: {categories_path}")

    # --- Fase 3: Posts en batches ---
    total_posts = count_posts(cursor)
    stats["posts_total"] = total_posts
    logger.info(f"Posts a migrar: {total_posts} (en batches de {BATCH_SIZE})")

    posts_path = OUTPUT_DIR / "posts.ndjson"
    offset = 0

    with open(posts_path, "w", encoding="utf-8") as posts_file:
        with tqdm(total=total_posts, desc="Migrando posts", unit="post") as pbar:
            while offset < total_posts:
                cursor.execute(
                    "SELECT id, title, description, slug, status, "
                    "meta_keywords, meta_description, category_id, user_id, "
                    "complements, created_at, updated_at "
                    "FROM posts "
                    "ORDER BY id "
                    "LIMIT %s OFFSET %s",
                    (BATCH_SIZE, offset),
                )
                batch = cursor.fetchall()
                if not batch:
                    break

                for row in batch:
                    post_id = row["id"]
                    try:
                        images = fetch_images_for_post(cursor, post_id)
                        videos = fetch_videos_for_post(cursor, post_id)
                        files = fetch_files_for_post(cursor, post_id)
                        related = fetch_related_posts_for_post(cursor, post_id)

                        stats["images_mapped"] += len(images)
                        stats["videos_mapped"] += len(videos)
                        stats["files_mapped"] += len(files)

                        doc = transform_post(
                            row,
                            images,
                            videos,
                            files,
                            related,
                            categories,
                            authors,
                            errors,
                            file_id_to_url,
                        )
                        posts_file.write(
                            json.dumps(doc, ensure_ascii=False, default=str) + "\n"
                        )
                        stats["posts_ok"] += 1
                    except Exception as exc:
                        error_msg = f"Post {post_id}: excepción inesperada — {exc}"
                        errors.append(error_msg)
                        logger.error(error_msg)
                        stats["posts_error"] += 1

                    pbar.update(1)

                offset += BATCH_SIZE

    logger.info(f"Guardado: {posts_path}")

    # --- Fase 4: Reporte final ---
    report = {
        "migration_date": datetime.datetime.now().isoformat(),
        "media_base_url": MEDIA_BASE_URL,
        "current_site_url": CURRENT_SITE_URL,
        "duplicate_slug_groups": len(duplicate_slugs),
        "stats": stats,
        "errors_count": len(errors),
        "errors": errors[:200],  # limitar a 200 en el reporte JSON
    }

    report_path = OUTPUT_DIR / "migration_report.json"
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2, default=str)

    cursor.close()
    conn.close()

    # --- Resumen en consola ---
    logger.info("")
    logger.info("=" * 60)
    logger.info("MIGRACIÓN COMPLETADA")
    logger.info("=" * 60)
    logger.info(f"  Autores:       {stats['authors']}")
    logger.info(f"  Categorías:    {stats['categories']}")
    logger.info(f"  Posts OK:      {stats['posts_ok']} / {stats['posts_total']}")
    logger.info(f"  Posts con error: {stats['posts_error']}")
    logger.info(f"  Imágenes mapeadas: {stats['images_mapped']}")
    logger.info(f"  Videos mapeados:   {stats['videos_mapped']}")
    logger.info(f"  Archivos mapeados: {stats['files_mapped']}")
    logger.info(f"  Errores totales:   {len(errors)}")
    logger.info("")
    logger.info(f"Archivos generados en: {OUTPUT_DIR.resolve()}")
    logger.info("  - authors.ndjson")
    logger.info("  - categories.ndjson")
    logger.info("  - posts.ndjson (slug = columna MySQL posts.slug)")
    logger.info("  - files_manifest.json, images_manifest.json")
    logger.info("  - slug_audit.json")
    logger.info("  - migration_report.json")
    logger.info("  - migration_errors.log")
    logger.info("")
    logger.info("Siguiente paso: revisar migration_report.json y luego ejecutar:")
    logger.info("  sanity dataset import output/authors.ndjson production")
    logger.info("  sanity dataset import output/categories.ndjson production")
    logger.info("  sanity dataset import output/posts.ndjson production")

    if errors:
        logger.warning(f"\nHay {len(errors)} errores. Revisa output/migration_errors.log")

    return stats


if __name__ == "__main__":
    run_migration()
