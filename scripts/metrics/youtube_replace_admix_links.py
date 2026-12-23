#!/usr/bin/env python3
"""
Reemplaza en descripciones YouTube el slug legado de inventarios por /admix.
Dry-run por defecto; --apply para escribir.

  python scripts/metrics/youtube_replace_admix_links.py --project contabilizalo
  python scripts/metrics/youtube_replace_admix_links.py --project contabilizalo --apply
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
from scripts.metrics.youtube_clean_academy_links import iter_channel_video_ids

OLD_PATTERNS = [
    re.compile(
        r"https?://(?:www\.)?contabilizalo\.com/descarga-gratis-plantilla-excel-avanzada-control-inventario\S*",
        re.I,
    ),
    re.compile(
        r"https?://(?:www\.)?contabilizalo\.com/descarga-gratis-plantilla-excel-avanzada-control-inventario/?",
        re.I,
    ),
]
NEW_URL = "https://contabilizalo.com/admix"
LABEL_RE = re.compile(
    r"^(DESCARGA(?:\s+DE\s+ARCHIVOS(?:\s+DE\s+LA\s+CLASE)?)?(?:\s+PLANTILLA\s+EXCEL)?)\s*:?\s*$",
    re.I,
)


def rewrite_description(desc: str) -> str:
    new = desc
    for pat in OLD_PATTERNS:
        new = pat.sub(NEW_URL, new)
    # Unificar etiqueta de descarga hacia ADMIX
    lines = new.splitlines()
    out: list[str] = []
    for line in lines:
        if LABEL_RE.match(line.strip()) and "ADMIX" not in line.upper():
            out.append("ADMIX (plantilla inventarios):")
        else:
            out.append(line)
    new = "\n".join(out)
    new = re.sub(r"\n{3,}", "\n\n", new).strip()
    return new


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--limit", type=int, default=200)
    parser.add_argument("--apply", action="store_true")
    args = parser.parse_args()
    project = load_project(args.project)

    yt = build(
        "youtube",
        "v3",
        credentials=youtube_write_credentials(project),
        cache_discovery=False,
    )
    ids = iter_channel_video_ids(yt, project.youtube_channel_id, args.limit)
    changed = 0

    for i in range(0, len(ids), 50):
        batch = ids[i : i + 50]
        resp = yt.videos().list(part="snippet", id=",".join(batch)).execute()
        for v in resp.get("items") or []:
            sn = v.get("snippet") or {}
            title = sn.get("title") or ""
            desc = sn.get("description") or ""
            new_desc = rewrite_description(desc)
            if new_desc == desc:
                continue
            if NEW_URL not in new_desc and "descarga-gratis-plantilla" in desc.lower():
                # safety
                pass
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
                },
            }
            if sn.get("defaultLanguage"):
                body["snippet"]["defaultLanguage"] = sn["defaultLanguage"]
            yt.videos().update(part="snippet", body=body).execute()

    print(f"Listo: actualizados={changed} apply={args.apply}")
    if changed and not args.apply:
        print("Ejecuta de nuevo con --apply")


if __name__ == "__main__":
    main()
