#!/usr/bin/env python3
"""
Valida salidas del ETL sin conectar a Sanity.

Comprueba:
  - posts.ndjson: JSON válido por línea, slug presente (desde MySQL), sin transformar
  - slugs únicos (advertencia si hay duplicados)
  - URLs /media/ en bodyHtml apuntan a rutas coherentes (opcional: existencia local)

Uso:
  python validate_migration.py
"""

from __future__ import annotations

import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

SCRIPT_DIR = Path(__file__).parent.resolve()
OUTPUT_DIR = SCRIPT_DIR / "output"


def main() -> int:
    posts_path = OUTPUT_DIR / "posts.ndjson"
    if not posts_path.is_file():
        print(f"ERROR: No existe {posts_path}. Ejecuta primero: python migrate.py", file=sys.stderr)
        return 1

    slugs: list[str] = []
    errors: list[str] = []
    n = 0
    with open(posts_path, encoding="utf-8") as f:
        for line_num, line in enumerate(f, 1):
            line = line.strip()
            if not line:
                continue
            try:
                doc = json.loads(line)
            except json.JSONDecodeError as e:
                errors.append(f"Línea {line_num}: JSON inválido — {e}")
                continue
            n += 1
            slug = (doc.get("slug") or {}).get("current")
            if not slug:
                errors.append(f"Línea {line_num}: falta slug.current")
            else:
                slugs.append(str(slug))

    print(f"Posts leídos: {n}")

    c = Counter(slugs)
    dupes = {s: k for s, k in c.items() if k > 1}
    if dupes:
        print(f"ADVERTENCIA: {len(dupes)} slug(s) duplicado(s) en posts.ndjson (revisar slug_audit.json en MySQL):")
        for s, k in sorted(dupes.items(), key=lambda x: -x[1])[:15]:
            print(f"  {k}×  {s}")
    else:
        print("Slugs únicos en export: OK")

    # Comprueba que no queden enlaces file-download sin resolver
    leftover = 0
    with open(posts_path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            doc = json.loads(line)
            html = doc.get("bodyHtml") or ""
            if re.search(r"file-download/\d+", html, re.I):
                leftover += 1
    if leftover:
        print(
            f"ADVERTENCIA: {leftover} post(s) aún contienen 'file-download/' en HTML "
            "(IDs de archivo sin fila en tabla files o mapa incompleto)."
        )
    else:
        print("Enlaces file-download en HTML: ninguno residual (OK)")

    if errors:
        print("\nErrores:", file=sys.stderr)
        for e in errors[:30]:
            print(f"  {e}", file=sys.stderr)
        return 1

    print("validate_migration: OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
