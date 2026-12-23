#!/usr/bin/env python3
"""Envía (o reenvía) el sitemap a Google Search Console.

Requiere OAuth con scope webmasters (escritura):
  python scripts/metrics/oauth_setup.py --only gsc

Uso:
  python scripts/metrics/submit_sitemap.py --project contabilizalo
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.auth import gsc_credentials
from scripts.metrics.config import load_project, require_gsc


def main() -> None:
    parser = argparse.ArgumentParser(description="Submit sitemap to GSC")
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument(
        "--feed",
        default=None,
        help="URL del sitemap (default: {site_url}/sitemap.xml)",
    )
    args = parser.parse_args()

    from googleapiclient.discovery import build
    from googleapiclient.errors import HttpError

    project = load_project(args.project)
    site = require_gsc(project)

    profile = ROOT / "scripts" / "metrics" / "projects" / f"{project.id}.json"
    site_url = "https://contabilizalo.com"
    if profile.is_file():
        data = json.loads(profile.read_text(encoding="utf-8"))
        site_url = (data.get("site_url") or site_url).rstrip("/")

    feed = (args.feed or f"{site_url}/sitemap.xml").strip()
    creds = gsc_credentials(project)
    service = build("searchconsole", "v1", credentials=creds, cache_discovery=False)

    print(f"GSC site = {site}")
    print(f"Submit   = {feed}")
    try:
        service.sitemaps().submit(siteUrl=site, feedpath=feed).execute()
    except HttpError as err:
        if err.resp.status == 403:
            raise SystemExit(
                "403 insufficient scopes. Reautoriza GSC con escritura:\n"
                "  python scripts/metrics/oauth_setup.py --only gsc\n"
                "(acepta el permiso de Search Console completo, no solo lectura)"
            ) from err
        raise

    listed = service.sitemaps().list(siteUrl=site).execute()
    print("Sitemaps en la propiedad:")
    for s in listed.get("sitemap") or []:
        print(
            f"  {s.get('path')}"
            f"  lastSubmitted={s.get('lastSubmitted')}"
            f"  pending={s.get('isPending')}"
            f"  errors={s.get('errors')} warnings={s.get('warnings')}"
        )
    print("OK")


if __name__ == "__main__":
    main()
