#!/usr/bin/env python3
"""Genera dashboard.html autocontenido desde un snapshot tmp/metrics/<project>/<label>/."""
from __future__ import annotations

import argparse
import html
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import ProjectProfile, latest_snapshot_dir, load_project, snapshot_dir
from scripts.metrics.report import fnum, page_index, read_csv


def esc(s: object) -> str:
    return html.escape(str(s), quote=True)


def row_tr(cells: list[str]) -> str:
    return "<tr>" + "".join(f"<td>{c}</td>" for c in cells) + "</tr>"


def build_html(
    project: ProjectProfile, snap: Path, baseline: Path | None
) -> str:
    meta = {}
    if (snap / "meta.json").is_file():
        meta = json.loads((snap / "meta.json").read_text(encoding="utf-8"))
    pages = page_index(read_csv(snap / "gsc-pages.csv"), "page")
    queries = read_csv(snap / "gsc-queries.csv")
    ga4_pages = page_index(read_csv(snap / "ga4-pages.csv"), "pagePath")
    base_pages = (
        page_index(read_csv(baseline / "gsc-pages.csv"), "page")
        if baseline and (baseline / "gsc-pages.csv").is_file()
        else None
    )
    overview = meta.get("ga4_overview") or {}

    low = sorted(
        [r for r in pages.values() if r["impressions"] >= 200 and r["ctr"] < 0.03],
        key=lambda r: r["impressions"],
        reverse=True,
    )[:15]

    wave_rows = []
    for path in project.watch_paths:
        cur = pages.get(path) or {"clicks": 0, "impressions": 0, "ctr": 0, "position": 0}
        delta = ""
        if base_pages is not None:
            b = base_pages.get(path) or {"clicks": 0, "ctr": 0, "position": 0}
            delta = (
                f"<span class='muted'>Δc {cur['clicks']-b['clicks']:+.0f} · "
                f"ΔCTR {(cur['ctr']-b['ctr'])*100:+.2f}pp · "
                f"Δpos {cur['position']-b['position']:+.1f}</span>"
            )
        wave_rows.append(
            row_tr(
                [
                    f"<code>{esc(path)}</code>",
                    f"{cur['clicks']:.0f}",
                    f"{cur['impressions']:.0f}",
                    f"{cur['ctr']*100:.2f}%",
                    f"{cur['position']:.1f}",
                    delta or "—",
                ]
            )
        )
    if not wave_rows:
        wave_rows = [row_tr(["Sin watch_paths en el perfil", "—", "—", "—", "—", "—"])]

    opp_rows = [
        row_tr(
            [
                f"<code>{esc(r['path'])}</code>",
                f"{r['impressions']:.0f}",
                f"{r['clicks']:.0f}",
                f"{r['ctr']*100:.2f}%",
                f"{r['position']:.1f}",
                f"{(ga4_pages.get(r['path']) or {}).get('sessions', 0):.0f}",
            ]
        )
        for r in low
    ] or [row_tr(["Sin filas con umbral actual", "—", "—", "—", "—", "—"])]

    q_low = sorted(
        [r for r in queries if fnum(r, "impressions") >= 200 and fnum(r, "ctr") < 0.03],
        key=lambda r: fnum(r, "impressions"),
        reverse=True,
    )[:12]
    q_rows = [
        row_tr(
            [
                esc(r.get("query", "")),
                f"{fnum(r,'impressions'):.0f}",
                f"{fnum(r,'clicks'):.0f}",
                f"{fnum(r,'ctr')*100:.2f}%",
                f"{fnum(r,'position'):.1f}",
            ]
        )
        for r in q_low
    ] or [row_tr(["Sin consultas bajo umbral", "—", "—", "—", "—"])]

    sources = []
    for name, ok in [
        ("GSC páginas", (snap / "gsc-pages.csv").is_file()),
        ("GSC consultas", (snap / "gsc-queries.csv").is_file()),
        ("GA4", (snap / "ga4-overview.json").is_file()),
        ("AdSense", (snap / "adsense-daily.csv").is_file()),
        ("YouTube", (snap / "youtube-videos.csv").is_file()),
    ]:
        sources.append(
            f"<li class='{'ok' if ok else 'miss'}'>{esc(name)}: "
            f"{'conectado' if ok else 'pendiente'}</li>"
        )

    title = f"{project.display_name} Metrics — {snap.name}"
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="robots" content="noindex,nofollow"/>
<title>{esc(title)}</title>
<style>
  :root {{
    --bg: #f7f4ef; --ink: #1c1917; --muted: #78716c; --card: #fff;
    --accent: #0f766e; --line: #e7e5e4; --warn: #b45309;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0; font-family: "Segoe UI", system-ui, sans-serif;
    background: linear-gradient(180deg, #ecfdf5 0%, var(--bg) 28%);
    color: var(--ink); line-height: 1.45;
  }}
  main {{ max-width: 1100px; margin: 0 auto; padding: 2rem 1.25rem 4rem; }}
  h1 {{ font-size: 1.6rem; margin: 0 0 .35rem; }}
  h2 {{ font-size: 1.15rem; margin: 2rem 0 .75rem; }}
  .sub {{ color: var(--muted); margin: 0 0 1.5rem; }}
  .grid {{ display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: .75rem; }}
  .card {{
    background: var(--card); border: 1px solid var(--line); border-radius: 10px;
    padding: 1rem 1.1rem;
  }}
  .card b {{ display: block; font-size: 1.35rem; color: var(--accent); }}
  .card span {{ color: var(--muted); font-size: .85rem; }}
  table {{ width: 100%; border-collapse: collapse; background: var(--card);
    border: 1px solid var(--line); border-radius: 10px; overflow: hidden; font-size: .9rem; }}
  th, td {{ text-align: left; padding: .55rem .7rem; border-bottom: 1px solid var(--line); vertical-align: top; }}
  th {{ background: #f5f5f4; font-weight: 600; }}
  code {{ font-size: .82rem; }}
  .muted {{ color: var(--muted); font-size: .8rem; }}
  ul.sources {{ padding-left: 1.1rem; }}
  ul.sources .ok {{ color: var(--accent); }}
  ul.sources .miss {{ color: var(--warn); }}
  footer {{ margin-top: 2.5rem; color: var(--muted); font-size: .85rem; }}
</style>
</head>
<body>
<main>
  <h1>{esc(project.display_name)} — Metrics</h1>
  <p class="sub">Proyecto <code>{esc(project.id)}</code> · Snapshot <strong>{esc(snap.name)}</strong>
    · GSC {esc(meta.get('gsc_start','?'))} → {esc(meta.get('gsc_end','?'))}
    · GA4 {esc(meta.get('ga4_start','?'))} → {esc(meta.get('ga4_end','?'))}
  </p>

  <div class="grid">
    <div class="card"><b>{esc(meta.get('gsc_total_clicks','—'))}</b><span>Clicks GSC</span></div>
    <div class="card"><b>{esc(meta.get('gsc_total_impressions','—'))}</b><span>Impresiones GSC</span></div>
    <div class="card"><b>{esc(overview.get('sessions','—'))}</b><span>Sesiones GA4</span></div>
    <div class="card"><b>{esc(overview.get('totalUsers','—'))}</b><span>Usuarios GA4</span></div>
  </div>

  <h2>Fuentes</h2>
  <ul class="sources">{''.join(sources)}</ul>

  <h2>Rutas en seguimiento</h2>
  <table>
    <thead><tr><th>Path</th><th>Clicks</th><th>Imp.</th><th>CTR</th><th>Pos.</th><th>vs baseline</th></tr></thead>
    <tbody>{''.join(wave_rows)}</tbody>
  </table>

  <h2>Atacar — páginas CTR bajo</h2>
  <table>
    <thead><tr><th>Path</th><th>Imp.</th><th>Clicks</th><th>CTR</th><th>Pos.</th><th>Ses. GA4</th></tr></thead>
    <tbody>{''.join(opp_rows)}</tbody>
  </table>

  <h2>Atacar — consultas</h2>
  <table>
    <thead><tr><th>Consulta</th><th>Imp.</th><th>Clicks</th><th>CTR</th><th>Pos.</th></tr></thead>
    <tbody>{''.join(q_rows)}</tbody>
  </table>

  <footer>
    Hub multi-proyecto · perfil <code>scripts/metrics/projects/{esc(project.id)}.json</code>
  </footer>
</main>
</body>
</html>
"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default=None)
    parser.add_argument("--label", default=None)
    parser.add_argument("--baseline", default=None)
    args = parser.parse_args()
    project = load_project(args.project)

    snap = snapshot_dir(project, args.label) if args.label else latest_snapshot_dir(project)
    if not snap:
        raise SystemExit(f"No hay snapshots para {project.id}. Ejecuta run_all.py primero.")
    baseline = snapshot_dir(project, args.baseline) if args.baseline else None

    path = snap / "dashboard.html"
    path.write_text(build_html(project, snap, baseline), encoding="utf-8")
    print(f"Dashboard → {path}")


if __name__ == "__main__":
    main()
