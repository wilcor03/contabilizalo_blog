#!/usr/bin/env python3
"""Descarga Search Analytics (consultas + páginas) a tmp/metrics/<project>/<fecha>/."""
from __future__ import annotations

import argparse
import csv
import json
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from scripts.metrics.auth import gsc_credentials
from scripts.metrics.config import (
    ProjectProfile,
    gsc_date_range,
    load_project,
    require_gsc,
    snapshot_dir,
)

PAGE_SIZE = 25000


def fetch_dimension(
    service,
    site: str,
    start: date,
    end: date,
    dimensions: list[str],
    search_type: str = "web",
) -> list[dict]:
    rows: list[dict] = []
    start_row = 0
    while True:
        body = {
            "startDate": start.isoformat(),
            "endDate": end.isoformat(),
            "dimensions": dimensions,
            "type": search_type,
            "rowLimit": PAGE_SIZE,
            "startRow": start_row,
        }
        resp = service.searchanalytics().query(siteUrl=site, body=body).execute()
        batch = resp.get("rows") or []
        for row in batch:
            keys = row.get("keys") or []
            item = {
                dim: keys[i] if i < len(keys) else ""
                for i, dim in enumerate(dimensions)
            }
            item.update(
                {
                    "clicks": row.get("clicks", 0),
                    "impressions": row.get("impressions", 0),
                    "ctr": row.get("ctr", 0),
                    "position": row.get("position", 0),
                }
            )
            rows.append(item)
        if len(batch) < PAGE_SIZE:
            break
        start_row += PAGE_SIZE
    return rows


def write_csv(path: Path, rows: list[dict], fieldnames: list[str]) -> None:
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fieldnames)
        w.writeheader()
        for row in rows:
            out = dict(row)
            if "ctr" in out and isinstance(out["ctr"], float):
                out["ctr"] = round(out["ctr"], 6)
            if "position" in out and isinstance(out["position"], float):
                out["position"] = round(out["position"], 2)
            w.writerow(out)


def pull(
    project: ProjectProfile,
    days: int = 28,
    label: str | None = None,
    search_type: str = "web",
) -> Path:
    site = require_gsc(project)
    start, end = gsc_date_range(days)
    out = snapshot_dir(project, label)
    creds = gsc_credentials(project)
    service = build("searchconsole", "v1", credentials=creds, cache_discovery=False)

    try:
        queries = fetch_dimension(service, site, start, end, ["query"], search_type)
        pages = fetch_dimension(service, site, start, end, ["page"], search_type)
    except HttpError as err:
        status = getattr(err.resp, "status", None)
        if status == 403:
            raise SystemExit(
                f"403 GSC: añade el service account como usuario en {site} "
                f"(permiso restringido). Ver doc/ops/gsc-ga4-api.md\n{err}"
            ) from err
        raise

    write_csv(
        out / "gsc-queries.csv",
        queries,
        ["query", "clicks", "impressions", "ctr", "position"],
    )
    write_csv(
        out / "gsc-pages.csv",
        pages,
        ["page", "clicks", "impressions", "ctr", "position"],
    )

    meta_path = out / "meta.json"
    meta = {}
    if meta_path.is_file():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
    meta.update(
        {
            "project_id": project.id,
            "display_name": project.display_name,
            "gsc_site": site,
            "gsc_start": start.isoformat(),
            "gsc_end": end.isoformat(),
            "gsc_days": days,
            "gsc_search_type": search_type,
            "gsc_queries_rows": len(queries),
            "gsc_pages_rows": len(pages),
            "gsc_total_clicks": sum(r["clicks"] for r in pages),
            "gsc_total_impressions": sum(r["impressions"] for r in pages),
        }
    )
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Resumen compacto para baseline / wave1
    wave = {
        "pages": [
            {
                "page": r["page"],
                "clicks": r["clicks"],
                "impressions": r["impressions"],
                "ctr": r["ctr"],
                "position": r["position"],
            }
            for r in pages
        ]
    }
    (out / "gsc-pages.json").write_text(
        json.dumps(wave, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    print(f"GSC OK [{project.id}] → {out}")
    print(f"  queries={len(queries)} pages={len(pages)} range={start}…{end}")
    return out


def main() -> None:
    parser = argparse.ArgumentParser(description="Pull GSC Search Analytics")
    parser.add_argument("--project", default=None, help="ID de perfil en scripts/metrics/projects/")
    parser.add_argument("--days", type=int, default=28)
    parser.add_argument("--label", default=None, help="Nombre carpeta snapshot (default: hoy)")
    parser.add_argument(
        "--type",
        default="web",
        choices=["web", "image", "video", "news", "discover", "googleNews"],
        help="searchType GSC (default web)",
    )
    args = parser.parse_args()
    project = load_project(args.project)
    pull(project, days=args.days, label=args.label, search_type=args.type)


if __name__ == "__main__":
    main()
