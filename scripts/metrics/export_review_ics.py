#!/usr/bin/env python3
"""Exporta el cronograma a .ics (importable en Google Calendar sin API)."""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo


def utcstamp() -> str:
    return datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")

ROOT = Path(__file__).resolve().parents[2]
SCHEDULE_PATH = ROOT / "doc" / "ops" / "review-schedule.json"


def esc(text: str) -> str:
    return (
        text.replace("\\", "\\\\")
        .replace(";", "\\;")
        .replace(",", "\\,")
        .replace("\n", "\\n")
    )


def fold(line: str) -> str:
    # RFC 5545 line folding at 75 octets (approx chars)
    if len(line) <= 75:
        return line
    parts = [line[:75]]
    rest = line[75:]
    while rest:
        parts.append(" " + rest[:74])
        rest = rest[74:]
    return "\n".join(parts)


def local_dt(day: str, hm: str, tz: ZoneInfo) -> datetime:
    y, mo, d = (int(x) for x in day.split("-"))
    h, mi = (int(x) for x in hm.split(":"))
    return datetime(y, mo, d, h, mi, tzinfo=tz)


def fmt_local(dt: datetime) -> str:
    return dt.strftime("%Y%m%dT%H%M%S")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--schedule", default=str(SCHEDULE_PATH))
    parser.add_argument(
        "--out",
        default=str(ROOT / "doc" / "ops" / "contabilizalo-revisiones.ics"),
    )
    args = parser.parse_args()

    schedule = json.loads(Path(args.schedule).read_text(encoding="utf-8"))
    tz_name = schedule.get("timezone") or "America/Bogota"
    tz = ZoneInfo(tz_name)
    goal = schedule.get("goal") or {}
    weekly = schedule.get("weekly_ritual") or {}
    milestones = schedule.get("milestones") or []

    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Contabilizalo//Review Schedule//ES",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        f"X-WR-CALNAME:Contabilizalo revisiones",
        f"X-WR-TIMEZONE:{tz_name}",
    ]

    # Goal window (all-day)
    if goal.get("start") and goal.get("end"):
        end_excl = (
            datetime.fromisoformat(goal["end"]) + timedelta(days=1)
        ).strftime("%Y%m%d")
        uid = "goal-adsense-6m@contabilizalo"
        desc = (
            f"Meta ${goal.get('target_usd')} AdSense web. "
            f"Doc: {goal.get('doc')}"
        )
        lines += [
            "BEGIN:VEVENT",
            f"UID:{uid}",
            f"DTSTAMP:{utcstamp()}",
            f"DTSTART;VALUE=DATE:{goal['start'].replace('-', '')}",
            f"DTEND;VALUE=DATE:{end_excl}",
            fold(f"SUMMARY:{esc(goal.get('title') or 'Meta AdSense')}"),
            fold(f"DESCRIPTION:{esc(desc)}"),
            "END:VEVENT",
        ]

    # Weekly ritual
    if weekly:
        start = local_dt(weekly["from"], weekly.get("time_start") or "09:00", tz)
        end = start + timedelta(minutes=int(weekly.get("duration_minutes") or 15))
        until = weekly["until"].replace("-", "") + "T235959Z"
        byday = weekly.get("byweekday") or "MO"
        lines += [
            "BEGIN:VEVENT",
            "UID:weekly-ritual@contabilizalo",
            f"DTSTAMP:{utcstamp()}",
            f"DTSTART;TZID={tz_name}:{fmt_local(start)}",
            f"DTEND;TZID={tz_name}:{fmt_local(end)}",
            f"RRULE:FREQ=WEEKLY;BYDAY={byday};UNTIL={until}",
            fold(f"SUMMARY:{esc(weekly['summary'])}"),
            fold(f"DESCRIPTION:{esc(weekly.get('description') or '')}"),
            "END:VEVENT",
        ]

    for m in milestones:
        start = local_dt(m["date"], m.get("time_start") or "09:00", tz)
        end = start + timedelta(minutes=int(m.get("duration_minutes") or 30))
        slug = re.sub(r"[^a-z0-9]+", "-", m["date"] + "-" + (m.get("kind") or "m"))
        lines += [
            "BEGIN:VEVENT",
            f"UID:{slug}@contabilizalo",
            f"DTSTAMP:{utcstamp()}",
            f"DTSTART;TZID={tz_name}:{fmt_local(start)}",
            f"DTEND;TZID={tz_name}:{fmt_local(end)}",
            fold(f"SUMMARY:{esc(m['summary'])}"),
            fold(f"DESCRIPTION:{esc(m.get('description') or '')}"),
            "BEGIN:VALARM",
            "TRIGGER:-PT30M",
            "ACTION:DISPLAY",
            "DESCRIPTION:Recordatorio Contabilizalo",
            "END:VALARM",
            "END:VEVENT",
        ]

    lines.append("END:VCALENDAR")
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"ICS → {out}")
    print("Importa en Google Calendar: Configuración → Importar → elegir este archivo")


if __name__ == "__main__":
    main()
