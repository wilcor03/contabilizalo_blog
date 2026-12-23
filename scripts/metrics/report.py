#!/usr/bin/env python3
"""Genera report.md con oportunidades GSC/GA4 y delta vs baseline."""
from __future__ import annotations

import argparse
import csv
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import ProjectProfile, latest_snapshot_dir, load_project, snapshot_dir

MIN_IMPRESSIONS_LOW_CTR = 200
LOW_CTR = 0.03
POS_MIN, POS_MAX = 8.0, 20.0
MIN_IMPRESSIONS_POS = 100


def path_from_url(url: str) -> str:
    if url.startswith("/"):
        return url.split("?")[0] or "/"
    try:
        p = urlparse(url).path or "/"
    except Exception:
        return url
    return p.split("?")[0] or "/"


def read_csv(path: Path) -> list[dict]:
    if not path.is_file():
        return []
    with path.open(encoding="utf-8", newline="") as fh:
        return list(csv.DictReader(fh))


def fnum(row: dict, key: str) -> float:
    try:
        return float(row.get(key) or 0)
    except ValueError:
        return 0.0


def page_index(rows: list[dict], key: str = "page") -> dict[str, dict]:
    out: dict[str, dict] = {}
    for row in rows:
        raw = row.get(key) or row.get("pagePath") or ""
        p = path_from_url(raw)
        # Prefer apex; acumular www+apex por path
        prev = out.get(p)
        if not prev:
            out[p] = {
                "path": p,
                "clicks": fnum(row, "clicks"),
                "impressions": fnum(row, "impressions"),
                "ctr": fnum(row, "ctr"),
                "position": fnum(row, "position"),
                "sessions": fnum(row, "sessions"),
                "screenPageViews": fnum(row, "screenPageViews"),
                "samples": [raw],
            }
            continue
        prev["clicks"] += fnum(row, "clicks")
        prev["impressions"] += fnum(row, "impressions")
        prev["sessions"] += fnum(row, "sessions")
        prev["screenPageViews"] += fnum(row, "screenPageViews")
        prev["samples"].append(raw)
        # CTR / posición ponderados por impresiones si hay
        imp = prev["impressions"]
        if imp > 0 and "ctr" in row:
            # recalcular CTR agregado
            prev["ctr"] = prev["clicks"] / imp if imp else 0
        if fnum(row, "impressions") > 0 and "position" in row:
            # media ponderada aprox.
            w = fnum(row, "impressions")
            prev_imp = imp - w
            if prev_imp <= 0:
                prev["position"] = fnum(row, "position")
            else:
                prev["position"] = (
                    prev["position"] * prev_imp + fnum(row, "position") * w
                ) / imp
    return out


def opportunities_pages(pages: dict[str, dict]) -> tuple[list[dict], list[dict]]:
    low_ctr = []
    mid_pos = []
    for p, row in pages.items():
        if row["impressions"] >= MIN_IMPRESSIONS_LOW_CTR and row["ctr"] < LOW_CTR:
            low_ctr.append(row)
        if (
            row["impressions"] >= MIN_IMPRESSIONS_POS
            and POS_MIN <= row["position"] <= POS_MAX
        ):
            mid_pos.append(row)
    low_ctr.sort(key=lambda r: r["impressions"], reverse=True)
    mid_pos.sort(key=lambda r: r["impressions"], reverse=True)
    return low_ctr[:25], mid_pos[:25]


def opportunities_queries(rows: list[dict]) -> list[dict]:
    out = []
    for row in rows:
        clicks = fnum(row, "clicks")
        imp = fnum(row, "impressions")
        ctr = fnum(row, "ctr")
        pos = fnum(row, "position")
        if imp >= MIN_IMPRESSIONS_LOW_CTR and ctr < LOW_CTR:
            out.append(
                {
                    "query": row.get("query", ""),
                    "clicks": clicks,
                    "impressions": imp,
                    "ctr": ctr,
                    "position": pos,
                }
            )
    out.sort(key=lambda r: r["impressions"], reverse=True)
    return out[:30]


