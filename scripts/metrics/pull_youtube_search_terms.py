#!/usr/bin/env python3
"""
Extrae términos de búsqueda (YT Search) del canal y por vídeo (lote packaging).
Base técnica para validar retítulos antes de aplicar.

  python scripts/metrics/pull_youtube_search_terms.py --days 90 --publish-doc
"""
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

from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

from scripts.metrics.auth import youtube_analytics_credentials
from scripts.metrics.config import load_project, snapshot_dir

DOC_OPS = ROOT / "doc" / "ops"
DEFAULT_PACK = DOC_OPS / "yt-packaging-lote1.json"


def fnum(x) -> float:
    try:
        return float(x or 0)
    except (TypeError, ValueError):
        return 0.0


def rows_from(report: dict) -> list[dict]:
    headers = [h["name"] for h in report.get("columnHeaders") or []]
    out = []
    for row in report.get("rows") or []:
        out.append(dict(zip(headers, row)))
    return out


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


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default="contabilizalo")
    parser.add_argument("--days", type=int, default=90)
    parser.add_argument("--label", default=None)
    parser.add_argument("--pack", default=str(DEFAULT_PACK))
    parser.add_argument("--publish-doc", action="store_true")
    args = parser.parse_args()

    project = load_project(args.project)
    pack = json.loads(Path(args.pack).read_text(encoding="utf-8"))
    video_ids = [v["videoId"] for v in (pack.get("videos") or [])]
    proposed = {
        v["videoId"]: {
            "newTitle": v.get("newTitle"),
            "old_hint": None,
        }
        for v in (pack.get("videos") or [])
    }

    creds = youtube_analytics_credentials(project)
    yt = build("youtube", "v3", credentials=creds, cache_discovery=False)
    yan = build("youtubeAnalytics", "v2", credentials=creds, cache_discovery=False)

    mine = yt.channels().list(part="id,snippet", mine=True).execute().get("items") or []
    if not mine:
        raise SystemExit("Sin canal en el token Analytics.")
    channel_id = mine[0]["id"]
    wanted = (project.youtube_channel_id or pack.get("channel") or "").strip()
    if wanted and channel_id != wanted:
        raise SystemExit(f"Token canal {channel_id} ≠ esperado {wanted}")

    # current titles
    for i in range(0, len(video_ids), 50):
        batch = video_ids[i : i + 50]
        det = yt.videos().list(part="snippet", id=",".join(batch)).execute()
        for v in det.get("items") or []:
            if v["id"] in proposed:
                proposed[v["id"]]["oldTitle"] = (v.get("snippet") or {}).get("title")
                proposed[v["id"]]["oldTags"] = (v.get("snippet") or {}).get("tags") or []

    end = date.today() - timedelta(days=1)
    start = end - timedelta(days=args.days - 1)
    ids = "channel==MINE"
    out = snapshot_dir(project, args.label or f"{end.isoformat()}-yt-search")

    # Channel-level search terms
    channel_terms: list[dict] = []
    try:
        channel_terms = rows_from(
            query(
                yan,
                ids=ids,
                startDate=start.isoformat(),
                endDate=end.isoformat(),
                metrics="views,estimatedMinutesWatched",
                dimensions="insightTrafficSourceDetail",
                filters="insightTrafficSourceType==YT_SEARCH",
                sort="-views",
            )
        )
        channel_terms = channel_terms[:50]
    except HttpError as ex:
        print(f"channel search terms FAIL: {ex}")

    write_csv(out / "youtube-search-terms-channel.csv", channel_terms)

    # Per-video search terms
    per_video: dict[str, list[dict]] = {}
    for vid in video_ids:
        try:
            rows = rows_from(
                query(
                    yan,
                    ids=ids,
                    startDate=start.isoformat(),
                    endDate=end.isoformat(),
                    metrics="views,estimatedMinutesWatched",
                    dimensions="insightTrafficSourceDetail",
                    filters=(
                        f"video=={vid};insightTrafficSourceType==YT_SEARCH"
                    ),
                    sort="-views",
                    maxResults=25,
                )
            )
            per_video[vid] = rows[:15]
            print(f"OK {vid} terms={len(per_video[vid])}")
        except HttpError as ex:
            print(f"FAIL {vid}: {ex}")
            per_video[vid] = []

    # flatten csv
    flat = []
    for vid, rows in per_video.items():
        for r in rows:
            flat.append(
                {
                    "videoId": vid,
                    "oldTitle": proposed.get(vid, {}).get("oldTitle"),
                    "newTitle": proposed.get(vid, {}).get("newTitle"),
                    "searchTerm": r.get("insightTrafficSourceDetail"),
                    "views": r.get("views"),
                    "estimatedMinutesWatched": r.get("estimatedMinutesWatched"),
                }
            )
    write_csv(out / "youtube-search-terms-by-video.csv", flat)

    # Also: traffic mix per video (search vs other)
    traffic_mix = []
    for vid in video_ids:
        try:
            rows = rows_from(
                query(
                    yan,
                    ids=ids,
                    startDate=start.isoformat(),
                    endDate=end.isoformat(),
                    metrics="views",
                    dimensions="insightTrafficSourceType",
                    filters=f"video=={vid}",
                    sort="-views",
                )
            )
            total = sum(fnum(r.get("views")) for r in rows) or 1.0
            search = next(
                (
                    fnum(r.get("views"))
                    for r in rows
                    if r.get("insightTrafficSourceType") == "YT_SEARCH"
                ),
                0.0,
            )
            traffic_mix.append(
                {
                    "videoId": vid,
                    "oldTitle": proposed.get(vid, {}).get("oldTitle"),
                    "newTitle": proposed.get(vid, {}).get("newTitle"),
                    "viewsTotalSources": int(total),
                    "viewsFromSearch": int(search),
                    "pctSearch": round(100 * search / total, 1),
                }
            )
        except HttpError as ex:
            print(f"traffic mix FAIL {vid}: {ex}")

    write_csv(out / "youtube-traffic-mix-by-video.csv", traffic_mix)

    # Validation report: does proposed title cover top search terms?
    def tokenize(s: str) -> set[str]:
        import re
        import unicodedata

        s = unicodedata.normalize("NFKD", s or "")
        s = "".join(c for c in s if not unicodedata.combining(c))
        s = s.lower()
        words = re.findall(r"[a-z0-9]{3,}", s)
        stop = {
            "para",
            "como",
            "como",
            "que",
            "con",
            "del",
            "los",
            "las",
            "una",
            "por",
            "the",
            "and",
            "video",
            "gratis",
            "curso",
            "online",
            "contabilizalo",
            "paso",
        }
        return {w for w in words if w not in stop}

    lines = [
        f"# YouTube Search terms — base técnica retítulos",
        "",
        f"- Canal: `{channel_id}`",
        f"- Periodo: **{start.isoformat()} → {end.isoformat()}** ({args.days}d)",
        f"- Pack: `{Path(args.pack).name}`",
        "",
        "## Cómo leer esto",
        "",
        "1. **% Search** alto → el título debe reflejar la query (prioridad).",
        "2. **Términos top** del vídeo = evidencia; el `newTitle` debería cubrir las palabras clave.",
        "3. Si overlap bajo → **no aplicar** ese retítulo; reescribir con el término real.",
        "",
        "## Canal — top búsquedas (YT Search)",
        "",
    ]
    if channel_terms:
        lines += ["| Vistas | Término |", "| ---: | --- |"]
        for r in channel_terms[:30]:
            lines.append(
                f"| {fnum(r.get('views')):,.0f} | {r.get('insightTrafficSourceDetail')} |"
            )
    else:
        lines.append("_Sin términos a nivel canal (API vacía o filtro no soportado)._")

    lines += ["", "## Por vídeo (lote packaging)", ""]
    mix_idx = {r["videoId"]: r for r in traffic_mix}

    decisions = []
    for vid in video_ids:
        old_t = proposed.get(vid, {}).get("oldTitle") or ""
        new_t = proposed.get(vid, {}).get("newTitle") or ""
        terms = per_video.get(vid) or []
        mix = mix_idx.get(vid) or {}
        top_terms = [str(r.get("insightTrafficSourceDetail") or "") for r in terms[:5]]
        top_views = [fnum(r.get("views")) for r in terms[:5]]

        # overlap: share of top-term tokens present in new title
        term_tokens: set[str] = set()
        for t in top_terms:
            term_tokens |= tokenize(t)
        new_tok = tokenize(new_t)
        old_tok = tokenize(old_t)
        overlap_new = (
            len(term_tokens & new_tok) / len(term_tokens) if term_tokens else None
        )
        overlap_old = (
            len(term_tokens & old_tok) / len(term_tokens) if term_tokens else None
        )

        if not terms:
            verdict = "SIN_DATOS_SEARCH"
            note = "Sin términos Search en el periodo — no retitular solo por intuición; mantener o esperar más datos."
        elif overlap_new is not None and overlap_new >= 0.45:
            verdict = "OK_EVIDENCIA"
            note = "newTitle cubre bien tokens de las queries top."
        elif (
            overlap_new is not None
            and overlap_old is not None
            and overlap_new > overlap_old + 0.05
        ):
            verdict = "MEJORA_PARCIAL"
            note = "Mejor que el título viejo, pero conviene acercar más al término #1."
        elif overlap_old is not None and overlap_new is not None and overlap_old > overlap_new:
            verdict = "REVISAR_NO_APLICAR"
            note = "El título actual alinea mejor con Search que el propuesto — reescribir."
        else:
            verdict = "REVISAR"
            note = "Poca cobertura de queries; ajustar newTitle al término principal."

        decisions.append(
            {
                "videoId": vid,
                "verdict": verdict,
                "pctSearch": mix.get("pctSearch"),
                "overlap_old": overlap_old,
                "overlap_new": overlap_new,
                "topTerm": top_terms[0] if top_terms else None,
                "oldTitle": old_t,
                "newTitle": new_t,
            }
        )

        ov_old = (
            f"**{overlap_old * 100:.0f}%**" if overlap_old is not None else "n/a"
        )
        ov_new = (
            f"**{overlap_new * 100:.0f}%**" if overlap_new is not None else "n/a"
        )
        lines += [
            f"### `{vid}` — {mix.get('pctSearch', '—')}% Search",
            "",
            f"- **OLD:** {old_t}",
            f"- **NEW propuesto:** {new_t}",
            f"- Overlap tokens queries→old: {ov_old}",
            f"- Overlap tokens queries→new: {ov_new}",
            f"- **Veredicto:** `{verdict}` — {note}",
            "",
        ]
        if terms:
            lines += ["| Vistas | Término Search |", "| ---: | --- |"]
            for r in terms[:10]:
                lines.append(
                    f"| {fnum(r.get('views')):,.0f} | {r.get('insightTrafficSourceDetail')} |"
                )
            lines.append("")
        else:
            lines.append("_Sin términos por vídeo._\n")

    # Summary table
    lines += ["## Resumen veredictos", "", "| Veredicto | ID | %Search | Top término |", "| --- | --- | ---: | --- |"]
    for d in decisions:
        lines.append(
            f"| `{d['verdict']}` | `{d['videoId']}` | {d.get('pctSearch') if d.get('pctSearch') is not None else '—'} | {d.get('topTerm') or '—'} |"
        )
    lines += [
        "",
        "## Regla de aplicación",
        "",
        "- Aplicar solo `OK_EVIDENCIA` y, con edición manual, `MEJORA_PARCIAL`.",
        "- No aplicar `REVISAR_NO_APLICAR` / `SIN_DATOS_SEARCH` / `REVISAR` sin reescribir el título.",
        "",
        f"CSV: `{out / 'youtube-search-terms-by-video.csv'}`",
        "",
    ]

    report = "\n".join(lines) + "\n"
    report_path = out / "report-youtube-search-terms.md"
    report_path.write_text(report, encoding="utf-8")

    meta_path = out / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    meta["youtube_search_terms"] = {
        "start": start.isoformat(),
        "end": end.isoformat(),
        "channel_terms": len(channel_terms),
        "videos": len(video_ids),
        "decisions": decisions,
    }
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    decisions_path = out / "yt-title-verdicts.json"
    decisions_path.write_text(
        json.dumps(decisions, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    print(f"Report → {report_path}")

    if args.publish_doc:
        DOC_OPS.mkdir(parents=True, exist_ok=True)
        (DOC_OPS / f"report-youtube-search-terms-{end.isoformat()}.md").write_text(
            report, encoding="utf-8"
        )
        (DOC_OPS / "report-youtube-search-terms-latest.md").write_text(
            report, encoding="utf-8"
        )
        print(f"Doc → {DOC_OPS / 'report-youtube-search-terms-latest.md'}")


if __name__ == "__main__":
    main()
