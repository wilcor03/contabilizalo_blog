#!/usr/bin/env python3
"""
Publica en Instagram profesional (@contabilizaloacademy) vía Graph API.

  python scripts/metrics/instagram_publish.py
  python scripts/metrics/instagram_publish.py --image-url https://...jpg --caption "..." --apply
  python scripts/metrics/instagram_publish.py --story --image-url https://...jpg --apply

Auth: mismo token System User (FACEBOOK_PAGE_TOKEN_PATH) + INSTAGRAM_BUSINESS_ACCOUNT_ID.
La imagen debe ser URL pública HTTPS (Meta la descarga con cURL).
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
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
DEFAULT_IG_ID = "17841447855497880"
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
        raise SystemExit(f"No hay token en {path}")
    token = path.read_text(encoding="utf-8").strip()
    if not token:
        raise SystemExit(f"Token vacío: {path}")
    return token


def ig_id() -> str:
    return (
        os.environ.get("INSTAGRAM_BUSINESS_ACCOUNT_ID") or DEFAULT_IG_ID
    ).strip()


def graph_get(path: str, token: str, **params: str) -> dict:
    q = urllib.parse.urlencode({**params, "access_token": token})
    url = f"{GRAPH}/{path.lstrip('/')}?{q}"
    try:
        with urllib.request.urlopen(url, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"Graph GET {path} → HTTP {e.code}: {body}") from e


def graph_post(path: str, token: str, data: dict[str, str]) -> dict:
    payload = urllib.parse.urlencode({**data, "access_token": token}).encode("utf-8")
    url = f"{GRAPH}/{path.lstrip('/')}"
    req = urllib.request.Request(url, data=payload, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"Graph POST {path} → HTTP {e.code}: {body}") from e


def wait_container(container_id: str, token: str, tries: int = 20) -> None:
    for i in range(tries):
        st = graph_get(container_id, token, fields="status_code,status")
        code = (st.get("status_code") or "").upper()
        print(f"  container status={code}")
        if code == "FINISHED":
            return
        if code in {"ERROR", "EXPIRED"}:
            raise SystemExit(f"Contenedor falló: {st}")
        time.sleep(2)
    raise SystemExit("Timeout esperando contenedor IG")


def main() -> None:
    parser = argparse.ArgumentParser(description="Publicar en Instagram Contabilizalo")
    parser.add_argument("--image-url", required=False, default="", help="URL HTTPS pública")
    parser.add_argument("--caption", default="", help="Caption (feed); stories lo ignoran")
    parser.add_argument("--story", action="store_true", help="Publicar como historia")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    token = load_token()
    iid = ig_id()
    me = graph_get(iid, token, fields="id,username,name")
    print(f"OK ig: @{me.get('username')} id={me.get('id')}")

    image_url = (args.image_url or "").strip()
    if not args.apply:
        print("Dry-run OK. Añade --image-url … --apply para publicar.")
        return
    if not image_url.startswith("https://"):
        raise SystemExit("--image-url debe ser HTTPS público")

    fields: dict[str, str] = {"image_url": image_url}
    if args.story:
        fields["media_type"] = "STORIES"
    else:
        caption = (args.caption or "").strip()
        if caption:
            fields["caption"] = caption

    print(f"Creando contenedor ({'story' if args.story else 'feed'})…")
    created = graph_post(f"{iid}/media", token, fields)
    container_id = str(created.get("id") or "").strip()
    if not container_id:
        raise SystemExit(f"Sin container id: {created}")
    print(f"container={container_id}")
    wait_container(container_id, token)

    published = graph_post(f"{iid}/media_publish", token, {"creation_id": container_id})
    media_id = published.get("id")
    print(f"Publicado: id={media_id}")


if __name__ == "__main__":
    main()
