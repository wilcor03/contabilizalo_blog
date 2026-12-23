#!/usr/bin/env python3
"""Probe Facebook Page + linked Instagram for the local Meta token (no secrets printed)."""
from __future__ import annotations

import json
import os
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

try:
    from dotenv import load_dotenv

    load_dotenv(ROOT / ".env.local")
    load_dotenv(ROOT / ".env")
except ImportError:
    pass

GRAPH = "https://graph.facebook.com/v21.0"
DEFAULT_PAGE_ID = "559714470714981"


def load_token() -> str:
    path = Path((os.environ.get("FACEBOOK_PAGE_TOKEN_PATH") or "").strip())
    if not path.is_file():
        raise SystemExit(f"Missing token file: {path}")
    token = path.read_text(encoding="utf-8").strip()
    if not token:
        raise SystemExit("Token file empty")
    return token


def graph_get(path: str, token: str, **params: str) -> dict:
    q = urllib.parse.urlencode({**params, "access_token": token})
    url = f"{GRAPH}/{path.lstrip('/')}?{q}"
    try:
        with urllib.request.urlopen(url, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise SystemExit(f"FAIL {path} HTTP {e.code}: {body[:600]}") from e


def main() -> None:
    token = load_token()
    pid = (os.environ.get("FACEBOOK_PAGE_ID") or DEFAULT_PAGE_ID).strip()

    page = graph_get(
        pid,
        token,
        fields="id,name,access_token,instagram_business_account",
    )
    print(f"OK page: {page.get('name')} id={page.get('id')}")
    iba = (page.get("instagram_business_account") or {}).get("id")
    print(f"instagram_business_account: {iba or '(none)'}")

    if iba:
        ig = graph_get(iba, token, fields="id,username,name")
        print(f"OK ig: @{ig.get('username')} name={ig.get('name')} id={ig.get('id')}")

    # Permissions via debug_token need app access token sometimes; try scopes from /me/permissions
    try:
        perms = graph_get("me/permissions", token)
        granted = sorted(
            p["permission"]
            for p in (perms.get("data") or [])
            if p.get("status") == "granted"
        )
        print("granted=" + (",".join(granted) if granted else "(empty)"))
    except SystemExit as exc:
        print(f"permissions probe skipped: {exc}")


if __name__ == "__main__":
    main()
