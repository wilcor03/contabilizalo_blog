#!/usr/bin/env python3
"""
Publica (o dry-run) un post en la Página de Facebook Contabilizalo.com.

  python scripts/metrics/facebook_publish.py
  python scripts/metrics/facebook_publish.py --message "Hola" --link "https://contabilizalo.com/..." --apply
  python scripts/metrics/facebook_publish.py --image doc/ops/facebook/fb-smmlv-2027-square.jpg --message "..." --apply
  python scripts/metrics/facebook_publish.py --story --image doc/ops/facebook/fb-smmlv-2027-story-1080x1920.jpg --apply

Auth:
  FACEBOOK_PAGE_TOKEN_PATH  → archivo con el token (system user / page)
  FACEBOOK_PAGE_ID          → id de la Página (default Contabilizalo.com)
"""
from __future__ import annotations

import argparse
import json
import mimetypes
import os
import sys
import uuid
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

try:
    from dotenv import load_dotenv

    load_dotenv(ROOT / ".env.local")
    load_dotenv(ROOT / ".env")
except ImportError:
    pass

GRAPH = "https://graph.facebook.com/v21.0"
DEFAULT_PAGE_ID = "559714470714981"
DEFAULT_TOKEN_PATHS = (
    ROOT / "secrets" / "facebook-page-token.txt",
    Path.home() / "secrets" / "facebook-page-token.txt",
)


def _token_path() -> Path:
    raw = (os.environ.get("FACEBOOK_PAGE_TOKEN_PATH") or "").strip()
    if raw:
        return Path(raw)
    for candidate in DEFAULT_TOKEN_PATHS:
        if candidate.is_file():
            return candidate
    return DEFAULT_TOKEN_PATHS[0]


def load_token() -> str:
    path = _token_path()
    if not path.is_file():
        raise SystemExit(
            f"No hay token en {path}. "
            "Guarda el Page/System User token ahí o define FACEBOOK_PAGE_TOKEN_PATH."
        )
    token = path.read_text(encoding="utf-8").strip()
    if not token:
        raise SystemExit(f"Archivo de token vacío: {path}")
    return token


def page_id() -> str:
    return (os.environ.get("FACEBOOK_PAGE_ID") or DEFAULT_PAGE_ID).strip()


def graph_get(path: str, token: str, **params: str) -> dict:
    q = urllib.parse.urlencode({**params, "access_token": token})
    url = f"{GRAPH}/{path.lstrip('/')}?{q}"
    req = urllib.request.Request(url, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"Graph GET {path} → HTTP {e.code}: {body}") from e


def graph_post(path: str, token: str, data: dict[str, str]) -> dict:
    payload = urllib.parse.urlencode({**data, "access_token": token}).encode("utf-8")
    url = f"{GRAPH}/{path.lstrip('/')}"
    req = urllib.request.Request(url, data=payload, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"Graph POST {path} → HTTP {e.code}: {body}") from e


def graph_post_photo(
    path: str,
    token: str,
    image_path: Path,
    fields: dict[str, str],
) -> dict:
    boundary = f"----contabilizalo{uuid.uuid4().hex}"
    mime = mimetypes.guess_type(image_path.name)[0] or "image/jpeg"
    raw = image_path.read_bytes()
    parts: list[bytes] = []
    for key, value in {**fields, "access_token": token}.items():
        parts.append(
            (
                f"--{boundary}\r\n"
                f'Content-Disposition: form-data; name="{key}"\r\n\r\n'
                f"{value}\r\n"
            ).encode("utf-8")
        )
    parts.append(
        (
            f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="source"; filename="{image_path.name}"\r\n'
            f"Content-Type: {mime}\r\n\r\n"
        ).encode("utf-8")
        + raw
        + b"\r\n"
    )
    parts.append(f"--{boundary}--\r\n".encode("utf-8"))
    body = b"".join(parts)
    url = f"{GRAPH}/{path.lstrip('/')}"
    req = urllib.request.Request(
        url,
        data=body,
        method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"Graph POST {path} → HTTP {e.code}: {err}") from e


def resolve_page_token(user_or_page_token: str, pid: str) -> tuple[str, str]:
    """Devuelve (access_token_para_publicar, nombre_página)."""
    info = graph_get(pid, user_or_page_token, fields="id,name,access_token")
    name = str(info.get("name") or pid)
    page_token = (info.get("access_token") or "").strip()
    if page_token:
        return page_token, name
    # System user token a veces ya publica directo sobre el page id
    return user_or_page_token, name


def main() -> None:
    parser = argparse.ArgumentParser(description="Publicar en Página Facebook Contabilizalo")
    parser.add_argument("--message", default="", help="Texto del post")
    parser.add_argument("--link", default="", help="URL opcional (artículo / descarga)")
    parser.add_argument(
        "--image",
        default="",
        help="Ruta a JPG/PNG (feed 1:1 ≥1024; story 9:16 1080×1920)",
    )
    parser.add_argument(
        "--story",
        action="store_true",
        help="Publica como Historia (photo_stories); requiere --image",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Publica de verdad (sin esto solo valida token + Página)",
    )
    parser.add_argument(
        "--page-id",
        default="",
        help=f"Override de FACEBOOK_PAGE_ID (default {DEFAULT_PAGE_ID})",
    )
    args = parser.parse_args()

    token = load_token()
    pid = (args.page_id or page_id()).strip()
    publish_token, name = resolve_page_token(token, pid)

    print(f"OK página: {name} (id={pid})")
    print(f"Token file: {_token_path()}")

    image = Path(args.image) if args.image else None
    if image and not image.is_file():
        raise SystemExit(f"No existe la imagen: {image}")
    if args.story and not image:
        raise SystemExit("--story requiere --image (vertical 9:16).")

    if not args.apply:
        if image:
            print(f"Imagen lista: {image} ({image.stat().st_size} bytes)")
        mode = "historia" if args.story else "feed"
        print(f"Dry-run ({mode}): token válido. Añade --apply para publicar.")
        return

    message = (args.message or "").strip()
    link = (args.link or "").strip()

    if args.story:
        # Meta: subir unpublished y luego photo_stories (no reutilizar foto de un post).
        staged = graph_post_photo(
            f"{pid}/photos",
            publish_token,
            image,  # type: ignore[arg-type]
            {"published": "false"},
        )
        photo_id = str(staged.get("id") or "").strip()
        if not photo_id:
            raise SystemExit(f"No vino photo id al subir: {staged}")
        story = graph_post(f"{pid}/photo_stories", publish_token, {"photo_id": photo_id})
        print(f"Historia: success={story.get('success')} post_id={story.get('post_id')}")
        return

    if image:
        caption = message
        if link and link not in caption:
            caption = f"{caption}\n\n{link}".strip() if caption else link
        if not caption:
            raise SystemExit("Con --image + --apply necesitas --message y/o --link.")
        result = graph_post_photo(
            f"{pid}/photos",
            publish_token,
            image,
            {"caption": caption, "published": "true"},
        )
        post_id = result.get("post_id") or result.get("id")
        print(f"Foto publicada: id={post_id}")
        if post_id:
            print(f"https://www.facebook.com/{post_id}")
        return

    if not message and not link:
        raise SystemExit("Con --apply necesitas --message y/o --link (o --image).")

    data: dict[str, str] = {}
    if message:
        data["message"] = message
    if link:
        data["link"] = link

    result = graph_post(f"{pid}/feed", publish_token, data)
    post_id = result.get("id")
    print(f"Publicado: id={post_id}")
    if post_id and "_" in str(post_id):
        print(f"https://www.facebook.com/{post_id}")


if __name__ == "__main__":
    main()