def md_table(headers: list[str], rows: list[list[str]]) -> str:
    lines = [
        "| " + " | ".join(headers) + " |",
        "| " + " | ".join("---" for _ in headers) + " |",
    ]
    for row in rows:
        lines.append("| " + " | ".join(row) + " |")
    return "\n".join(lines)


def pct(x: float) -> str:
    return f"{x * 100:.2f}%"


def delta_str(cur: float, base: float) -> str:
    d = cur - base
    sign = "+" if d >= 0 else ""
    return f"{sign}{d:.2f}" if abs(d) < 1000 else f"{sign}{d:.0f}"


def watch_section(
    project: ProjectProfile,
    pages: dict[str, dict],
    baseline_pages: dict[str, dict] | None,
) -> str:
    if not project.watch_paths:
        return ""
    lines = ["## Rutas en seguimiento (`watch_paths`)", ""]
    headers = ["Path", "Clicks", "Imp.", "CTR", "Pos."]
    if baseline_pages:
        headers += ["Δ clicks", "Δ CTR pp", "Δ pos"]
    rows = []
    for path in project.watch_paths:
        cur = pages.get(path) or {
            "clicks": 0,
            "impressions": 0,
            "ctr": 0,
            "position": 0,
        }
        row = [
            f"`{path}`",
            f"{cur['clicks']:.0f}",
            f"{cur['impressions']:.0f}",
            pct(cur["ctr"]),
            f"{cur['position']:.1f}",
        ]
        if baseline_pages is not None:
            base = baseline_pages.get(path) or {
                "clicks": 0,
                "impressions": 0,
                "ctr": 0,
                "position": 0,
            }
            row += [
                delta_str(cur["clicks"], base["clicks"]),
                delta_str(cur["ctr"] * 100, base["ctr"] * 100),
                delta_str(cur["position"], base["position"]),
            ]
        rows.append(row)
    lines.append(md_table(headers, rows))
    lines.append("")
    lines.append(
        "_Nota: GSC tiene 2–3 días de latencia; el efecto de cambios de contenido "
        "se ve mejor a 14–28 días._"
    )
    lines.append("")
    return "\n".join(lines)


