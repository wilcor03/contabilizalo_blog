#!/usr/bin/env python3
"""Estado del ritual de medición: frescura de snapshots, huecos y próximas acciones."""
from __future__ import annotations

import argparse
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import latest_snapshot_dir, load_project, snapshot_dir
from scripts.metrics.seasonal import upcoming, windows_for_month

# Umbrales de frescura (días desde el label ISO del snapshot)
FRESH_WEEKLY = 8
FRESH_MONTHLY = 35


def _parse_label_date(name: str) -> date | None:
    try:
        return date.fromisoformat(name[:10])
    except ValueError:
        return None


def _age_days(label: str, today: date | None = None) -> int | None:
    d = _parse_label_date(label)
    if not d:
        return None
    return ((today or date.today()) - d).days


def _exists(snap: Path, *names: str) -> bool:
    return any((snap / n).is_file() and (snap / n).stat().st_size > 0 for n in names)


def _pick_snapshot(project, today: date) -> Path | None:
    """Prefiere snapshot fresco con GSC+report; si no, el más reciente."""
    root = project.snapshots_root
    if not root.is_dir():
        return None
    dirs = sorted(
        (p for p in root.iterdir() if p.is_dir() and p.name[:1].isdigit()),
        key=lambda p: p.name,
        reverse=True,
    )
    if not dirs:
        return None
    scored: list[tuple[int, Path]] = []
    for p in dirs:
        age = _age_days(p.name, today)
        if age is None or age > FRESH_MONTHLY:
            continue
        score = 0
        if _exists(p, "gsc-pages.csv"):
            score += 4
        if _exists(p, "report.md"):
            score += 3
        if _exists(p, "ga4-overview.json", "ga4-pages.csv"):
            score += 2
        if _exists(p, "adsense-daily.csv", "adsense-daily-long.csv"):
            score += 1
        # Prefer fresher among equals
        score = score * 100 - age
        scored.append((score, p))
    if scored:
        scored.sort(key=lambda x: x[0], reverse=True)
        return scored[0][1]
    return latest_snapshot_dir(project)


def assess(project_id: str | None = None, today: date | None = None) -> dict:
    today = today or date.today()
    project = load_project(project_id)
    snap = _pick_snapshot(project, today)
    season = windows_for_month(today.month)
    next_windows = [
        {"month": m, "label": label, "actions": actions}
        for m, label, actions in upcoming(today.month, 3)
    ]

    status: dict = {
        "ok": True,
        "project": project.id,
        "today": today.isoformat(),
        "latest_snapshot": snap.name if snap else None,
        "age_days": _age_days(snap.name, today) if snap else None,
        "sources": {},
        "checks": [],
        "next_actions": [],
        "seasonal": {
            "current": (
                {"month": today.month, "label": season[0], "actions": season[1]}
                if season
                else None
            ),
            "upcoming": next_windows,
        },
        "baselines": project.baselines,
        "docs": {
            "plan": "doc/ops/plan-medicion.md",
            "backlog": "doc/ops/backlog-crecimiento.md",
            "hub": "doc/ops/metrics-hub.md",
        },
    }

    if not snap:
        status["ok"] = False
        status["checks"].append(
            {
                "id": "snapshot",
                "ok": False,
                "msg": "Sin snapshots. Ejecuta: python scripts/metrics/run_all.py --with-adsense",
            }
        )
        status["next_actions"].append(
            "Crear baseline: python scripts/metrics/run_all.py --label "
            f"{today.isoformat()} --with-adsense"
        )
        return status

    age = status["age_days"]
    sources = {
        "gsc": _exists(snap, "gsc-pages.csv"),
        "ga4": _exists(snap, "ga4-overview.json", "ga4-pages.csv"),
        "adsense": _exists(
            snap, "adsense-daily.csv", "adsense-daily-long.csv"
        ),
        "adsense_history": _exists(snap, "report-adsense-history.md"),
        "youtube": _exists(snap, "youtube-videos.csv"),
        "report": _exists(snap, "report.md"),
        "dashboard": _exists(snap, "dashboard.html"),
    }
    status["sources"] = sources

    weekly_ok = age is not None and age <= FRESH_WEEKLY
    status["checks"].append(
        {
            "id": "freshness_weekly",
            "ok": weekly_ok,
            "msg": (
                f"Snapshot `{snap.name}` tiene {age}d"
                if age is not None
                else "Label de snapshot no parseable"
            )
            + ("" if weekly_ok else f" (> {FRESH_WEEKLY}d → refrescar semanal)"),
        }
    )
    if not weekly_ok:
        status["ok"] = False
        status["next_actions"].append(
            f"python scripts/metrics/run_all.py --project {project.id} "
            f"--label {today.isoformat()} --with-adsense --baseline "
            f"{project.baselines.get('oleada2') or project.baselines.get('oleada1') or ''}"
        )

    for key, label in (
        ("gsc", "Search Console"),
        ("ga4", "GA4"),
        ("report", "report.md"),
    ):
        ok = sources[key]
        status["checks"].append(
            {
                "id": f"source_{key}",
                "ok": ok,
                "msg": f"{label}: {'OK' if ok else 'faltante en último snapshot'}",
            }
        )
        if not ok:
            status["ok"] = False

    if not sources["adsense"]:
        status["checks"].append(
            {
                "id": "source_adsense",
                "ok": False,
                "msg": "AdSense ausente — añade --with-adsense al pull",
            }
        )
        status["next_actions"].append(
            "python scripts/metrics/pull_adsense.py "
            f"--project {project.id} --label {snap.name}"
        )
    else:
        status["checks"].append(
            {"id": "source_adsense", "ok": True, "msg": "AdSense: OK"}
        )

    # Historia larga: al menos 1× / mes
    hist_ok = sources["adsense_history"]
    if hist_ok:
        status["checks"].append(
            {
                "id": "adsense_history",
                "ok": True,
                "msg": "Informe picos/valles presente en snapshot",
            }
        )
    else:
        # Buscar en cualquier snapshot reciente
        root = project.snapshots_root
        recent_hist = False
        if root.is_dir():
            for p in sorted(root.iterdir(), reverse=True):
                if not p.is_dir():
                    continue
                d = _parse_label_date(p.name)
                if d and (today - d).days <= FRESH_MONTHLY:
                    if _exists(p, "report-adsense-history.md"):
                        recent_hist = True
                        break
        status["checks"].append(
            {
                "id": "adsense_history",
                "ok": recent_hist,
                "msg": (
                    "Historia AdSense ≤35d en otro snapshot"
                    if recent_hist
                    else "Falta historia AdSense del mes — analyze_adsense_history.py"
                ),
            }
        )
        if not recent_hist:
            status["next_actions"].append(
                "python scripts/metrics/analyze_adsense_history.py "
                f"--project {project.id} --label {snap.name} --publish-doc"
            )

    # Estacionalidad
    if season:
        status["next_actions"].append(
            f"Ventana {today.month:02d} — {season[0]}: ver doc/ops/backlog-crecimiento.md"
        )
        for a in season[1][:2]:
            status["next_actions"].append(f"  · {a}")

    status["next_actions"].append(
        "Elegir 5–10 URLs del report.md (CTR bajo / pos 8–20) → oleada"
    )
    status["next_actions"].append(
        "Medir Δ watch_paths vs baseline a +14/+28d (GSC latencia 2–3d)"
    )

    # meta earnings si hay
    meta_path = snap / "meta.json"
    if meta_path.is_file():
        try:
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            status["meta_excerpt"] = {
                "gsc_total_clicks": meta.get("gsc_total_clicks"),
                "gsc_total_impressions": meta.get("gsc_total_impressions"),
                "adsense_history": meta.get("adsense_history"),
                "ga4_overview": meta.get("ga4_overview"),
            }
        except json.JSONDecodeError:
            pass

    return status


