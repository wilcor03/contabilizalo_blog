#!/usr/bin/env python3
"""Pull AdSense ~16 months + report picos/valles, Auto vs Manual, estacionalidad."""
from __future__ import annotations

import argparse
import csv
import json
import sys
from collections import defaultdict
from datetime import date, datetime, timedelta
from pathlib import Path
from statistics import mean

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import load_project, snapshot_dir
from scripts.metrics.pull_adsense import load_adsense_creds
from scripts.metrics.seasonal import SEASONAL_WINDOWS

DOC_OPS = ROOT / "doc" / "ops"


def generate(service, account: str, start: date, end: date, dimensions: list[str], metrics: list[str]):
    return (
        service.accounts()
        .reports()
        .generate(
            account=account,
            startDate_year=start.year,
            startDate_month=start.month,
            startDate_day=start.day,
            endDate_year=end.year,
            endDate_month=end.month,
            endDate_day=end.day,
            dimensions=dimensions,
            metrics=metrics,
        )
        .execute()
    )


def rows_to_dicts(report: dict) -> list[dict]:
    headers = [h["name"] for h in report.get("headers") or []]
    out = []
    for row in report.get("rows") or []:
        cells = [c.get("value", "") for c in (row.get("cells") or [])]
        out.append(dict(zip(headers, cells)))
    return out


def write_csv(path: Path, rows: list[dict]) -> None:
    if not rows:
        path.write_text("", encoding="utf-8")
        return
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)


def parse_day(s: str) -> date:
    # AdSense DATE often YYYY-MM-DD or YYYYMMDD
    s = s.strip()
    if "-" in s:
        return date.fromisoformat(s[:10])
    return datetime.strptime(s[:8], "%Y%m%d").date()


def fnum(x: str | float | int | None) -> float:
    try:
        return float(x or 0)
    except (TypeError, ValueError):
        return 0.0


