#!/usr/bin/env python3
"""Descarga informe GA4 (páginas + overview) a tmp/metrics/<fecha>/."""
from __future__ import annotations

import argparse
import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import (
    DateRange,
    Dimension,
    Metric,
    OrderBy,
    RunReportRequest,
)
from google.api_core.exceptions import GoogleAPIError, PermissionDenied

from scripts.metrics.auth import ga4_credentials
from scripts.metrics.config import (
    ProjectProfile,
    ga4_date_range,
    load_project,
    require_ga4,
    snapshot_dir,
)


def _client(project: ProjectProfile) -> BetaAnalyticsDataClient:
    return BetaAnalyticsDataClient(credentials=ga4_credentials(project))


def pull_pages(client: BetaAnalyticsDataClient, property_id: str, start: str, end: str) -> list[dict]:
    req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[DateRange(start_date=start, end_date=end)],
        dimensions=[Dimension(name="pagePath")],
        metrics=[
            Metric(name="sessions"),
            Metric(name="totalUsers"),
            Metric(name="screenPageViews"),
            Metric(name="bounceRate"),
            Metric(name="averageSessionDuration"),
        ],
        limit=10000,
        order_bys=[
            OrderBy(metric=OrderBy.MetricOrderBy(metric_name="sessions"), desc=True)
        ],
    )
    resp = client.run_report(req)
    rows: list[dict] = []
    for row in resp.rows:
        rows.append(
            {
                "pagePath": row.dimension_values[0].value,
                "sessions": int(float(row.metric_values[0].value or 0)),
                "totalUsers": int(float(row.metric_values[1].value or 0)),
                "screenPageViews": int(float(row.metric_values[2].value or 0)),
                "bounceRate": float(row.metric_values[3].value or 0),
                "averageSessionDuration": float(row.metric_values[4].value or 0),
            }
        )
    return rows


def pull_overview(client: BetaAnalyticsDataClient, property_id: str, start: str, end: str) -> dict:
    req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[DateRange(start_date=start, end_date=end)],
        metrics=[
            Metric(name="sessions"),
            Metric(name="totalUsers"),
            Metric(name="screenPageViews"),
            Metric(name="engagedSessions"),
            Metric(name="averageSessionDuration"),
        ],
    )
    resp = client.run_report(req)
    if not resp.rows:
        return {}
    m = resp.rows[0].metric_values
    return {
        "sessions": int(float(m[0].value or 0)),
        "totalUsers": int(float(m[1].value or 0)),
        "screenPageViews": int(float(m[2].value or 0)),
        "engagedSessions": int(float(m[3].value or 0)),
        "averageSessionDuration": float(m[4].value or 0),
    }


def pull_country(client: BetaAnalyticsDataClient, property_id: str, start: str, end: str) -> list[dict]:
    req = RunReportRequest(
        property=f"properties/{property_id}",
        date_ranges=[DateRange(start_date=start, end_date=end)],
        dimensions=[Dimension(name="country")],
        metrics=[Metric(name="sessions"), Metric(name="totalUsers")],
        limit=20,
        order_bys=[
            OrderBy(metric=OrderBy.MetricOrderBy(metric_name="sessions"), desc=True)
        ],
    )
    resp = client.run_report(req)
    return [
        {
            "country": row.dimension_values[0].value,
            "sessions": int(float(row.metric_values[0].value or 0)),
            "totalUsers": int(float(row.metric_values[1].value or 0)),
        }
        for row in resp.rows
    ]


def write_csv(path: Path, rows: list[dict], fieldnames: list[str]) -> None:
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fieldnames)
        w.writeheader()
        w.writerows(rows)


def pull(
    project: ProjectProfile, days: int = 28, label: str | None = None
) -> Path:
    property_id = require_ga4(project)
    start_d, end_d = ga4_date_range(days)
    start, end = start_d.isoformat(), end_d.isoformat()
    out = snapshot_dir(project, label)
    client = _client(project)

    try:
        pages = pull_pages(client, property_id, start, end)
        overview = pull_overview(client, property_id, start, end)
        countries = pull_country(client, property_id, start, end)
    except PermissionDenied as err:
        raise SystemExit(
            "Permiso denegado en GA4: añade el service account como Visor en "
            f"la propiedad {property_id}. Ver doc/ops/gsc-ga4-api.md\n{err}"
        ) from err
    except GoogleAPIError as err:
        raise SystemExit(f"Error GA4 API: {err}") from err

    write_csv(
        out / "ga4-pages.csv",
        pages,
        [
            "pagePath",
            "sessions",
            "totalUsers",
            "screenPageViews",
            "bounceRate",
            "averageSessionDuration",
        ],
    )
    (out / "ga4-overview.json").write_text(
        json.dumps(
            {"start": start, "end": end, "overview": overview, "topCountries": countries},
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )

    meta_path = out / "meta.json"
    meta = {}
    if meta_path.is_file():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
    meta.update(
        {
            "project_id": project.id,
            "display_name": project.display_name,
            "ga4_property_id": property_id,
            "ga4_start": start,
            "ga4_end": end,
            "ga4_days": days,
            "ga4_pages_rows": len(pages),
            "ga4_overview": overview,
        }
    )
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"GA4 OK [{project.id}] → {out}")
    print(f"  pages={len(pages)} sessions={overview.get('sessions')} range={start}…{end}")
    return out


def main() -> None:
    parser = argparse.ArgumentParser(description="Pull GA4 Data API")
    parser.add_argument("--project", default=None)
    parser.add_argument("--days", type=int, default=28)
    parser.add_argument("--label", default=None)
    args = parser.parse_args()
    pull(load_project(args.project), days=args.days, label=args.label)


if __name__ == "__main__":
    main()
