#!/usr/bin/env python3
"""
Login OAuth (tu usuario Google). Por defecto pide la suite:
GSC + GA4 + AdSense + YouTube (lectura).

Antes en GCP (dashboard-controller-back):
1. Habilitar APIs: Search Console, Analytics Data, AdSense Management, YouTube Data v3
2. Acceso a los datos (consent): mismos scopes readonly
3. Cliente Desktop → secrets/metrics-oauth-client.json
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.auth import (
    ADSENSE_SCOPES,
    ADSENSE_TOKEN,
    CALENDAR_SCOPES,
    CALENDAR_TOKEN,
    COMBINED_SCOPES,
    GA4_SCOPES,
    GSC_SCOPES,
    YOUTUBE_ANALYTICS_SCOPES,
    YOUTUBE_ANALYTICS_TOKEN,
    YOUTUBE_WRITE_SCOPES,
    YOUTUBE_WRITE_TOKEN,
    oauth_client_path,
    oauth_token_path,
)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--only",
        choices=[
            "core",
            "full",
            "gsc",
            "adsense",
            "youtube-write",
            "youtube-analytics",
            "calendar",
        ],
        default="full",
        help="core|full|gsc|adsense|youtube-write|youtube-analytics|calendar",
    )
    args = parser.parse_args()

    try:
        from google_auth_oauthlib.flow import InstalledAppFlow
    except ImportError as err:
        raise SystemExit("pip install -r scripts/requirements-metrics.txt") from err

    client = oauth_client_path()
    if not client.is_file():
        raise SystemExit(
            f"Falta el client OAuth Desktop:\n  {client}\n\n"
            "GCP → Clientes → Crear → Escritorio → descargar JSON."
        )

    if args.only == "core":
        scopes = GSC_SCOPES + GA4_SCOPES
        token = oauth_token_path()
        who = "dueño de GSC / GA4"
    elif args.only == "gsc":
        # Misma suite métricas (GSC write + GA4 + YT) para no pisar scopes del token.
        scopes = list(COMBINED_SCOPES)
        token = oauth_token_path()
        who = (
            "propietario GSC/GA4/YouTube Contabilizalo "
            "(GSC con permiso de escritura = sitemaps)"
        )
    elif args.only == "adsense":
        scopes = list(ADSENSE_SCOPES)
        token = ADSENSE_TOKEN
        who = "dueño de AdSense (cuenta publisher Contabilizalo)"
    elif args.only == "calendar":
        scopes = list(CALENDAR_SCOPES)
        token = CALENDAR_TOKEN
        who = "dueño del Google Calendar donde quieres los recordatorios"
    elif args.only == "youtube-analytics":
        scopes = list(YOUTUBE_ANALYTICS_SCOPES)
        token = YOUTUBE_ANALYTICS_TOKEN
        who = "propietario/admin del canal Contabilizalo (Analytics + ingresos)"
    elif args.only == "youtube-write":
        scopes = list(YOUTUBE_WRITE_SCOPES)
        token = YOUTUBE_WRITE_TOKEN
        who = "admin/propietario del canal Contabilizalo (wilcor)"
    else:
        scopes = COMBINED_SCOPES
        token = oauth_token_path()
        who = "dueño de GSC / GA4 / YouTube (no uses esta opción si AdSense es otra cuenta)"

    print("Scopes:", *scopes, sep="\n  ")
    print(f"Se abrirá el navegador. Entra con el Google {who}.")
    flow = InstalledAppFlow.from_client_secrets_file(str(client), scopes)
    creds = flow.run_local_server(port=0)

    token.parent.mkdir(parents=True, exist_ok=True)
    token.write_text(creds.to_json(), encoding="utf-8")
    print(f"OK → {token}")
    if args.only == "adsense":
        print("Luego: python scripts/metrics/pull_adsense.py --project contabilizalo --label 2026-12-15")
    elif args.only == "calendar":
        print(
            "Luego (GCP: habilita Google Calendar API + scope calendar.events):\n"
            "  python scripts/metrics/publish_review_calendar.py\n"
            "  python scripts/metrics/publish_review_calendar.py --apply"
        )
    elif args.only == "youtube-analytics":
        print(
            "Luego (GCP: YouTube Analytics API + YouTube Reporting si pide):\n"
            "  python scripts/metrics/pull_youtube_analytics.py --days 90 --publish-doc"
        )
    elif args.only == "youtube-write":
        print(
            "Luego dry-run:\n"
            "  python scripts/metrics/youtube_clean_academy_links.py --project contabilizalo\n"
            "Aplicar:\n"
            "  python scripts/metrics/youtube_clean_academy_links.py --project contabilizalo --apply"
        )
    elif args.only in {"gsc", "core", "full"}:
        print(
            "Luego sitemap:\n"
            "  python scripts/metrics/submit_sitemap.py --project contabilizalo\n"
            "Pull métricas:\n"
            "  python scripts/metrics/run_all.py --project contabilizalo --with-adsense --with-youtube"
        )
    else:
        print("Luego: python scripts/metrics/run_all.py --project contabilizalo --with-adsense --with-youtube")


if __name__ == "__main__":
    main()