def render_markdown(status: dict) -> str:
    lines = [
        f"# Ritual de medición — `{status['project']}` — {status['today']}",
        "",
        f"- Snapshot: **{status.get('latest_snapshot') or 'ninguno'}**"
        + (
            f" ({status['age_days']}d)"
            if status.get("age_days") is not None
            else ""
        ),
        f"- Estado global: **{'OK' if status.get('ok') else 'ATENCIÓN'}**",
        "",
        "## Checks",
        "",
    ]
    for c in status.get("checks") or []:
        mark = "✓" if c.get("ok") else "✗"
        lines.append(f"- {mark} `{c.get('id')}` — {c.get('msg')}")
    lines += ["", "## Próximas acciones", ""]
    for a in status.get("next_actions") or []:
        lines.append(f"- {a}")
    season = (status.get("seasonal") or {}).get("current")
    if season:
        lines += [
            "",
            f"## Ventana estacional (mes {season['month']:02d}) — {season['label']}",
            "",
        ]
        for a in season.get("actions") or []:
            lines.append(f"- {a}")
    lines += [
        "",
        "## Docs",
        "",
        f"- Plan: `{status['docs']['plan']}`",
        f"- Backlog: `{status['docs']['backlog']}`",
        f"- Hub: `{status['docs']['hub']}`",
        "",
    ]
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Checklist del ritual de medición Contabilizalo / multi-proyecto"
    )
    parser.add_argument("--project", default=None)
    parser.add_argument(
        "--write",
        action="store_true",
        help="Escribe ritual-status.json + ritual.md en el último snapshot (o --label)",
    )
    parser.add_argument("--label", default=None, help="Snapshot destino al escribir")
    parser.add_argument("--json", action="store_true", help="Imprime JSON a stdout")
    args = parser.parse_args()

    status = assess(args.project)
    project = load_project(args.project)

    if args.write:
        if args.label:
            snap = snapshot_dir(project, args.label)
        elif status.get("latest_snapshot"):
            snap = snapshot_dir(project, str(status["latest_snapshot"]))
        else:
            snap = snapshot_dir(project, date.today().isoformat())
        (snap / "ritual-status.json").write_text(
            json.dumps(status, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )
        (snap / "ritual.md").write_text(render_markdown(status), encoding="utf-8")
        print(f"Ritual → {snap / 'ritual.md'}")

    if args.json:
        print(json.dumps(status, indent=2, ensure_ascii=False))
    else:
        print(render_markdown(status))

    raise SystemExit(0 if status.get("ok") else 1)


if __name__ == "__main__":
    main()
