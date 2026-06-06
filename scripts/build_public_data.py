#!/usr/bin/env python3
"""
Lee authors.ndjson, categories.ndjson y posts.ndjson (salida de migrate.py),
resuelve referencias Sanity (_ref) y escribe JSON listo para Next.js en public/data/.

Requisito: ejecutar antes  python migrate.py

Salida:
  ../public/data/categories.json   — array
  ../public/data/posts.json       — array con category/author/relatedPosts embebidos
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).parent.resolve()
OUTPUT_DIR = SCRIPT_DIR / "output"
PUBLIC_DATA = SCRIPT_DIR.parent / "public" / "data"


def load_ndjson(path: Path) -> list[dict]:
    if not path.is_file():
        print(f"ERROR: no existe {path}. Ejecuta migrate.py primero.", file=sys.stderr)
        sys.exit(1)
    rows = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            rows.append(json.loads(line))
    return rows


def ref_id(ref_obj: dict | None) -> str | None:
    if not ref_obj or ref_obj.get("_type") != "reference":
        return None
    return ref_obj.get("_ref")


def main() -> None:
    authors_path = OUTPUT_DIR / "authors.ndjson"
    categories_path = OUTPUT_DIR / "categories.ndjson"
    posts_path = OUTPUT_DIR / "posts.ndjson"

    authors_list = load_ndjson(authors_path)
    categories_list = load_ndjson(categories_path)
    posts_raw = load_ndjson(posts_path)

    authors_by_id = {a["_id"]: a for a in authors_list}
    categories_by_id = {c["_id"]: c for c in categories_list}
    posts_by_id = {p["_id"]: p for p in posts_raw}

    def strip_category(c: dict) -> dict:
        return {
            "_id": c["_id"],
            "title": c.get("title"),
            "slug": c.get("slug"),
            "description": c.get("description"),
            "seoTitle": c.get("seoTitle"),
            "seoDescription": c.get("seoDescription"),
        }

    def strip_author(a: dict) -> dict:
        return {"_id": a["_id"], "name": a.get("name")}

    def post_card_fields(p: dict) -> dict:
        """Campos mínimos para listados y relatedPosts."""
        return {
            "_id": p["_id"],
            "title": p.get("title"),
            "slug": p.get("slug"),
            "featuredImage": p.get("featuredImage"),
            "status": p.get("status"),
            "publishedAt": p.get("publishedAt"),
        }

    enriched: list[dict] = []
    for post in posts_raw:
        p = json.loads(json.dumps(post))  # copia profunda simple

        cref = ref_id(p.get("category"))
        if cref and cref in categories_by_id:
            p["category"] = strip_category(categories_by_id[cref])

        aref = ref_id(p.get("author"))
        if aref and aref in authors_by_id:
            p["author"] = strip_author(authors_by_id[aref])

        rel = p.get("relatedPosts")
        if isinstance(rel, list):
            resolved = []
            for item in rel:
                rid = ref_id(item) if isinstance(item, dict) else None
                if rid and rid in posts_by_id:
                    resolved.append(post_card_fields(posts_by_id[rid]))
            p["relatedPosts"] = resolved if resolved else None

        enriched.append(p)

    PUBLIC_DATA.mkdir(parents=True, exist_ok=True)

    cats_out = [strip_category(c) for c in categories_list]
    posts_file = PUBLIC_DATA / "posts.json"
    cats_file = PUBLIC_DATA / "categories.json"

    with open(posts_file, "w", encoding="utf-8") as f:
        json.dump(enriched, f, ensure_ascii=False, default=str)
    with open(cats_file, "w", encoding="utf-8") as f:
        json.dump(cats_out, f, ensure_ascii=False, default=str)

    print(f"OK: {len(enriched)} posts → {posts_file}")
    print(f"OK: {len(cats_out)} categorías → {cats_file}")
    print("En .env.local pon: NEXT_PUBLIC_BLOG_DATA_SOURCE=local")


if __name__ == "__main__":
    main()
