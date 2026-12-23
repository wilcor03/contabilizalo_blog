#!/usr/bin/env python3
"""
Aplica (o dry-run) título / descripción / tags desde doc/ops/yt-packaging-lote1.json
(u otro JSON de propuestas).

  python scripts/metrics/youtube_update_packaging.py
  python scripts/metrics/youtube_update_packaging.py --apply
  python scripts/metrics/youtube_update_packaging.py --only pDWBtoPf1xY,8t4N5X79jkI --apply

Requiere: python scripts/metrics/oauth_setup.py --only youtube-write
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from scripts.metrics.auth import youtube_write_credentials
from scripts.metrics.config import load_project

DEFAULT_PACK = ROOT / "doc" / "ops" / "yt-packaging-lote1.json"


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--pack", default=str(DEFAULT_PACK))
    parser.add_argument(
        "--only",
        default="",
        help="IDs separados por coma (opcional)",
    )
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Escribe en YouTube (sin esto solo dry-run)",
    )
    parser.add_argument(
        "--force-titles",
        action="store_true",
        help="También retitula videos con applyTitle=false (sin evidencia Search)",
    )
    parser.add_argument(
        "--titles-only",
        action="store_true",
        help="Solo título (no descripción/tags)",
    )
    parser.add_argument(
        "--desc-only",
        action="store_true",
        help="Solo descripción/tags; conserva título actual",
    )
    args = parser.parse_args()
    project = load_project(args.project)
    pack = json.loads(Path(args.pack).read_text(encoding="utf-8"))
    videos = pack.get("videos") or []
    only = {x.strip() for x in args.only.split(",") if x.strip()}
    if only:
        videos = [v for v in videos if v.get("videoId") in only]

    if not videos:
        raise SystemExit("No hay vídeos en el pack (o --only no coincidió).")

    creds = youtube_write_credentials(project)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)

    # Verificar que el token es del canal Contabilizalo
    mine = yt.channels().list(part="id,snippet", mine=True).execute().get("items") or []
    if not mine:
        raise SystemExit("Token youtube-write sin canal.")
    oauth_id = mine[0]["id"]
    wanted = (project.youtube_channel_id or pack.get("channel") or "").strip()
    if wanted and oauth_id != wanted:
        raise SystemExit(
            f"Token es canal {oauth_id}, perfil/pack espera {wanted}.\n"
            "Reautoriza: python scripts/metrics/oauth_setup.py --only youtube-write"
        )
    print(f"Canal OAuth: {(mine[0].get('snippet') or {}).get('title')} ({oauth_id})")
    print(f"Modo: {'APPLY' if args.apply else 'DRY-RUN'} · {len(videos)} vídeos\n")

    results = []
    for item in videos:
        vid = item["videoId"]
        new_title = (item.get("newTitle") or "").strip()
        new_desc = (item.get("newDescription") or "").rstrip() + "\n"
        new_tags = item.get("newTags") or []
        apply_title = bool(item.get("applyTitle", False)) or args.force_titles
        if args.desc_only:
            apply_title = False
        if not new_desc and not args.titles_only:
            print(f"SKIP {vid}: falta newDescription")
            continue

        cur = (
            yt.videos()
            .list(part="snippet,status", id=vid)
            .execute()
            .get("items")
            or []
        )
        if not cur:
            print(f"SKIP {vid}: no encontrado")
            continue
        sn = cur[0]["snippet"]
        old_title = sn.get("title") or ""
        final_title = new_title if (apply_title and new_title) else old_title
        if args.titles_only:
            final_desc = sn.get("description") or ""
            final_tags = sn.get("tags") or []
        else:
            final_desc = new_desc
            final_tags = new_tags

        print(f"=== {vid}")
        print(f"  OLD: {old_title}")
        print(
            f"  NEW title: {final_title}"
            + ("" if apply_title else "  [título conservado — sin evidencia / desc-only]")
        )
        if item.get("titleEvidence"):
            print(f"  evidencia: {item['titleEvidence']}")
        print(f"  tags: {len(sn.get('tags') or [])} → {len(final_tags)}")
        print(f"  desc: {len(sn.get('description') or '')} → {len(final_desc)} chars")

        if not args.apply:
            results.append(
                {
                    "videoId": vid,
                    "status": "dry-run",
                    "applyTitle": apply_title,
                }
            )
            continue

        body = {
            "id": vid,
            "snippet": {
                "title": final_title,
                "description": final_desc,
                "tags": final_tags,
                "categoryId": sn.get("categoryId") or "27",
            },
        }
        # Conservar idioma si existe
        if sn.get("defaultLanguage"):
            body["snippet"]["defaultLanguage"] = sn["defaultLanguage"]
        if sn.get("defaultAudioLanguage"):
            body["snippet"]["defaultAudioLanguage"] = sn["defaultAudioLanguage"]

        try:
            yt.videos().update(part="snippet", body=body).execute()
            print("  OK actualizado")
            results.append({"videoId": vid, "status": "updated", "newTitle": new_title})
        except HttpError as ex:
            print(f"  FAIL {ex}")
            results.append({"videoId": vid, "status": "error", "error": str(ex)})

    out = (
        ROOT
        / "tmp"
        / "metrics"
        / project.id
        / "yt-packaging-apply-log.json"
    )
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        json.dumps(results, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"\nLog → {out}")
    if not args.apply:
        print("Revisa doc/ops/yt-packaging-lote1.md y aplica con --apply")


if __name__ == "__main__":
    main()
