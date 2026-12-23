from __future__ import annotations

import os
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2 import service_account
from google.oauth2.credentials import Credentials as UserCredentials

from .config import ProjectProfile, ROOT, sa_key_path

# webmasters (sin .readonly) = lectura + escritura (sitemaps.submit, etc.)
GSC_SCOPES = ["https://www.googleapis.com/auth/webmasters"]
GA4_SCOPES = ["https://www.googleapis.com/auth/analytics.readonly"]
ADSENSE_SCOPES = ["https://www.googleapis.com/auth/adsense.readonly"]
YOUTUBE_SCOPES = ["https://www.googleapis.com/auth/youtube.readonly"]
YOUTUBE_WRITE_SCOPES = ["https://www.googleapis.com/auth/youtube"]
# Analytics + métricas monetarias (RPM / estimatedRevenue) — token aparte
YOUTUBE_ANALYTICS_SCOPES = [
    "https://www.googleapis.com/auth/yt-analytics.readonly",
    "https://www.googleapis.com/auth/yt-analytics-monetary.readonly",
    "https://www.googleapis.com/auth/youtube.readonly",
]
CALENDAR_SCOPES = ["https://www.googleapis.com/auth/calendar.events"]

# Suite métricas (AdSense / Calendar van en token aparte). Re-autorizar si amplías scopes.
FULL_SUITE_SCOPES = GSC_SCOPES + GA4_SCOPES + YOUTUBE_SCOPES
COMBINED_SCOPES = FULL_SUITE_SCOPES  # alias

DEFAULT_TOKEN = ROOT / "secrets" / "metrics-oauth-token.json"
DEFAULT_CLIENT = ROOT / "secrets" / "metrics-oauth-client.json"
YOUTUBE_WRITE_TOKEN = ROOT / "secrets" / "youtube-write-token.json"
CALENDAR_TOKEN = ROOT / "secrets" / "calendar-token.json"
ADSENSE_TOKEN = ROOT / "secrets" / "adsense-token.json"
YOUTUBE_ANALYTICS_TOKEN = ROOT / "secrets" / "youtube-analytics-token.json"


def auth_mode() -> str:
    """oauth | sa | auto (prefer oauth token if present)."""
    raw = (os.environ.get("METRICS_AUTH") or "auto").strip().lower()
    return raw if raw in {"oauth", "sa", "auto"} else "auto"


def oauth_token_path() -> Path:
    return Path(
        (os.environ.get("METRICS_OAUTH_TOKEN_PATH") or "").strip() or DEFAULT_TOKEN
    )


def oauth_client_path() -> Path:
    return Path(
        (os.environ.get("METRICS_OAUTH_CLIENT_PATH") or "").strip() or DEFAULT_CLIENT
    )


def _user_credentials(scopes: list[str]) -> UserCredentials:
    token = oauth_token_path()
    if not token.is_file():
        raise SystemExit(
            "Falta token OAuth. Ejecuta:\n"
            "  python scripts/metrics/oauth_setup.py\n"
            "Ver doc/ops/gsc-ga4-api.md (modo OAuth)."
        )
    creds = UserCredentials.from_authorized_user_file(str(token), scopes)
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
        token.parent.mkdir(parents=True, exist_ok=True)
        token.write_text(creds.to_json(), encoding="utf-8")
    if not creds or not creds.valid:
        raise SystemExit(
            "Token OAuth inválido o scopes incompletos. "
            "Ejecuta: python scripts/metrics/oauth_setup.py\n"
            f"Scopes pedidos: {scopes}"
        )
    # Si el token no incluye un scope requerido, Google a veces igual marca valid;
    # el API fallará con 403 — el setup --full los pide todos.
    return creds


def _sa_credentials(scopes: list[str], project: ProjectProfile | None):
    return service_account.Credentials.from_service_account_file(
        str(sa_key_path(project)),
        scopes=scopes,
    )


def credentials(scopes: list[str], project: ProjectProfile | None = None):
    mode = auth_mode()
    token_exists = oauth_token_path().is_file()
    if mode == "oauth" or (mode == "auto" and token_exists):
        return _user_credentials(scopes)
    return _sa_credentials(scopes, project)


def gsc_credentials(project: ProjectProfile | None = None):
    return credentials(GSC_SCOPES, project)


def ga4_credentials(project: ProjectProfile | None = None):
    return credentials(GA4_SCOPES, project)


def adsense_credentials(project: ProjectProfile | None = None):
    return credentials(ADSENSE_SCOPES, project)


def youtube_credentials(project: ProjectProfile | None = None):
    return credentials(YOUTUBE_SCOPES, project)


def youtube_write_credentials(project: ProjectProfile | None = None):
    """Token aparte con scope youtube (escritura). No pisa el token readonly."""
    token = Path(
        (os.environ.get("YOUTUBE_WRITE_TOKEN_PATH") or "").strip()
        or YOUTUBE_WRITE_TOKEN
    )
    if not token.is_file():
        raise SystemExit(
            "Falta token YouTube escritura. Ejecuta:\n"
            "  python scripts/metrics/oauth_setup.py --only youtube-write\n"
            "(con la cuenta propietaria/admin del canal Contabilizalo)"
        )
    creds = UserCredentials.from_authorized_user_file(
        str(token), YOUTUBE_WRITE_SCOPES
    )
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
        token.write_text(creds.to_json(), encoding="utf-8")
    if not creds or not creds.valid:
        raise SystemExit("Token youtube-write inválido; reautoriza --only youtube-write")
    return creds


def _token_credentials(token: Path, scopes: list[str], setup_hint: str) -> UserCredentials:
    if not token.is_file():
        raise SystemExit(f"Falta token. Ejecuta:\n  {setup_hint}")
    creds = UserCredentials.from_authorized_user_file(str(token), scopes)
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
        token.parent.mkdir(parents=True, exist_ok=True)
        token.write_text(creds.to_json(), encoding="utf-8")
    if not creds or not creds.valid:
        raise SystemExit(f"Token inválido. Reautoriza:\n  {setup_hint}")
    return creds


def calendar_credentials(project: ProjectProfile | None = None):
    """Token aparte con calendar.events. No pisa GSC/AdSense."""
    token = Path(
        (os.environ.get("CALENDAR_TOKEN_PATH") or "").strip() or CALENDAR_TOKEN
    )
    return _token_credentials(
        token,
        CALENDAR_SCOPES,
        "python scripts/metrics/oauth_setup.py --only calendar",
    )


def youtube_analytics_credentials(project: ProjectProfile | None = None):
    """Token aparte YouTube Analytics (+ monetary). Cuenta dueña del canal."""
    token = Path(
        (os.environ.get("YOUTUBE_ANALYTICS_TOKEN_PATH") or "").strip()
        or YOUTUBE_ANALYTICS_TOKEN
    )
    return _token_credentials(
        token,
        YOUTUBE_ANALYTICS_SCOPES,
        "python scripts/metrics/oauth_setup.py --only youtube-analytics",
    )