def build_report(
    project: ProjectProfile, snap: Path, baseline: Path | None
) -> str:
    meta = {}
    if (snap / "meta.json").is_file():
        meta = json.loads((snap / "meta.json").read_text(encoding="utf-8"))

    gsc_pages_rows = read_csv(snap / "gsc-pages.csv")
    gsc_queries_rows = read_csv(snap / "gsc-queries.csv")
    ga4_pages_rows = read_csv(snap / "ga4-pages.csv")
    pages = page_index(gsc_pages_rows, "page")
    ga4 = page_index(ga4_pages_rows, "pagePath")

    baseline_pages = None
    if baseline and (baseline / "gsc-pages.csv").is_file():
        baseline_pages = page_index(read_csv(baseline / "gsc-pages.csv"), "page")

    low_ctr, mid_pos = opportunities_pages(pages)
    low_q = opportunities_queries(gsc_queries_rows)

    lines = [
        f"# Informe métricas — {project.display_name} (`{project.id}`) — `{snap.name}`",
        "",
        f"- GSC: `{meta.get('gsc_start', '?')}` → `{meta.get('gsc_end', '?')}` "
        f"({meta.get('gsc_search_type', 'web')})",
        f"- GA4: `{meta.get('ga4_start', '?')}` → `{meta.get('ga4_end', '?')}`",
        f"- Clicks GSC (páginas): **{meta.get('gsc_total_clicks', '—')}** · "
        f"Impresiones: **{meta.get('gsc_total_impressions', '—')}**",
    ]
    ov = meta.get("ga4_overview") or {}
    if ov:
        lines.append(
            f"- GA4 sesiones: **{ov.get('sessions', '—')}** · "
            f"usuarios: **{ov.get('totalUsers', '—')}** · "
            f"vistas: **{ov.get('screenPageViews', '—')}**"
        )
    if baseline:
        lines.append(f"- Baseline comparado: `{baseline.name}`")
    watch = watch_section(project, pages, baseline_pages)
    if watch:
        lines += ["", watch]

    lines += ["## Oportunidades — páginas (CTR bajo, muchas impresiones)", ""]
    if not low_ctr:
        lines.append("_Ninguna con los umbrales actuales._")
        lines.append("")
    else:
        lines.append(
            md_table(
                ["Path", "Imp.", "Clicks", "CTR", "Pos.", "Sesiones GA4"],
                [
                    [
                        f"`{r['path']}`",
                        f"{r['impressions']:.0f}",
                        f"{r['clicks']:.0f}",
                        pct(r["ctr"]),
                        f"{r['position']:.1f}",
                        f"{(ga4.get(r['path']) or {}).get('sessions', 0):.0f}",
                    ]
                    for r in low_ctr
                ],
            )
        )
        lines.append("")

    lines += ["## Oportunidades — posición media 8–20", ""]
    if not mid_pos:
        lines.append("_Ninguna con los umbrales actuales._")
        lines.append("")
    else:
        lines.append(
            md_table(
                ["Path", "Imp.", "Clicks", "CTR", "Pos."],
                [
                    [
                        f"`{r['path']}`",
                        f"{r['impressions']:.0f}",
                        f"{r['clicks']:.0f}",
                        pct(r["ctr"]),
                        f"{r['position']:.1f}",
                    ]
                    for r in mid_pos
                ],
            )
        )
        lines.append("")

    lines += ["## Oportunidades — consultas (CTR bajo)", ""]
    if not low_q:
        lines.append("_Ninguna con los umbrales actuales._")
        lines.append("")
    else:
        lines.append(
            md_table(
                ["Consulta", "Imp.", "Clicks", "CTR", "Pos."],
                [
                    [
                        r["query"].replace("|", "/"),
                        f"{r['impressions']:.0f}",
                        f"{r['clicks']:.0f}",
                        pct(r["ctr"]),
                        f"{r['position']:.1f}",
                    ]
                    for r in low_q
                ],
            )
        )
        lines.append("")

    host = ""
    if project.site_url:
        try:
            host = urlparse(project.site_url).hostname or ""
        except Exception:
            host = ""
    if host:
        www = sum(1 for r in gsc_pages_rows if f"www.{host}" in (r.get("page") or ""))
        apex = sum(
            1
            for r in gsc_pages_rows
            if re.search(rf"https://{re.escape(host)}/", r.get("page") or "")
            and "www." not in (r.get("page") or "")
        )
        lines += [
            "## Canónica www vs apex (filas GSC páginas)",
            "",
            f"- Filas con `www.`: **{www}**",
            f"- Filas apex (`{host}`): **{apex}**",
            "",
        ]

    lines += [
        "## Siguiente paso",
        "",
        "1. `python scripts/metrics/ritual.py --write` (checklist de frescura).",
        "2. Elegir 5–10 URLs de las tablas de arriba → `doc/ops/OLEADA-N.md`.",
        "3. Actualizar estados en `doc/ops/backlog-crecimiento.md`.",
        "4. Plan completo: `doc/ops/plan-medicion.md`.",
        "",
        "En Cursor: *«Analiza este report.md y propone oleada de 5–10 URLs»*.",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description="Informe GSC+GA4 multi-proyecto")
    parser.add_argument("--project", default=None)
    parser.add_argument("--label", default=None, help="Snapshot a informar (default: último)")
    parser.add_argument(
        "--baseline",
        default=None,
        help="Label del snapshot baseline (ej. 2026-12-15)",
    )
    args = parser.parse_args()
    project = load_project(args.project)

    if args.label:
        snap = snapshot_dir(project, args.label)
    else:
        snap = latest_snapshot_dir(project)
        if not snap:
            raise SystemExit(
                f"No hay snapshots en tmp/metrics/{project.id}/. Ejecuta run_all.py primero."
            )

    baseline = snapshot_dir(project, args.baseline) if args.baseline else None
    if baseline and not (baseline / "gsc-pages.csv").is_file():
        print(f"Aviso: baseline {baseline} sin gsc-pages.csv; se omite delta.")
        baseline = None

    text = build_report(project, snap, baseline)
    out = snap / "report.md"
    out.write_text(text, encoding="utf-8")
    print(f"Informe → {out}")


if __name__ == "__main__":
    main()
