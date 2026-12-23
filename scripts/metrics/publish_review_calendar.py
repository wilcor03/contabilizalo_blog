#!/usr/bin/env python3
"""Publica cronograma de revisiones Contabilizalo en Google Calendar."""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.auth import calendar_credentials

SCHEDULE_PATH = ROOT / "doc" / "ops" / "review-schedule.json"
MARKER = "contabilizalo_schedule"
GOAL_MARKER = "contabilizalo_goal"


def load_schedule(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def _parse_hm(s: str) -> tuple[int, int]:
    h, m = s.split(":")
    return int(h), int(m)


def local_dt(day: str, hm: str, tz: ZoneInfo) -> datetime:
    y, mo, d = (int(x) for x in day.split("-"))
    h, mi = _parse_hm(hm)
    return datetime(y, mo, d, h, mi, tzinfo=tz)


def rfc3339(dt: datetime) -> str:
    return dt.isoformat()


def private_props(extra: dict | None = None) -> dict:
    props = {MARKER: "1", "source": "contabilizalo_next_web"}
    if extra:
        props.update({k: str(v) for k, v in extra.items()})
    return {"private": props}


def milestone_body(m: dict, tz_name: str, goal: dict) -> dict:
    start = local_dt(m["date"], m.get("time_start") or "09:00", ZoneInfo(tz_name))
    end = start + timedelta(minutes=int(m.get("duration_minutes") or 30))
    desc = m.get("description") or ""
    desc += (
        f"\n\nMeta: ${goal.get('target_usd')} AdSense web "
        f"({goal.get('start')} → {goal.get('end')}). "
        f"Doc: {goal.get('doc')}"
    )
    return {
        "summary": m["summary"],
        "description": desc.strip(),
        "start": {"dateTime": rfc3339(start), "timeZone": tz_name},
        "end": {"dateTime": rfc3339(end), "timeZone": tz_name},
        "reminders": {
            "useDefault": False,
            "overrides": [
                {"method": "popup", "minutes": 30},
                {"method": "popup", "minutes": 10},
            ],
        },
        "extendedProperties": private_props(
            {"kind": m.get("kind") or "milestone", "date": m["date"]}
        ),
    }


def weekly_body(weekly: dict, tz_name: str, goal: dict) -> dict:
    start = local_dt(
        weekly["from"], weekly.get("time_start") or "09:00", ZoneInfo(tz_name)
    )
    end = start + timedelta(minutes=int(weekly.get("duration_minutes") or 15))
    until = weekly["until"].replace("-", "") + "T235959Z"
    byday = weekly.get("byweekday") or "MO"
    desc = weekly.get("description") or ""
    desc += f"\n\nMeta: ${goal.get('target_usd')} · {goal.get('doc')}"
    return {
        "summary": weekly["summary"],
        "description": desc.strip(),
        "start": {"dateTime": rfc3339(start), "timeZone": tz_name},
        "end": {"dateTime": rfc3339(end), "timeZone": tz_name},
        "recurrence": [f"RRULE:FREQ=WEEKLY;BYDAY={byday};UNTIL={until}"],
        "reminders": {
            "useDefault": False,
            "overrides": [{"method": "popup", "minutes": 15}],
        },
        "extendedProperties": private_props({"kind": "weekly_ritual"}),
    }


def goal_block_body(goal: dict, tz_name: str) -> dict:
    """Evento de día completo que marca la ventana de la meta."""
    return {
        "summary": goal.get("title") or "Meta AdSense Contabilizalo",
        "description": (
            f"Ventana {goal.get('start')} → {goal.get('end')}. "
            f"Meta ${goal.get('target_usd')} (rango {goal.get('range_usd')}). "
            f"Solo AdSense del sitio. Doc: {goal.get('doc')}"
        ),
        "start": {"date": goal["start"]},
        "end": {"date": goal["end"]},
        "extendedProperties": private_props(
            {GOAL_MARKER: "1", "kind": "goal_window"}
        ),
    }


def list_marked_events(service, calendar_id: str) -> list[dict]:
    out: list[dict] = []
    page = None
    while True:
        resp = (
            service.events()
            .list(
                calendarId=calendar_id,
                privateExtendedProperty=f"{MARKER}=1",
                maxResults=250,
                pageToken=page,
                singleEvents=False,
            )
            .execute()
        )
        out.extend(resp.get("items") or [])
        page = resp.get("nextPageToken")
        if not page:
            break
    return out


def delete_marked(service, calendar_id: str) -> int:
    items = list_marked_events(service, calendar_id)
    for ev in items:
        service.events().delete(
            calendarId=calendar_id, eventId=ev["id"]
        ).execute()
    return len(items)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Publica revisiones Contabilizalo en Google Calendar"
    )
    parser.add_argument(
        "--schedule",
        default=str(SCHEDULE_PATH),
        help="Ruta a review-schedule.json",
    )
    parser.add_argument("--calendar", default="primary", help="calendarId")
    parser.add_argument(
        "--apply",
        action="store_true",
        help="Crear eventos (sin esto solo dry-run)",
    )
    parser.add_argument(
        "--replace",
        action="store_true",
        help="Borrar eventos previos marcados Contabilizalo y recrear",
    )
    args = parser.parse_args()

    schedule = load_schedule(Path(args.schedule))
    tz_name = schedule.get("timezone") or "America/Bogota"
    goal = schedule.get("goal") or {}
    weekly = schedule.get("weekly_ritual") or {}
    milestones = schedule.get("milestones") or []

    planned = []
    if goal.get("start") and goal.get("end"):
        planned.append(("goal_window", goal_block_body(goal, tz_name)))
    if weekly:
        planned.append(("weekly", weekly_body(weekly, tz_name, goal)))
    for m in milestones:
        planned.append((m.get("date"), milestone_body(m, tz_name, goal)))

    print(f"Cronograma: {args.schedule}")
    print(f"Meta: ${goal.get('target_usd')} · {goal.get('start')} → {goal.get('end')}")
    print(f"Eventos a crear: {len(planned)}")
    for kind, body in planned:
        print(f"  · [{kind}] {body.get('summary')}")

    if not args.apply:
        print("\nDry-run. Para publicar: añade --apply")
        print("(Antes: python scripts/metrics/oauth_setup.py --only calendar)")
        return

    from googleapiclient.discovery import build

    creds = calendar_credentials()
    service = build("calendar", "v3", credentials=creds, cache_discovery=False)

    if args.replace:
        n = delete_marked(service, args.calendar)
        print(f"Eliminados previos marcados: {n}")

    created = []
    for kind, body in planned:
        ev = (
            service.events()
            .insert(calendarId=args.calendar, body=body)
            .execute()
        )
        created.append(ev)
        print(f"OK [{kind}] {ev.get('htmlLink')}")

    out = ROOT / "tmp" / "metrics" / "contabilizalo" / "calendar-publish.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        json.dumps(
            {
                "calendar": args.calendar,
                "created": [
                    {
                        "id": e.get("id"),
                        "summary": e.get("summary"),
                        "htmlLink": e.get("htmlLink"),
                    }
                    for e in created
                ],
            },
            indent=2,
            ensure_ascii=False,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Log → {out}")
    print(f"Listo: {len(created)} eventos en calendario `{args.calendar}`")


if __name__ == "__main__":
    main()
