#!/usr/bin/env python3
"""Pull GSC + GA4 y genera report.md + dashboard.html (multi-proyecto)."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import load_project, snapshot_dir
from scripts.metrics.dashboard import build_html
from scripts.metrics.pull_ga4 import pull as pull_ga4
from scripts.metrics.pull_gsc import pull as pull_gsc
from scripts.metrics.report import build_report


def main() -> None:
    parser = argparse.ArgumentParser(description="Pull GSC+GA4 + informe + dashboard")
    parser.add_argument(
        "--project",
        default=None,
        help="ID en scripts/metrics/projects/*.json (default: METRICS_PROJECT o contabilizalo)",
    )
    parser.add_argument("--days", type=int, default=28)
    parser.add_argument("--label", default=None, help="Snapshot folder (default: hoy ISO)")
    parser.add_argument("--baseline", default=None, help="Label baseline para deltas")
    parser.add_argument("--skip-gsc", action="store_true")
    parser.add_argument("--skip-ga4", action="store_true")
    parser.add_argument("--with-adsense", action="store_true")
    parser.add_argument("--with-youtube", action="store_true")
    parser.add_argument(
        "--skip-ritual",
        action="store_true",
        help="No escribir ritual.md / ritual-status.json al final",
    )
    args = parser.parse_args()

    project = load_project(args.project)
    label = args.label or date.today().isoformat()
    snap = snapshot_dir(project, label)

    if not args.skip_gsc:
        pull_gsc(project, days=args.days, label=label)
    if not args.skip_ga4:
        pull_ga4(project, days=args.days, label=label)

    if args.with_adsense:
        r = subprocess.run(
            [
                sys.executable,
                str(ROOT / "scripts" / "metrics" / "pull_adsense.py"),
                "--project",
                project.id,
                "--label",
                label,
                "--days",
                str(args.days),
            ],
            cwd=str(ROOT),
        )
        if r.returncode != 0:
            print("AdSense omitido (doc/ops/adsense-api.md)")
    if args.with_youtube:
        r = subprocess.run(
            [
                sys.executable,
                str(ROOT / "scripts" / "metrics" / "pull_youtube.py"),
                "--project",
                project.id,
                "--label",
                label,
            ],
            cwd=str(ROOT),
        )
        if r.returncode != 0:
            print("YouTube omitido (canal en perfil o YOUTUBE_* env)")

    baseline_label = args.baseline or project.baselines.get("oleada1")
    baseline = snapshot_dir(project, baseline_label) if baseline_label else None
    if baseline and not (baseline / "gsc-pages.csv").is_file():
        baseline = None

    (snap / "report.md").write_text(
        build_report(project, snap, baseline), encoding="utf-8"
    )
    (snap / "dashboard.html").write_text(
        build_html(project, snap, baseline), encoding="utf-8"
    )
    print(f"Listo [{project.id}] → {snap / 'report.md'}")
    print(f"Dashboard → {snap / 'dashboard.html'}")

    if not args.skip_ritual:
        from scripts.metrics.ritual import assess, render_markdown

        status = assess(project.id)
        (snap / "ritual-status.json").write_text(
            json.dumps(status, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )
        (snap / "ritual.md").write_text(render_markdown(status), encoding="utf-8")
        print(f"Ritual → {snap / 'ritual.md'} ({'OK' if status.get('ok') else 'ATENCIÓN'})")


if __name__ == "__main__":
    main()