def moving_avg(values: list[float], window: int) -> list[float]:
    out: list[float] = []
    for i in range(len(values)):
        lo = max(0, i - window + 1)
        chunk = values[lo : i + 1]
        out.append(mean(chunk) if chunk else 0.0)
    return out


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--days", type=int, default=500)
    parser.add_argument("--label", default=None)
    parser.add_argument(
        "--publish-doc",
        action="store_true",
        help="Copia el informe a doc/ops/report-adsense-history-YYYY-MM-DD.md",
    )
    args = parser.parse_args()

    from googleapiclient.discovery import build

    project = load_project(args.project)
    creds, token = load_adsense_creds()
    print(f"AdSense auth ← {token.name}")
    service = build("adsense", "v2", credentials=creds, cache_discovery=False)
    accounts = service.accounts().list().execute().get("accounts") or []
    if not accounts:
        raise SystemExit("Sin cuenta AdSense en este OAuth.")
    account = accounts[0]["name"]

    end = date.today() - timedelta(days=1)
    start = end - timedelta(days=args.days - 1)
    out = snapshot_dir(project, args.label)
    metrics_daily = [
        "ESTIMATED_EARNINGS",
        "PAGE_VIEWS",
        "CLICKS",
        "IMPRESSIONS",
        "IMPRESSIONS_RPM",
    ]

    daily_raw = generate(service, account, start, end, ["DATE"], metrics_daily)
    daily = rows_to_dicts(daily_raw)
    # normalize dates
    for r in daily:
        r["_date"] = parse_day(str(r.get("DATE", "")))
        r["earnings"] = fnum(r.get("ESTIMATED_EARNINGS"))
        r["page_views"] = fnum(r.get("PAGE_VIEWS"))
        r["clicks"] = fnum(r.get("CLICKS"))
        r["impressions"] = fnum(r.get("IMPRESSIONS"))
        r["rpm"] = fnum(r.get("IMPRESSIONS_RPM"))
    daily.sort(key=lambda x: x["_date"])
    write_csv(
        out / "adsense-daily-long.csv",
        [
            {
                "DATE": r["_date"].isoformat(),
                "ESTIMATED_EARNINGS": r["earnings"],
                "PAGE_VIEWS": r["page_views"],
                "CLICKS": r["clicks"],
                "IMPRESSIONS": r["impressions"],
                "IMPRESSIONS_RPM": r["rpm"],
            }
            for r in daily
        ],
    )
    print(f"daily → {len(daily)} days ({start} … {end})")

    # Placement / format for full window (may be heavy; use monthly if fails)
    for dim, name in (
        ("AD_PLACEMENT_NAME", "adsense-by-placement-long.csv"),
        ("AD_FORMAT_NAME", "adsense-by-format-long.csv"),
        ("PLATFORM_TYPE_CODE", "adsense-by-platform-long.csv"),
    ):
        try:
            rep = generate(
                service,
                account,
                start,
                end,
                [dim],
                ["ESTIMATED_EARNINGS", "CLICKS", "IMPRESSIONS", "PAGE_VIEWS"],
            )
            rows = rows_to_dicts(rep)
            rows.sort(key=lambda x: fnum(x.get("ESTIMATED_EARNINGS")), reverse=True)
            write_csv(out / name, rows)
            print(f"{dim} → {len(rows)} rows")
        except Exception as ex:
            print(f"{dim} skip: {ex}")

    # Units last 90d
    start90 = end - timedelta(days=89)
    try:
        units = rows_to_dicts(
            generate(
                service,
                account,
                start90,
                end,
                ["AD_UNIT_NAME"],
                ["ESTIMATED_EARNINGS", "CLICKS", "IMPRESSIONS", "IMPRESSIONS_RPM"],
            )
        )
        units.sort(key=lambda x: fnum(x.get("ESTIMATED_EARNINGS")), reverse=True)
        write_csv(out / "adsense-by-unit-90d.csv", units)
    except Exception as ex:
        print(f"units 90d skip: {ex}")
        units = []

    # Analysis
    earn = [r["earnings"] for r in daily]
    ma28 = moving_avg(earn, 28)
    cliffs: list[tuple[date, float, float, float]] = []
    for i, r in enumerate(daily):
        if i < 28:
            continue
        m = ma28[i - 1] if ma28[i - 1] else 0
        if m <= 0:
            continue
        drop = (r["earnings"] - m) / m
        if drop <= -0.30:
            cliffs.append((r["_date"], r["earnings"], m, drop))

    # Weekly aggregates
    weeks: dict[str, dict] = defaultdict(lambda: {"earn": 0.0, "pv": 0.0, "imp": 0.0, "clicks": 0.0, "n": 0})
    months: dict[str, dict] = defaultdict(lambda: {"earn": 0.0, "pv": 0.0, "imp": 0.0, "clicks": 0.0, "n": 0})
    for r in daily:
        iso = r["_date"].isocalendar()
        wk = f"{iso.year}-W{iso.week:02d}"
        mo = r["_date"].strftime("%Y-%m")
        for bucket, key in ((weeks, wk), (months, mo)):
            bucket[key]["earn"] += r["earnings"]
            bucket[key]["pv"] += r["page_views"]
            bucket[key]["imp"] += r["impressions"]
            bucket[key]["clicks"] += r["clicks"]
            bucket[key]["n"] += 1

    top_weeks = sorted(weeks.items(), key=lambda x: x[1]["earn"], reverse=True)[:12]
    top_months = sorted(months.items(), key=lambda x: x[1]["earn"], reverse=True)[:12]
    worst_weeks = sorted(weeks.items(), key=lambda x: x[1]["earn"])[:8]

    # Classify erosion vs cliff: look at 90d CTR proxy (clicks/impressions)
    if len(daily) >= 180:
        first90 = daily[:90]
        last90 = daily[-90:]
        def ctr(rows):
            c = sum(r["clicks"] for r in rows)
            i = sum(r["impressions"] for r in rows)
            return (c / i) if i else 0.0
        def epv(rows):
            e = sum(r["earnings"] for r in rows)
            p = sum(r["page_views"] for r in rows)
            return (e / p) if p else 0.0
        early_ctr, late_ctr = ctr(first90), ctr(last90)
        early_epv, late_epv = epv(first90), epv(last90)
        early_earn = sum(r["earnings"] for r in first90)
        late_earn = sum(r["earnings"] for r in last90)
    else:
        early_ctr = late_ctr = early_epv = late_epv = early_earn = late_earn = 0.0

    # Cluster cliffs into windows
    cliff_windows: list[tuple[date, date, int]] = []
    if cliffs:
        w_start = cliffs[0][0]
        w_end = cliffs[0][0]
        count = 1
        for d, *_ in cliffs[1:]:
            if (d - w_end).days <= 7:
                w_end = d
                count += 1
            else:
                cliff_windows.append((w_start, w_end, count))
                w_start, w_end, count = d, d, 1
        cliff_windows.append((w_start, w_end, count))

    placement_path = out / "adsense-by-placement-long.csv"
    placement_lines = []
    if placement_path.is_file() and placement_path.stat().st_size:
        with placement_path.open(encoding="utf-8") as fh:
            placement_lines = list(csv.DictReader(fh))

    lines: list[str] = []
    lines.append(f"# AdSense history — {project.id}")
    lines.append("")
    lines.append(f"- Rango API: **{start.isoformat()} → {end.isoformat()}** ({len(daily)} días)")
    lines.append(f"- Earnings totales (periodo): **${sum(earn):.2f}**")
    if daily:
        lines.append(
            f"- Media diaria: **${mean(earn):.3f}** · máx día ${max(earn):.2f} ({daily[earn.index(max(earn))]['_date']}) · mín ${min(earn):.2f}"
        )
    lines.append("")
    lines.append("## Lectura: erosión vs cliff")
    lines.append("")
    if early_earn:
        lines.append(
            f"- Primeros 90d vs últimos 90d earnings: **${early_earn:.2f}** → **${late_earn:.2f}** ({((late_earn-early_earn)/early_earn*100) if early_earn else 0:+.0f}%)"
        )
        lines.append(
            f"- CTR proxy (clicks/impr): **{early_ctr*100:.2f}%** → **{late_ctr*100:.2f}%**"
        )
        lines.append(
            f"- $/pageview: **${early_epv:.4f}** → **${late_epv:.4f}**"
        )
        if late_ctr < early_ctr * 0.85 and late_earn < early_earn * 0.85:
            lines.append(
                "- Señal dominante: **erosión gradual** (compatible con AI Overviews / menos clics orgánicos), no solo un corte de servidor."
            )
        if cliff_windows:
            lines.append(
                "- También hay **ventanas cliff** (días ≤ −30% vs MA28) — candidatas a outage o shock de indexación:"
            )
            for a, b, n in sorted(cliff_windows, key=lambda x: -x[2])[:8]:
                lines.append(f"  - {a} → {b} ({n} días bajo media)")
    lines.append("")
    lines.append("## Top meses")
    lines.append("")
    lines.append("| Mes | $ | PV | Imp | Clicks |")
    lines.append("| --- | ---: | ---: | ---: | ---: |")
    for mo, v in top_months:
        lines.append(
            f"| {mo} | {v['earn']:.2f} | {int(v['pv'])} | {int(v['imp'])} | {int(v['clicks'])} |"
        )
    lines.append("")
    lines.append("## Top semanas")
    lines.append("")
    lines.append("| Semana | $ | PV | Imp |")
    lines.append("| --- | ---: | ---: | ---: |")
    for wk, v in top_weeks:
        lines.append(f"| {wk} | {v['earn']:.2f} | {int(v['pv'])} | {int(v['imp'])} |")
    lines.append("")
    lines.append("## Semanas más bajas")
    lines.append("")
    for wk, v in worst_weeks:
        lines.append(f"- {wk}: ${v['earn']:.2f} ({int(v['pv'])} PV)")
    lines.append("")
    lines.append("## Auto vs Manual / formatos (periodo completo)")
    lines.append("")
    if placement_lines:
        lines.append("| Placement | $ | Clicks | Imp |")
        lines.append("| --- | ---: | ---: | ---: |")
        for r in placement_lines:
            lines.append(
                f"| {r.get('AD_PLACEMENT_NAME')} | {fnum(r.get('ESTIMATED_EARNINGS')):.2f} | {fnum(r.get('CLICKS')):.0f} | {fnum(r.get('IMPRESSIONS')):.0f} |"
            )
    else:
        lines.append("_Sin datos de placement._")
    lines.append("")
    lines.append("## Unidades (últimos 90d)")
    lines.append("")
    if units:
        lines.append("| Unidad | $ | Clicks | Imp | RPM |")
        lines.append("| --- | ---: | ---: | ---: | ---: |")
        for r in units[:15]:
            lines.append(
                f"| {r.get('AD_UNIT_NAME')} | {fnum(r.get('ESTIMATED_EARNINGS')):.2f} | {fnum(r.get('CLICKS')):.0f} | {fnum(r.get('IMPRESSIONS')):.0f} | {fnum(r.get('IMPRESSIONS_RPM')):.2f} |"
            )
    lines.append("")
    lines.append("## Fechas clave de contenido (Colombia)")
    lines.append("")
    for m, label, _actions in SEASONAL_WINDOWS:
        vals = [v["earn"] for mo, v in months.items() if mo.endswith(f"-{m:02d}")]
        avg = mean(vals) if vals else 0
        lines.append(
            f"- **Mes {m:02d}** — {label}. Media $ en muestra: **${avg:.2f}**/mes ({len(vals)} años)"
        )
    lines.append("")
    lines.append("## Implicaciones → backlog")
    lines.append("")
    lines.append("1. Priorizar páginas con impresiones altas y CTR bajo (oleada GSC).")
    lines.append("2. Mantener in-article + tools/descargas (anti zero-click).")
    lines.append("3. Publicar/actualizar en ventanas UVT (nov–dic), SMMLV (ene), renta (mar–abr).")
    lines.append("4. Acciones priorizadas: `doc/ops/backlog-crecimiento.md`")
    lines.append("5. Ritual de medición: `doc/ops/plan-medicion.md`")
    lines.append("")

    report_path = out / "report-adsense-history.md"
    report_body = "\n".join(lines) + "\n"
    report_path.write_text(report_body, encoding="utf-8")
    meta_path = out / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    meta["adsense_history"] = {
        "start": start.isoformat(),
        "end": end.isoformat(),
        "days": len(daily),
        "total_earnings": round(sum(earn), 2),
        "early90_earnings": round(early_earn, 2) if early_earn else None,
        "late90_earnings": round(late_earn, 2) if late_earn else None,
        "cliff_windows": [
            {"start": a.isoformat(), "end": b.isoformat(), "days": n}
            for a, b, n in cliff_windows
        ],
    }
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Report → {report_path}")

    if args.publish_doc:
        DOC_OPS.mkdir(parents=True, exist_ok=True)
        doc_name = f"report-adsense-history-{end.isoformat()}.md"
        doc_path = DOC_OPS / doc_name
        header = (
            f"_Generado por `scripts/metrics/analyze_adsense_history.py` "
            f"({datetime.now().isoformat(timespec='seconds')}). "
            f"Backlog vivo: [backlog-crecimiento.md](./backlog-crecimiento.md)._\n\n"
        )
        doc_path.write_text(header + report_body, encoding="utf-8")
        # Alias estable “último”
        latest = DOC_OPS / "report-adsense-history-latest.md"
        latest.write_text(header + report_body, encoding="utf-8")
        print(f"Doc → {doc_path}")
        print(f"Doc → {latest}")


if __name__ == "__main__":
    main()
