# -*- coding: utf-8 -*-
"""
Portadas semánticas desde banco de fotos gratis (Unsplash/Pixabay curado).

- Descargas: cover único por artículo (título en la imagen) → covers/cover-<slug>-*.jpg
- Resto del blog: UN archivo por tema semántico → covers/topic-<tema>.jpg
  (misma imagen/nombre para el mismo tema). Las URLs antiguas indexadas
  (/media/images/<hash>.jpg) se reescriben con la misma imagen para no romper enlaces.

Uso:
  python scripts/generate-featured-covers.py --scope blog
  python scripts/generate-featured-covers.py --scope descargas
  python scripts/generate-featured-covers.py --scope all
  python scripts/generate-featured-covers.py --scope blog --force
  python scripts/generate-featured-covers.py --pixabay   # PIXABAY_API_KEY
  python scripts/generate-featured-covers.py --unsplash  # UNSPLASH_ACCESS_KEY
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import textwrap
import time
from io import BytesIO
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"
STOCK_MAP = ROOT / "scripts" / "cover-stock-map.json"
PUBLIC = ROOT / "public"
OUT_DIR = PUBLIC / "media" / "images" / "covers"
STOCK_DIR = PUBLIC / "media" / "images" / "stock"
ATTRIB = OUT_DIR / "ATTRIBUTIONS.json"
W, H = 1200, 630
UA = "ContabilizaloCoverBot/1.0 (+https://contabilizalo.com)"

KIND_ACCENT = {
    "excel": (16, 185, 129),
    "pdf": (244, 63, 94),
    "macro": (245, 158, 11),
    "word": (14, 165, 233),
    "zip": (251, 191, 36),
    "blog": (3, 105, 161),
    "default": (56, 189, 248),
}


def load_dotenv_local() -> None:
    env_path = ROOT / ".env.local"
    if not env_path.exists():
        return
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, val = line.partition("=")
        key, val = key.strip(), val.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = val


def detect_kind(slug: str, title: str, file_type: str | None, *, is_descargas: bool) -> str:
    if not is_descargas:
        return "blog"
    blob = f"{slug} {title} {file_type or ''}".lower()
    if "macro" in blob or "vba" in blob:
        return "macro"
    if file_type == "pdf" or "rues" in blob or ("anexo" in blob and "pdf" in blob):
        return "pdf"
    if file_type == "word" or "word" in blob:
        return "word"
    if file_type == "zip" or "admix" in blob:
        return "zip"
    return "excel"


def badge_label(kind: str, topic_label: str | None = None) -> str:
    if kind == "blog" and topic_label:
        return topic_label
    return {
        "excel": "EXCEL · PLANTILLA",
        "pdf": "PDF · FORMULARIO",
        "macro": "EXCEL · MACRO VBA",
        "word": "WORD · EDITABLE",
        "zip": "ZIP · PAQUETE",
        "blog": "CONTABILIZALO",
        "default": "DESCARGAS",
    }.get(kind, "DESCARGAS")


def short_title(title: str) -> str:
    t = re.sub(r"\s+", " ", (title or "").strip())
    t = re.sub(r"\b20\d{2}\b", "", t).strip()
    t = re.sub(r"\s{2,}", " ", t)
    return t[:110]


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
        if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def cover_filename(slug: str) -> str:
    digest = hashlib.sha1(slug.encode("utf-8")).hexdigest()[:10]
    safe = re.sub(r"[^a-z0-9\-]+", "-", slug.lower())[:48].strip("-")
    return f"cover-{safe}-{digest}.jpg"


def topic_filename(topic_key: str) -> str:
    safe = re.sub(r"[^a-z0-9\-]+", "-", topic_key.lower()).strip("-")
    return f"topic-{safe}.jpg"


def public_path_from_url(url: str) -> Path | None:
    if not url or not url.startswith("/media/"):
        return None
    return PUBLIC / url.lstrip("/")


def http_get(url: str, headers: dict | None = None, timeout: int = 45) -> bytes:
    hdrs = {"User-Agent": UA, **(headers or {})}
    req = Request(url, headers=hdrs)
    with urlopen(req, timeout=timeout) as resp:
        return resp.read()


def crop_cover(img: Image.Image) -> Image.Image:
    img = img.convert("RGB")
    tw, th = W, H
    ratio = tw / th
    w, h = img.size
    if w / h > ratio:
        nw = int(h * ratio)
        left = (w - nw) // 2
        img = img.crop((left, 0, left + nw, h))
    else:
        nh = int(w / ratio)
        top = (h - nh) // 3
        img = img.crop((0, top, w, top + nh))
    return img.resize((tw, th), Image.Resampling.LANCZOS)


def save_jpeg(img: Image.Image, out_path: Path) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.convert("RGB").save(
        out_path,
        "JPEG",
        quality=72,
        optimize=True,
        progressive=True,
        subsampling=2,
    )


def compose_cover(
    bg: Image.Image,
    *,
    kind: str,
    out_path: Path,
    title: str | None = None,
    topic_label: str | None = None,
    overlay: bool = True,
) -> None:
    img = crop_cover(bg).convert("RGBA")
    if overlay:
        grad = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        gdraw = ImageDraw.Draw(grad)
        for y in range(H // 2, H):
            a = int(190 * ((y - H // 2) / (H // 2)))
            gdraw.line([(0, y), (W, y)], fill=(15, 39, 68, a))
        for x in range(0, int(W * 0.55)):
            a = int(90 * (1 - x / (W * 0.55)))
            gdraw.line([(x, 0), (x, H)], fill=(15, 39, 68, a))
        img = Image.alpha_composite(img, grad)
        draw = ImageDraw.Draw(img, "RGBA")

        accent = KIND_ACCENT.get(kind, KIND_ACCENT["default"])
        badge = badge_label(kind, topic_label)
        bf = font(17, True)
        bbox = draw.textbbox((0, 0), badge, font=bf)
        bw, bh = bbox[2] - bbox[0] + 28, bbox[3] - bbox[1] + 16
        draw.rounded_rectangle([48, 48, 48 + bw, 48 + bh], radius=10, fill=(*accent, 255))
        draw.text((62, 54), badge, font=bf, fill=(255, 255, 255, 255))

        if title:
            tf = font(40, True)
            y = H - 210
            for line in textwrap.wrap(short_title(title), width=26)[:3]:
                draw.text((50, y + 2), line, font=tf, fill=(0, 0, 0, 140))
                draw.text((48, y), line, font=tf, fill=(255, 255, 255, 255))
                y += 52
        elif topic_label:
            tf = font(44, True)
            line = topic_label.title() if topic_label.isupper() else topic_label
            draw.text((50, H - 120), line, font=tf, fill=(0, 0, 0, 140))
            draw.text((48, H - 122), line, font=tf, fill=(255, 255, 255, 255))

        draw.text(
            (48, H - 56),
            "ConTabilizalo.com",
            font=font(20, True),
            fill=(255, 255, 255, 235),
        )

    save_jpeg(img, out_path)


def fetch_curated(photo: dict, cache_path: Path, force: bool) -> Image.Image:
    if cache_path.exists() and not force:
        return Image.open(cache_path)
    data = http_get(photo["url"])
    cache_path.parent.mkdir(parents=True, exist_ok=True)
    cache_path.write_bytes(data)
    return Image.open(BytesIO(data))


def search_pixabay(query: str) -> dict | None:
    key = os.environ.get("PIXABAY_API_KEY", "").strip()
    if not key:
        print("  ! PIXABAY_API_KEY ausente")
        return None
    params = urlencode(
        {
            "key": key,
            "q": query,
            "image_type": "photo",
            "orientation": "horizontal",
            "safesearch": "true",
            "per_page": 8,
            "min_width": 1200,
        }
    )
    url = f"https://pixabay.com/api/?{params}"
    try:
        raw = json.loads(http_get(url).decode("utf-8"))
    except (HTTPError, URLError, json.JSONDecodeError) as e:
        print("  ! pixabay error:", e)
        return None
    hits = raw.get("hits") or []
    if not hits:
        return None
    hit = hits[0]
    return {
        "id": f"pixabay-{hit['id']}",
        "url": hit.get("largeImageURL") or hit.get("webformatURL"),
        "photographer": hit.get("user") or "Pixabay",
        "source": "pixabay",
        "page": f"https://pixabay.com/photos/{hit['id']}/",
        "query": query,
    }


def search_unsplash(query: str) -> dict | None:
    key = os.environ.get("UNSPLASH_ACCESS_KEY", "").strip()
    if not key:
        print("  ! UNSPLASH_ACCESS_KEY ausente")
        return None
    url = (
        "https://api.unsplash.com/search/photos?"
        + urlencode({"query": query, "orientation": "landscape", "per_page": 8})
    )
    try:
        raw = json.loads(
            http_get(url, headers={"Authorization": f"Client-ID {key}"}).decode("utf-8")
        )
    except (HTTPError, URLError, json.JSONDecodeError) as e:
        print("  ! unsplash error:", e)
        return None
    results = raw.get("results") or []
    if not results:
        return None
    photo = results[0]
    urls = photo.get("urls") or {}
    user = (photo.get("user") or {}).get("name") or "Unsplash"
    return {
        "id": f"unsplash-{photo.get('id')}",
        "url": urls.get("regular") or urls.get("full"),
        "photographer": user,
        "source": "unsplash",
        "page": (photo.get("links") or {}).get("html")
        or f"https://unsplash.com/photos/{photo.get('id')}",
        "query": query,
    }


def resolve_photo(
    topic_key: str,
    topic: dict,
    topics: dict,
    *,
    mode: str,
    force: bool,
    shared: bool,
) -> tuple[dict, Image.Image]:
    """shared=True → siempre la 1.ª foto del tema (mismo asset para todos los posts)."""
    query = topic.get("query") or topic_key
    photo: dict | None = None
    if mode == "pixabay":
        photo = search_pixabay(query)
    elif mode == "unsplash":
        photo = search_unsplash(query)

    candidates: list[dict] = []
    if photo:
        candidates.append(photo)
    photos = [dict(x) for x in (topic.get("photos") or [])]
    if shared and photos:
        # Canónica primero; el resto solo como fallback de descarga
        candidates.extend(photos)
    else:
        candidates.extend(photos)
    for other in topics.values():
        for x in other.get("photos") or []:
            candidates.append(dict(x))

    tried: set[str] = set()
    last_err: Exception | None = None
    for cand in candidates:
        cid = cand.get("id")
        if not cid or cid in tried:
            continue
        tried.add(cid)
        cand = dict(cand)
        cand["query"] = query
        cache_path = STOCK_DIR / f"{cid}.jpg"
        try:
            bg = fetch_curated(cand, cache_path, force=force)
            return cand, bg
        except Exception as e:
            last_err = e
            print("  skip", cid, e)
    raise RuntimeError(f"Sin foto para topic={topic_key}: {last_err}")


def infer_topic(
    slug: str,
    title: str,
    category: str | None,
    slug_topics: dict,
    category_topics: dict,
) -> str:
    if slug in slug_topics:
        return slug_topics[slug]
    blob = f"{slug} {title}".lower()
    rules = [
        ("rues", "empresa"),
        ("niif", "niif"),
        ("wordpress", "wordpress"),
        ("emprend", "emprendimiento"),
        ("inventario", "inventario"),
        ("kardex", "inventario"),
        ("admix", "inventario"),
        ("nomina", "nomina"),
        ("prestacion", "laboral"),
        ("liquidacion", "laboral"),
        ("vacacion", "vacaciones"),
        ("retencion", "impuestos"),
        ("iva", "impuestos"),
        ("dian", "impuestos"),
        ("factura", "factura"),
        ("nota-credito", "factura"),
        ("nota-debito", "factura"),
        ("equivalente", "factura"),
        ("caja", "caja"),
        ("egreso", "pago"),
        ("cheque", "banco"),
        ("bancari", "banco"),
        ("cotizacion", "cotizacion"),
        ("cuentas", "cuentas"),
        ("contrato", "laboral"),
        ("certificacion", "laboral"),
        ("puc", "contabilidad"),
        ("partida-doble", "contabilidad"),
        ("asiento", "contabilidad"),
        ("macro", "excel"),
        ("vba", "excel"),
        ("excel", "excel"),
        ("video", "aprendizaje"),
        ("curso", "aprendizaje"),
    ]
    for needle, topic in rules:
        if needle in blob:
            return topic
    if category and category in category_topics:
        return category_topics[category]
    return "contabilidad"


def seo_alt(title: str, kind: str, topic_label: str | None) -> str:
    alt = short_title(title)
    if kind == "excel" and "excel" not in alt.lower():
        alt = f"{alt} — plantilla Excel gratis"
    elif kind == "pdf":
        alt = f"{alt} — formulario PDF editable"
    elif kind == "blog" and topic_label:
        if topic_label.lower() not in alt.lower():
            alt = f"{alt} — {topic_label.title()}"
    return alt[:120]


def main() -> None:
    load_dotenv_local()
    parser = argparse.ArgumentParser(description="Portadas semánticas (banco gratis)")
    parser.add_argument(
        "--scope",
        choices=("blog", "descargas", "all"),
        default="blog",
        help="blog=resto del sitio (default); descargas=hub; all=ambos",
    )
    parser.add_argument("--force", action="store_true", help="Re-descargar stock y regenerar")
    parser.add_argument("--no-overlay", action="store_true", help="Sin badge/marca encima")
    parser.add_argument("--pixabay", action="store_true")
    parser.add_argument("--unsplash", action="store_true")
    args = parser.parse_args()

    mode = "curated"
    if args.pixabay:
        mode = "pixabay"
    elif args.unsplash:
        mode = "unsplash"

    stock = json.loads(STOCK_MAP.read_text(encoding="utf-8"))
    topics = stock["topics"]
    slug_topics = stock.get("slugTopics") or {}
    category_topics = stock.get("categoryTopics") or {}
    topic_labels = stock.get("topicLabels") or {}

    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    attributions: dict[str, dict] = {}
    if ATTRIB.exists():
        try:
            attributions = json.loads(ATTRIB.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            attributions = {}

    # Cache: topic_key → (photo, composed Path)
    topic_cover_cache: dict[str, tuple[dict, Path]] = {}

    updated = 0
    preserved = 0
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    for p in posts:
        cat = ((p.get("category") or {}).get("slug") or {}).get("current") or ""
        is_descargas = cat == "descargas"
        if args.scope == "blog" and is_descargas:
            continue
        if args.scope == "descargas" and not is_descargas:
            continue

        slug = (p.get("slug") or {}).get("current")
        if not slug:
            continue
        title = p.get("title") or slug
        ftype = None
        dfs = p.get("downloadableFiles") or []
        if dfs:
            ftype = dfs[0].get("fileType")
        kind = detect_kind(slug, title, ftype, is_descargas=is_descargas)
        topic_key = infer_topic(slug, title, cat or None, slug_topics, category_topics)
        topic = topics.get(topic_key) or topics["contabilidad"]
        topic_label = topic_labels.get(topic_key) or topic_key.upper()

        old_url = ((p.get("featuredImage") or {}).get("url") or "").strip()
        old_path = public_path_from_url(old_url)

        if is_descargas:
            # Portada única con título (SEO de intención de descarga)
            photo, bg = resolve_photo(
                topic_key, topic, topics, mode=mode, force=args.force, shared=False
            )
            # Si ya había cover-* canónico, reutilizar ese path (no romper)
            if old_url.startswith("/media/images/covers/cover-"):
                rel = old_url
                out = public_path_from_url(old_url) or (OUT_DIR / cover_filename(slug))
            else:
                fname = cover_filename(slug)
                out = OUT_DIR / fname
                rel = f"/media/images/covers/{fname}"
            compose_cover(
                bg,
                kind=kind,
                out_path=out,
                title=title,
                overlay=not args.no_overlay,
            )
            # Preservar URL antigua indexada (hash legado) si era distinta
            if old_path and old_path.resolve() != out.resolve() and old_url.startswith("/media/"):
                try:
                    old_path.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(out, old_path)
                    preserved += 1
                except OSError as e:
                    print("  ! no se pudo preservar", old_url, e)
        else:
            # Blog: un JPG por tema (mismo nombre semántico)
            if topic_key not in topic_cover_cache:
                photo, bg = resolve_photo(
                    topic_key, topic, topics, mode=mode, force=args.force, shared=True
                )
                tname = topic_filename(topic_key)
                tout = OUT_DIR / tname
                compose_cover(
                    bg,
                    kind="blog",
                    out_path=tout,
                    title=None,
                    topic_label=topic_label,
                    overlay=not args.no_overlay,
                )
                topic_cover_cache[topic_key] = (photo, tout)
                print(
                    f"TOPIC    [{topic_key}] → /media/images/covers/{tname} "
                    f"← {photo.get('photographer')} ({photo.get('source')})"
                )
                if mode != "curated":
                    time.sleep(0.35)
            else:
                photo, tout = topic_cover_cache[topic_key]

            rel = f"/media/images/covers/{topic_filename(topic_key)}"
            # Preservar enlace indexado: copiar bytes al path viejo
            if old_path and old_url.startswith("/media/") and not old_url.startswith(
                "/media/images/covers/topic-"
            ):
                try:
                    old_path.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copyfile(tout, old_path)
                    preserved += 1
                except OSError as e:
                    print("  ! no se pudo preservar", old_url, e)

        alt = seo_alt(title, kind, topic_label if not is_descargas else None)
        p["featuredImage"] = {
            "_type": "image",
            "url": rel,
            "alt": alt,
            "width": W,
            "height": H,
        }
        attributions[slug] = {
            "cover": rel,
            "previousUrl": old_url or None,
            "stockId": photo.get("id"),
            "photographer": photo.get("photographer"),
            "source": photo.get("source"),
            "page": photo.get("page"),
            "query": photo.get("query"),
            "topic": topic_key,
            "preservedIndexedPath": bool(
                old_url and old_url != rel and old_url.startswith("/media/")
            ),
        }
        updated += 1
        if is_descargas:
            print(f"{mode:8} [{topic_key}] {slug} → {rel}")

    ATTRIB.write_text(json.dumps(attributions, ensure_ascii=False, indent=2), encoding="utf-8")
    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"updated {updated} posts | topic files {len(topic_cover_cache)} | preserved old URLs {preserved}")
    print(f"covers → {OUT_DIR}")
    print(f"attributions → {ATTRIB}")


if __name__ == "__main__":
    main()
