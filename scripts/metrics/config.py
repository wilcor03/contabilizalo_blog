from __future__ import annotations

import json
import os
from dataclasses import dataclass, field
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PROJECTS_DIR = Path(__file__).resolve().parent / "projects"
METRICS_DIR = ROOT / "tmp" / "metrics"

try:
    from dotenv import load_dotenv

    load_dotenv(ROOT / ".env.local")
    load_dotenv(ROOT / ".env")
except ImportError:
    pass


@dataclass
class ProjectProfile:
    """Perfil agnóstico de un sitio / marca a medir."""

    id: str
    display_name: str
    site_url: str = ""
    gsc_site_url: str = ""
    ga4_property_id: str = ""
    youtube_channel_id: str = ""
    watch_paths: list[str] = field(default_factory=list)
    baselines: dict[str, str] = field(default_factory=dict)
    notes: str = ""

    @property
    def snapshots_root(self) -> Path:
        return METRICS_DIR / self.id


def list_project_ids() -> list[str]:
    if not PROJECTS_DIR.is_dir():
        return []
    return sorted(
        p.stem
        for p in PROJECTS_DIR.glob("*.json")
        if not p.name.startswith("_")
    )


def load_project(project_id: str | None = None) -> ProjectProfile:
    pid = (project_id or os.environ.get("METRICS_PROJECT") or "contabilizalo").strip()
    path = PROJECTS_DIR / f"{pid}.json"
    if not path.is_file():
        known = ", ".join(list_project_ids()) or "(ninguno)"
        raise SystemExit(
            f"No existe perfil metrics '{pid}'. "
            f"Crea scripts/metrics/projects/{pid}.json (plantilla: _template.json). "
            f"Disponibles: {known}"
        )
    raw = json.loads(path.read_text(encoding="utf-8"))
    profile = ProjectProfile(
        id=str(raw.get("id") or pid),
        display_name=str(raw.get("display_name") or pid),
        site_url=str(raw.get("site_url") or ""),
        gsc_site_url=str(raw.get("gsc_site_url") or "").strip(),
        ga4_property_id=str(raw.get("ga4_property_id") or "")
        .strip()
        .removeprefix("properties/"),
        youtube_channel_id=str(raw.get("youtube_channel_id") or "").strip(),
        watch_paths=[str(x) for x in (raw.get("watch_paths") or [])],
        baselines={str(k): str(v) for k, v in (raw.get("baselines") or {}).items()},
        notes=str(raw.get("notes") or ""),
    )

    # Env overrides (útil sin editar JSON; multi-proyecto con prefijo)
    env_prefix = f"METRICS_{pid.upper().replace('-', '_')}_"
    profile.gsc_site_url = (
        os.environ.get(f"{env_prefix}GSC_SITE_URL")
        or os.environ.get("GSC_SITE_URL")
        or profile.gsc_site_url
    ).strip()
    profile.ga4_property_id = (
        os.environ.get(f"{env_prefix}GA4_PROPERTY_ID")
        or os.environ.get("GA4_PROPERTY_ID")
        or profile.ga4_property_id
    ).strip().removeprefix("properties/")
    profile.youtube_channel_id = (
        os.environ.get(f"{env_prefix}YOUTUBE_CHANNEL_ID")
        or os.environ.get("YOUTUBE_CHANNEL_ID")
        or profile.youtube_channel_id
    ).strip()
    return profile


def sa_key_path(project: ProjectProfile | None = None) -> Path:
    candidates: list[str] = []
    if project:
        prefix = f"METRICS_{project.id.upper().replace('-', '_')}_"
        candidates.append(os.environ.get(f"{prefix}SA_KEY_PATH") or "")
    candidates.append(os.environ.get("METRICS_SA_KEY_PATH") or "")
    candidates.append(os.environ.get("GOOGLE_APPLICATION_CREDENTIALS") or "")
    raw = next((c.strip() for c in candidates if c and c.strip()), "")
    if not raw:
        raise SystemExit(
            "Falta METRICS_SA_KEY_PATH (JSON del service account compartido). "
            "Ver doc/ops/gsc-ga4-api.md"
        )
    path = Path(raw)
    if not path.is_file():
        raise SystemExit(f"No existe la clave: {path}")
    return path


def require_gsc(project: ProjectProfile) -> str:
    if not project.gsc_site_url:
        raise SystemExit(
            f"[{project.id}] Falta gsc_site_url en el perfil o GSC_SITE_URL en env. "
            "Ej. sc-domain:ejemplo.com"
        )
    return project.gsc_site_url


def require_ga4(project: ProjectProfile) -> str:
    if not project.ga4_property_id:
        raise SystemExit(
            f"[{project.id}] Falta ga4_property_id en scripts/metrics/projects/{project.id}.json "
            "o GA4_PROPERTY_ID en env (número, no G-…)."
        )
    return project.ga4_property_id


def gsc_date_range(days: int = 28) -> tuple[date, date]:
    end = date.today() - timedelta(days=3)
    start = end - timedelta(days=days - 1)
    return start, end


def ga4_date_range(days: int = 28) -> tuple[date, date]:
    end = date.today() - timedelta(days=1)
    start = end - timedelta(days=days - 1)
    return start, end


def snapshot_dir(project: ProjectProfile, label: str | None = None) -> Path:
    name = label or date.today().isoformat()
    out = project.snapshots_root / name
    out.mkdir(parents=True, exist_ok=True)
    return out


def latest_snapshot_dir(project: ProjectProfile) -> Path | None:
    root = project.snapshots_root
    if not root.is_dir():
        return None
    dirs = sorted(
        (p for p in root.iterdir() if p.is_dir() and p.name[:1].isdigit()),
        key=lambda p: p.name,
    )
    return dirs[-1] if dirs else None


# Compat: nombres antiguos usados por imports previos
def gsc_site_url() -> str:
    return require_gsc(load_project())


def ga4_property_id() -> str:
    return require_ga4(load_project())
