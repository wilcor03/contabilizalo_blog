#!/usr/bin/env python3
"""Pull AdSense Management API → tmp/metrics/<project>/<label>/adsense-daily.csv"""
from __future__ import annotations

import argparse
import csv
import json
import sys
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import load_project, snapshot_dir


def load_adsense_creds():
    """Prefer token de la cuenta AdSense; si no, el OAuth suite."""
    import os

    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials

    from scripts.metrics.auth import ADSENSE_SCOPES, oauth_token_path

    candidates = []
    env = (os.environ.get("ADSENSE_TOKEN_PATH") or "").strip()
    if env:
        candidates.append(Path(env))
    candidates.append(ROOT / "secrets" / "adsense-token.json")
    candidates.append(oauth_token_path())

    scopes = ADSENSE_SCOPES
    for path in candidates:
        if not path.is_file():
            continue
        creds = Credentials.from_authorized_user_file(str(path), scopes)
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
            path.write_text(creds.to_json(), encoding="utf-8")
        if creds and creds.valid:
            return creds, path
    raise SystemExit(
        "Falta OAuth AdSense. Con la cuenta publisher ejecuta:\n"
        "  python scripts/metrics/oauth_setup.py --only adsense"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Pull AdSense reports")
    parser.add_argument("--project", default=None)
    parser.add_argument("--days", type=int, default=28)
    parser.add_argument("--label", default=None)
    args = parser.parse_args()
    project = load_project(args.project)

    try:
        from googleapiclient.discovery import build
    except ImportError as err:
        raise SystemExit("pip install -r scripts/requirements-metrics.txt") from err

    creds, token_used = load_adsense_creds()
    print(f"AdSense auth ← {token_used.name}")
    service = build("adsense", "v2", credentials=creds, cache_discovery=False)
    accounts = service.accounts().list().execute().get("accounts") or []
    if not accounts:
        raise SystemExit(
            "No hay cuentas AdSense para este OAuth. "
            "Reautoriza: python scripts/metrics/oauth_setup.py "
            "y usa el Google dueño de AdSense."
        )
    account_name = accounts[0]["name"]

    end = date.today() - timedelta(days=1)
    start = end - timedelta(days=args.days - 1)
    report = (
        service.accounts()
        .reports()
        .generate(
            account=account_name,
            startDate_year=start.year,
            startDate_month=start.month,
            startDate_day=start.day,
            endDate_year=end.year,
            endDate_month=end.month,
            endDate_day=end.day,
            dimensions=["DATE"],
            metrics=["ESTIMATED_EARNINGS", "PAGE_VIEWS", "CLICKS", "IMPRESSIONS"],
        )
        .execute()
    )

    headers = [h["name"] for h in report.get("headers") or []]
    rows = report.get("rows") or []
    out = snapshot_dir(project, args.label)
    csv_path = out / "adsense-daily.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(headers)
        for row in rows:
            cells = row.get("cells") or []
            w.writerow([c.get("value", "") for c in cells])

    meta_path = out / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    meta["adsense_account"] = account_name
    meta["adsense_start"] = start.isoformat()
    meta["adsense_end"] = end.isoformat()
    meta["adsense_rows"] = len(rows)
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"AdSense OK [{project.id}] → {csv_path} ({len(rows)} días)")


if __name__ == "__main__":
    main()
