#!/usr/bin/env python3
"""
Sube y aplica el banner (Channel Art) del canal YouTube.

  python scripts/metrics/youtube_update_banner.py --image doc/ops/youtube/yt-channel-banner-smmlv-2027-2560x1440.jpg
  python scripts/metrics/youtube_update_banner.py --image ... --apply

Requisitos: 16:9, ≥2048×1152 (recomendado 2560×1440), JPG/PNG < 6 MiB.
OAuth: python scripts/metrics/oauth_setup.py --only youtube-write
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

from scripts.metrics.auth import youtube_write_credentials
from scripts.metrics.config import load_project


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--image", required=True, help="Ruta JPG/PNG 2560x1440")
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()

    image = Path(args.image)
    if not image.is_file():
        raise SystemExit(f"No existe imagen: {image}")
    size_mb = image.stat().st_size / (1024 * 1024)
    if size_mb > 6:
        raise SystemExit(f"Imagen > 6 MiB ({size_mb:.2f})")

    project = load_project(args.project)
    creds = youtube_write_credentials(project)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)

    mine = yt.channels().list(part="id,snippet,brandingSettings", mine=True).execute()
    items = mine.get("items") or []
    if not items:
        raise SystemExit("Token youtube-write sin canal.")
    channel = items[0]
    channel_id = channel["id"]
    title = (channel.get("snippet") or {}).get("title", channel_id)
    wanted = (project.youtube_channel_id or "").strip()
    if wanted and channel_id != wanted:
        raise SystemExit(
            f"Token es canal {channel_id}, perfil espera {wanted}.\n"
            "Reautoriza: python scripts/metrics/oauth_setup.py --only youtube-write"
        )
    print(f"Canal: {title} ({channel_id})")
    print(f"Imagen: {image} ({size_mb:.2f} MiB)")

    if not args.apply:
        print("DRY-RUN: pasa --apply para subir y fijar el banner.")
        return

    mime = "image/jpeg" if image.suffix.lower() in {".jpg", ".jpeg"} else "image/png"
    media = MediaFileUpload(str(image), mimetype=mime, resumable=True)
    try:
        banner = (
            yt.channelBanners()
            .insert(channelId=channel_id, media_body=media)
            .execute()
        )
    except HttpError as e:
        raise SystemExit(f"channelBanners.insert falló: {e}") from e

    banner_url = banner.get("url")
    print(f"Upload OK · url={banner_url}")

    branding = channel.get("brandingSettings") or {}
    image_settings = branding.get("image") or {}
    image_settings["bannerExternalUrl"] = banner_url
    branding["image"] = image_settings
    # Conservar channel branding si existe
    body = {"id": channel_id, "brandingSettings": branding}
    try:
        updated = (
            yt.channels()
            .update(part="brandingSettings", body=body)
            .execute()
        )
    except HttpError as e:
        # Algunas cuentas ya aplican el banner solo con insert (docs 2026).
        print(f"channels.update branding: {e}")
        print("Si el banner no cambia en Studio, reintenta o fíjalo a mano.")
        return

    img = ((updated.get("brandingSettings") or {}).get("image") or {})
    print("Banner aplicado.")
    for k in (
        "bannerExternalUrl",
        "bannerImageUrl",
        "bannerMobileImageUrl",
        "bannerTvImageUrl",
    ):
        if img.get(k):
            print(f"  {k}: {img[k]}")


if __name__ == "__main__":
    main()
