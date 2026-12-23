#!/usr/bin/env python3
"""Pull YouTube Analytics (vistas + ingresos estimados) → snapshot + informe."""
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

from scripts.metrics.auth import youtube_analytics_credentials
from scripts.metrics.config import load_project, snapshot_dir

DOC_OPS = ROOT / "doc" / "ops"

# Métricas core (sin monetary) — fallback si monetary falla
METRICS_CORE = "views,estimatedMinutesWatched,averageViewDuration,subscribersGained,subscribersLost"
# Monetarias (requieren yt-analytics-monetary.readonly + canal monetizado)
METRICS_MONEY = (
    "estimatedRevenue,estimatedAdRevenue,grossRevenue,"
    "cpm,playbackBasedCpm,adImpressions,monetizedPlaybacks"
)


def write_csv(path: Path, rows: list[dict]) -> None:
    if not rows:
        path.write_text("", encoding="utf-8")
        return
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)


def query(yan, **kwargs):
    return yan.reports().query(**kwargs).execute()


def rows_from_report(report: dict) -> list[dict]:
    headers = [h["name"] for h in report.get("columnHeaders") or []]
    out = []
    for row in report.get("rows") or []:
        out.append(dict(zip(headers, row)))
    return out


def fnum(x) -> float:
    try:
        return float(x or 0)
    except (TypeError, ValueError):
        return 0.0


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--days", type=int, default=90)
    parser.add_argument("--label", default=None)
    parser.add_argument(
        "--publish-doc",
        action="store_true",
        help="Escribe doc/ops/report-youtube-analytics-*.md",
    )
    args = parser.parse_args()

    from googleapiclient.discovery import build
    from googleapiclient.errors import HttpError

    project = load_project(args.project)
    creds = youtube_analytics_credentials(project)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    yan = build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False)

    mine = yt.channels().list(part="id,snippet,statistics", mine=True).execute()
    mine_items = mine.get("items") or []
    if not mine_items:
        raise SystemExit(
            "OAuth OK pero esta cuenta Google no tiene canal YouTube.\n"
            "Reautoriza con el dueño de Contabilizalo:\n"
            "  python scripts/metrics/oauth_setup.py --only youtube-analytics"
        )
    oauth_channel = mine_items[0]
    oauth_channel_id = oauth_channel["id"]
    oauth_title = (oauth_channel.get("snippet") or {}).get("title", oauth_channel_id)
    print(f"OAuth canal: {oauth_title} ({oauth_channel_id})")

    wanted = (project.youtube_channel_id or "").strip()
    if wanted and wanted != oauth_channel_id:
        raise SystemExit(
            f"El token Analytics es del canal `{oauth_title}` ({oauth_channel_id}),\n"
            f"pero el perfil pide Contabilizalo `{wanted}`.\n"
            "Cierra sesión en el navegador / elige la cuenta dueña de Contabilizalo y corre:\n"
            "  python scripts/metrics/oauth_setup.py --only youtube-analytics"
        )

    channel_id = oauth_channel_id
    ch_info = oauth_channel
    title = oauth_title
    stats = ch_info.get("statistics") or {}

    end = date.today() - timedelta(days=1)
    start = end - timedelta(days=args.days - 1)
    # Analytics solo permite el canal de la cuenta autenticada
    ids = "channel==MINE"
    out = snapshot_dir(project, args.label)

    money_ok = True
    daily: list[dict] = []
    try:
        daily = rows_from_report(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics=f"{METRICS_CORE},{METRICS_MONEY}",
                dimensions="day",
                sort="day",
            )
        )
    except HttpError as ex:
        money_ok = False
        print(f"Aviso monetary/core combo: {ex}")
        try:
            daily = rows_from_report(
                query(
                    yan,
                    ids=ids,
                    startDate=start.isoformat(),
                    endDate=end.isoformat(),
                    metrics=METRICS_CORE,
                    dimensions="day",
                    sort="day",
                )
            )
            print("Fallback: solo métricas no monetarias (core).")
        except HttpError as ex2:
            raise SystemExit(
                "YouTube Analytics falló. ¿API habilitada?\n"
                "  https://console.developers.google.com/apis/api/youtubeanalytics.googleapis.com/overview\n"
                f"Detalle: {ex2}"
            ) from ex2

    write_csv(out / "youtube-analytics-daily.csv", daily)

    # Totales periodo
    totals_metrics = METRICS_CORE + (f",{METRICS_MONEY}" if money_ok else "")
    try:
        totals = rows_from_report(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics=totals_metrics,
            )
        )
    except HttpError:
        totals = rows_from_report(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics=METRICS_CORE,
            )
        )
        money_ok = False
    write_csv(out / "youtube-analytics-totals.csv", totals)

    # Top vídeos por vistas (y revenue si hay)
    video_metrics = "views,estimatedMinutesWatched"
    if money_ok:
        video_metrics += ",estimatedRevenue,estimatedAdRevenue,adImpressions"
    try:
        by_video = rows_from_report(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics=video_metrics,
                dimensions="video",
                sort="-views",
                maxResults=25,
            )
        )
    except HttpError as ex:
        print(f"by video skip: {ex}")
        by_video = []

    # Enrich titles
    if by_video:
        ids_v = [str(r.get("video")) for r in by_video if r.get("video")]
        titles: dict[str, str] = {}
        for i in range(0, len(ids_v), 50):
            batch = ids_v[i : i + 50]
            det = yt.videos().list(part="snippet", id=",".join(batch)).execute()
            for v in det.get("items") or []:
                titles[v["id"]] = (v.get("snippet") or {}).get("title", "")
        for r in by_video:
            r["title"] = titles.get(str(r.get("video")), "")
            r["url"] = f"https://www.youtube.com/watch?v={r.get('video')}"
    write_csv(out / "youtube-analytics-top-videos.csv", by_video)

    # Traffic sources
    try:
        sources = rows_from_report(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics="views,estimatedMinutesWatched",
                dimensions="insightTrafficSourceType",
                sort="-views",
                maxResults=15,
            )
        )
    except HttpError as ex:
        print(f"sources skip: {ex}")
        sources = []
    write_csv(out / "youtube-analytics-traffic.csv", sources)

    t0 = totals[0] if totals else {}
    views = fnum(t0.get("views"))
    revenue = fnum(t0.get("estimatedRevenue"))
    ad_rev = fnum(t0.get("estimatedAdRevenue"))
    minutes = fnum(t0.get("estimatedMinutesWatched"))
    days_n = max(1, (end - start).days + 1)
    rpm = (revenue / views * 1000) if views else 0.0
    monthly_run = revenue / days_n * 30.0
    views_mo = views / days_n * 30.0

    # Gap a $1000/mes (solo YT AdSense aprox.)
    gap_lines = []
    if money_ok and revenue > 0:
        need_mult = 1000.0 / monthly_run if monthly_run > 0 else float("inf")
        views_for_1k = (1000.0 / rpm * 1000) if rpm > 0 else None
        gap_lines.append(
            f"- Run-rate YT ~**${monthly_run:.2f}/mes** (RPM periodo **${rpm:.2f}**)."
        )
        gap_lines.append(
            f"- Para **$1.000/mes** solo con YT a este RPM: ~**{views_for_1k:,.0f} vistas/mes** "
            f"(ahora ~{views_mo:,.0f}/mes) → ×**{need_mult:.0f}** vistas o subir RPM."
            if views_for_1k
            else "- Sin RPM usable para proyectar vistas a $1.000."
        )
    elif not money_ok:
        gap_lines.append(
            "- **Sin métricas monetarias** (API/scope/monetización). "
            "Revisa YouTube Studio → Ingresos o reautoriza monetary scope."
        )
        gap_lines.append(
            f"- Vistas periodo: **{views:,.0f}** (~**{views_mo:,.0f}/mes**). "
            "Con RPM hipotético $1.00 harían falta ~1M vistas/mes para $1.000."
        )

    lines = [
        f"# YouTube Analytics — {title}",
        "",
        f"- Canal: `{channel_id}`",
        f"- Periodo: **{start.isoformat()} → {end.isoformat()}** ({days_n} días)",
        f"- Suscriptores (Data API): **{stats.get('subscriberCount', '—')}** · "
        f"Vistas lifetime: **{stats.get('viewCount', '—')}** · "
        f"Vídeos: **{stats.get('videoCount', '—')}**",
        f"- Monetarias en informe: **{'sí' if money_ok else 'no'}**",
        "",
        "## Totales del periodo",
        "",
        f"| Métrica | Valor |",
        f"| --- | ---: |",
        f"| Vistas | {views:,.0f} |",
        f"| Minutos vistos | {minutes:,.0f} |",
        f"| estimatedRevenue | ${revenue:.2f} |",
        f"| estimatedAdRevenue | ${ad_rev:.2f} |",
        f"| RPM (rev/vistas×1000) | ${rpm:.2f} |",
        f"| Run-rate ~30d | ${monthly_run:.2f} |",
        f"| Vistas ~30d | {views_mo:,.0f} |",
        "",
        "## Gap vs meta $1.000/mes (YT + web)",
        "",
        *gap_lines,
        "",
        "Web AdSense actual ~$4/mes → el grueso debe venir de YouTube.",
        "",
        "## Top vídeos (periodo)",
        "",
    ]
    if by_video:
        lines += [
            "| Vistas | $ est. | Título |",
            "| ---: | ---: | --- |",
        ]
        for r in by_video[:15]:
            lines.append(
                f"| {fnum(r.get('views')):,.0f} | ${fnum(r.get('estimatedRevenue')):.2f} | "
                f"{(r.get('title') or r.get('video') or '')[:80]} |"
            )
    else:
        lines.append("_Sin desglose por vídeo._")
    lines += ["", "## Fuentes de tráfico", ""]
    if sources:
        lines += ["| Fuente | Vistas |", "| --- | ---: |"]
        for r in sources:
            lines.append(
                f"| {r.get('insightTrafficSourceType')} | {fnum(r.get('views')):,.0f} |"
            )
    else:
        lines.append("_Sin fuentes._")
    lines += [
        "",
        "## Archivos",
        "",
        f"- `{out / 'youtube-analytics-daily.csv'}`",
        f"- `{out / 'youtube-analytics-top-videos.csv'}`",
        f"- `{out / 'youtube-analytics-traffic.csv'}`",
        "",
    ]

    report_body = "\n".join(lines) + "\n"
    report_path = out / "report-youtube-analytics.md"
    report_path.write_text(report_body, encoding="utf-8")

    meta_path = out / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    meta["youtube_analytics"] = {
        "channel_id": channel_id,
        "start": start.isoformat(),
        "end": end.isoformat(),
        "days": days_n,
        "views": views,
        "estimatedRevenue": round(revenue, 2),
        "estimatedAdRevenue": round(ad_rev, 2),
        "rpm": round(rpm, 4),
        "monthly_run_rate_usd": round(monthly_run, 2),
        "monthly_views_run_rate": round(views_mo, 0),
        "money_ok": money_ok,
    }
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Report → {report_path}")
    print(
        f"Vistas {views:,.0f} · revenue ${revenue:.2f} · RPM ${rpm:.2f} · "
        f"~${monthly_run:.2f}/mes"
    )

    if args.publish_doc:
        DOC_OPS.mkdir(parents=True, exist_ok=True)
        name = f"report-youtube-analytics-{end.isoformat()}.md"
        (DOC_OPS / name).write_text(report_body, encoding="utf-8")
        (DOC_OPS / "report-youtube-analytics-latest.md").write_text(
            report_body, encoding="utf-8"
        )
        print(f"Doc → {DOC_OPS / name}")


if __name__ == "__main__":
    main()
