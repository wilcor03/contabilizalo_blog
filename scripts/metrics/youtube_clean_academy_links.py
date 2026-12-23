#!/usr/bin/env python3
"""
Quita enlaces academy.contabilizalo.com de descripciones del canal Contabilizalo.
Por defecto --dry-run; usa --apply para escribir en YouTube.

Requiere OAuth con scope youtube (escritura):
  python scripts/metrics/oauth_setup.py --only youtube-write
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from googleapiclient.discovery import build

from scripts.metrics.auth import youtube_write_credentials
from scripts.metrics.config import load_project

ACADEMY_RE = re.compile(r"academy\.contabilizalo\.com", re.I)
PROMO_HEADER_RE = re.compile(
    r"SUPER\s+PROMO|PACK\s+CURSOS|memberships|CURSO[S]?\s+EXCEL",
    re.I,
)


def clean_description(desc: str) -> str:
    lines = desc.splitlines()
    out: list[str] = []
    for line in lines:
        if ACADEMY_RE.search(line):
            # quitar cabecera promo inmediatamente anterior
            if out and PROMO_HEADER_RE.search(out[-1]):
                out.pop()
            while out and out[-1].strip() == "":
                out.pop()
            continue
        out.append(line)
    # colapsar más de 2 saltos seguidos
    text = "\n".join(out)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    return text


def iter_channel_video_ids(yt, channel_id: str, limit: int = 200) -> list[str]:
    ch = yt.channels().list(part="contentDetails", id=channel_id).execute()
    items = ch.get("items") or []
    if not items:
        raise SystemExit(f"Canal no encontrado: {channel_id}")
    uploads = items[0]["contentDetails"]["relatedPlaylists"]["uploads"]
    ids: list[str] = []
    token = None
    while len(ids) < limit:
        pl = (
            yt.playlistItems()
            .list(
                part="contentDetails",
                playlistId=uploads,
                maxResults=min(50, limit - len(ids)),
                pageToken=token,
            )
            .execute()
        )
        ids.extend(
            it["contentDetails"]["videoId"] for it in (pl.get("items") or [])
        )
        token = pl.get("nextPageToken")
        if not token:
            break
    return ids


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--limit", type=int, default=200)
    parser.add_argument(
        "--admix-only",
        action="store_true",
        help="Solo títulos que contienen ADMIX / inventario plantilla",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Escribe en YouTube (sin esto solo dry-run)",
    )
    args = parser.parse_args()
    project = load_project(args.project)
    if not project.youtube_channel_id:
        raise SystemExit("Falta youtube_channel_id en el perfil")

    yt = build(
        "youtube",
        "v3",
        credentials=youtube_write_credentials(project),
        cache_discovery=False,
    )
    ids = iter_channel_video_ids(yt, project.youtube_channel_id, args.limit)
    changed = 0
    skipped = 0

    for i in range(0, len(ids), 50):
        batch = ids[i : i + 50]
        resp = yt.videos().list(part="snippet", id=",".join(batch)).execute()
        for v in resp.get("items") or []:
            sn = v.get("snippet") or {}
            title = sn.get("title") or ""
            desc = sn.get("description") or ""
            if args.admix_only and not re.search(
                r"ADMIX|inventario|plantilla", title, re.I
            ):
                continue
            if not ACADEMY_RE.search(desc):
                skipped += 1
                continue
            new_desc = clean_description(desc)
            if new_desc == desc:
                skipped += 1
                continue
            changed += 1
            print(f"{'[APPLY]' if args.apply else '[DRY]'} {v['id']}  {title[:55]}")
            if not args.apply:
                continue
            body = {
                "id": v["id"],
                "snippet": {
                    "title": title,
                    "categoryId": sn.get("categoryId") or "27",
                    "description": new_desc,
                    "tags": sn.get("tags") or [],
                    "defaultLanguage": sn.get("defaultLanguage"),
                },
            }
            # defaultLanguage None rompe a veces
            if not body["snippet"]["defaultLanguage"]:
                body["snippet"].pop("defaultLanguage", None)
            yt.videos().update(part="snippet", body=body).execute()

    print(
        f"Listo: a_cambiar={changed} sin_academy_o_igual={skipped} "
        f"apply={args.apply}"
    )
    if changed and not args.apply:
        print("Revisa el dry-run y ejecuta de nuevo con --apply")


if __name__ == "__main__":
    main()
