#!/usr/bin/env python3
"""Pull YouTube Data API → tmp/metrics/<project>/<label>/youtube-videos.csv

Auth: OAuth (youtube.readonly) vía metrics-oauth-token.json, o YOUTUBE_API_KEY + channel id.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from scripts.metrics.config import load_project, snapshot_dir


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default=None)
    parser.add_argument("--label", default=None)
    parser.add_argument("--max", type=int, default=50)
    args = parser.parse_args()
    project = load_project(args.project)

    try:
        from googleapiclient.discovery import build
    except ImportError as err:
        raise SystemExit("pip install -r scripts/requirements-metrics.txt") from err

    api_key = (os.environ.get("YOUTUBE_API_KEY") or "").strip()
    channel_id = (
        project.youtube_channel_id
        or (os.environ.get("YOUTUBE_CHANNEL_ID") or "").strip()
    )

    if api_key:
        yt = build("youtube", "v3", developerKey=api_key, cache_discovery=False)
        if not channel_id:
            raise SystemExit("Con API key hace falta youtube_channel_id en el perfil o env.")
    else:
        from scripts.metrics.auth import youtube_credentials

        yt = build(
            "youtube",
            "v3",
            credentials=youtube_credentials(project),
            cache_discovery=False,
        )
        if not channel_id:
            mine = yt.channels().list(part="id,contentDetails,statistics", mine=True).execute()
            items = mine.get("items") or []
            if not items:
                raise SystemExit("OAuth OK pero no hay canal YouTube en esta cuenta Google.")
            channel_id = items[0]["id"]
            print(f"Canal detectado: {channel_id}")

    ch = yt.channels().list(part="contentDetails,statistics", id=channel_id).execute()
    items = ch.get("items") or []
    if not items:
        raise SystemExit(f"Canal no encontrado: {channel_id}")
    uploads = items[0]["contentDetails"]["relatedPlaylists"]["uploads"]
    stats = items[0].get("statistics") or {}

    videos: list[dict] = []
    page_token = None
    while len(videos) < args.max:
        pl = (
            yt.playlistItems()
            .list(
                part="snippet,contentDetails",
                playlistId=uploads,
                maxResults=min(50, args.max - len(videos)),
                pageToken=page_token,
            )
            .execute()
        )
        batch_ids = [it["contentDetails"]["videoId"] for it in pl.get("items") or []]
        if not batch_ids:
            break
        detail = (
            yt.videos().list(part="snippet,statistics", id=",".join(batch_ids)).execute()
        )
        for v in detail.get("items") or []:
            sn = v.get("snippet") or {}
            st = v.get("statistics") or {}
            videos.append(
                {
                    "videoId": v["id"],
                    "title": sn.get("title", ""),
                    "publishedAt": sn.get("publishedAt", ""),
                    "url": f"https://www.youtube.com/watch?v={v['id']}",
                    "viewCount": st.get("viewCount", 0),
                    "likeCount": st.get("likeCount", 0),
                    "commentCount": st.get("commentCount", 0),
                }
            )
        page_token = pl.get("nextPageToken")
        if not page_token:
            break

    out = snapshot_dir(project, args.label)
    path = out / "youtube-videos.csv"
    fields = [
        "videoId",
        "title",
        "publishedAt",
        "url",
        "viewCount",
        "likeCount",
        "commentCount",
    ]
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fields)
        w.writeheader()
        w.writerows(videos)

    meta_path = out / "meta.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    meta["youtube_channel_id"] = channel_id
    meta["youtube_videos"] = len(videos)
    meta["youtube_channel_stats"] = stats
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Guardar channel id en perfil si estaba vacío
    profile_path = ROOT / "scripts" / "metrics" / "projects" / f"{project.id}.json"
    if profile_path.is_file() and not project.youtube_channel_id:
        raw = json.loads(profile_path.read_text(encoding="utf-8"))
        raw["youtube_channel_id"] = channel_id
        profile_path.write_text(
            json.dumps(raw, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )
        print(f"Perfil actualizado: youtube_channel_id={channel_id}")

    print(f"YouTube OK [{project.id}] → {path} ({len(videos)} vídeos)")


if __name__ == "__main__":
    main()
