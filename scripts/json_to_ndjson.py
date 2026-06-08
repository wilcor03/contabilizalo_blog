"""
Convierte public/data/categories.json y posts.json al formato NDJSON
que acepta `sanity dataset import`.

Cambios que aplica:
  - Añade _type:"category" a cada categoría.
  - Convierte el campo `category` de los posts (objeto embebido)
    a una referencia { _type:"reference", _ref:"category-id" }.
  - Convierte el campo `author` a referencia { _type:"reference", _ref:"author-id" }.
  - Convierte `relatedPosts` (lista de objetos) a lista de referencias.
  - Extrae autores únicos de los posts y genera authors.ndjson.
  - Normaliza publishedAt / _updatedAt a ISO-8601 con "T" y "Z".

Salida: scripts/output/{categories,authors,posts}.ndjson
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "public" / "data"
OUT_DIR = Path(__file__).resolve().parent / "output"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def fix_datetime(value: str | None) -> str | None:
    """'2013-03-04 02:30:53' → '2013-03-04T02:30:53Z'"""
    if not value:
        return value
    # Ya tiene T → dejar si termina en Z, añadir Z si no
    if "T" in value:
        return value if value.endswith("Z") else value + "Z"
    # Formato MySQL: reemplazar espacio por T y añadir Z
    clean = re.sub(r"\s+", "T", value.strip())
    return clean + "Z"


def to_ref(obj: dict | None) -> dict | None:
    if not obj or not obj.get("_id"):
        return None
    return {"_type": "reference", "_ref": obj["_id"]}


# ---------------------------------------------------------------------------
# Categorías
# ---------------------------------------------------------------------------
categories_raw: list[dict] = json.loads((DATA_DIR / "categories.json").read_text("utf-8"))

categories_ndjson = OUT_DIR / "categories.ndjson"
with categories_ndjson.open("w", encoding="utf-8") as f:
    for cat in categories_raw:
        doc = {**cat, "_type": "category"}
        # Sanity no acepta campos vacíos en algunos contextos; limpiar seoDescription vacío
        if doc.get("seoDescription") == "":
            doc.pop("seoDescription", None)
        f.write(json.dumps(doc, ensure_ascii=False) + "\n")

print(f"✓ categories.ndjson — {len(categories_raw)} documentos")

# ---------------------------------------------------------------------------
# Posts → también extraer autores
# ---------------------------------------------------------------------------
posts_raw: list[dict] = json.loads((DATA_DIR / "posts.json").read_text("utf-8"))

authors: dict[str, dict] = {}  # id → doc

posts_ndjson = OUT_DIR / "posts.ndjson"
with posts_ndjson.open("w", encoding="utf-8") as f:
    for post in posts_raw:
        doc = dict(post)

        # Fechas ISO-8601
        doc["publishedAt"] = fix_datetime(doc.get("publishedAt"))
        doc["_updatedAt"] = fix_datetime(doc.get("_updatedAt"))

        # category: objeto embebido → referencia
        cat_obj = doc.get("category")
        if isinstance(cat_obj, dict) and cat_obj.get("_id"):
            doc["category"] = to_ref(cat_obj)

        # author: objeto embebido → referencia + guardar en autores
        auth_obj = doc.get("author")
        if isinstance(auth_obj, dict) and auth_obj.get("_id"):
            aid = auth_obj["_id"]
            if aid not in authors:
                authors[aid] = {
                    "_id": aid,
                    "_type": "author",
                    "name": auth_obj.get("name", ""),
                }
            doc["author"] = to_ref(auth_obj)

        # relatedPosts: lista de objetos → lista de referencias
        rp = doc.get("relatedPosts")
        if isinstance(rp, list) and rp:
            doc["relatedPosts"] = [
                to_ref(p) for p in rp if isinstance(p, dict) and p.get("_id")
            ]
        elif rp is None:
            doc.pop("relatedPosts", None)

        # seoDescription vacío → quitar
        if doc.get("seoDescription") == "":
            doc.pop("seoDescription", None)

        f.write(json.dumps(doc, ensure_ascii=False) + "\n")

print(f"✓ posts.ndjson    — {len(posts_raw)} documentos")

# ---------------------------------------------------------------------------
# Autores
# ---------------------------------------------------------------------------
authors_ndjson = OUT_DIR / "authors.ndjson"
with authors_ndjson.open("w", encoding="utf-8") as f:
    for auth_doc in authors.values():
        f.write(json.dumps(auth_doc, ensure_ascii=False) + "\n")

print(f"✓ authors.ndjson  — {len(authors)} documentos")
print()
print("Archivos listos en:", OUT_DIR)
print()
print("Para importar a Sanity, ejecuta en orden:")
print("  npx sanity@latest dataset import scripts/output/authors.ndjson production --replace")
print("  npx sanity@latest dataset import scripts/output/categories.ndjson production --replace")
print("  npx sanity@latest dataset import scripts/output/posts.ndjson production --replace")
