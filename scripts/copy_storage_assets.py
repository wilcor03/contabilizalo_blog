#!/usr/bin/env python3
"""
Copia archivos físicos desde el proyecto Laravel al frontend Next.js.

Origen:
  - Archivos descargables: {LARAVEL_ROOT}/storage + path + encode_name
    (path típico: /uploads/files/1/)
  - Imágenes de posts: {LARAVEL_ROOT}/public + path + encode_name
    (path típico: images/)

Destino:
  - {NEXT_ROOT}/public/media/...  (misma jerarquía relativa que en migrate.py)

Uso:
  cd scripts
  cp .env.example .env   # o comparte el mismo .env que migrate.py
  python copy_storage_assets.py

Requisitos: pip install -r requirements.txt (mismas dependencias que migrate.py)
"""

from __future__ import annotations

import json
import logging
import os
import shutil
import sys
from pathlib import Path

import mysql.connector
from dotenv import load_dotenv
from tqdm import tqdm

from lib_migration import (
    MORPH_POST,
    laravel_file_disk_path,
    laravel_image_disk_path,
    next_media_disk_path,
)

load_dotenv()

DB_CONFIG = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "port": int(os.getenv("DB_PORT", 3306)),
    "database": os.getenv("DB_NAME", "admin_conta_blog"),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", ""),
    "charset": "utf8mb4",
    "use_unicode": True,
}

SCRIPT_DIR = Path(__file__).parent.resolve()
OUTPUT_DIR = SCRIPT_DIR / "output"

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)],
)
logger = logging.getLogger(__name__)


def main() -> None:
    laravel_root = Path(os.getenv("LARAVEL_ROOT", "")).resolve()
    next_root = Path(os.getenv("NEXT_ROOT", str(SCRIPT_DIR.parent))).resolve()
    next_public = next_root / "public"

    if not laravel_root.is_dir():
        logger.error("LARAVEL_ROOT no es un directorio válido. Configura LARAVEL_ROOT en .env")
        sys.exit(1)

    if not next_public.is_dir():
        logger.warning("Creando public/ en el proyecto Next…")
        next_public.mkdir(parents=True, exist_ok=True)

    try:
        conn = mysql.connector.connect(**DB_CONFIG)
    except mysql.connector.Error as err:
        logger.error("No se pudo conectar a MySQL: %s", err)
        sys.exit(1)

    conn.set_charset_collation("utf8mb4", "utf8mb4_unicode_ci")
    cursor = conn.cursor(dictionary=True)

    stats = {
        "files_copied": 0,
        "files_missing": 0,
        "images_copied": 0,
        "images_missing": 0,
        "errors": [],
    }

    # --- Files ---
    cursor.execute(
        "SELECT DISTINCT id, path, encode_name FROM files ORDER BY id",
    )
    file_rows = cursor.fetchall()
    logger.info("Copiando %s archivos (tabla files)…", len(file_rows))
    for row in tqdm(file_rows, desc="Archivos", unit="file"):
        try:
            src = laravel_file_disk_path(laravel_root, row["path"], row["encode_name"])
            dst = next_media_disk_path(next_public, row["path"], row["encode_name"])
        except ValueError:
            stats["errors"].append(f"file id={row['id']}: path/encode inválido")
            continue
        if not src.is_file():
            stats["files_missing"] += 1
            stats["errors"].append(f"MISSING file id={row['id']}: {src}")
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
        stats["files_copied"] += 1

    # --- Images (posts) ---
    cursor.execute(
        """
        SELECT DISTINCT id, path, encode_name
        FROM images
        WHERE imageable_type = %s
        ORDER BY id
        """,
        (MORPH_POST,),
    )
    image_rows = cursor.fetchall()
    logger.info("Copiando %s imágenes (posts)…", len(image_rows))
    for row in tqdm(image_rows, desc="Imágenes", unit="img"):
        try:
            src = laravel_image_disk_path(laravel_root, row["path"], row["encode_name"])
            dst = next_media_disk_path(next_public, row["path"], row["encode_name"])
        except ValueError:
            stats["errors"].append(f"image id={row['id']}: path/encode inválido")
            continue
        if not src.is_file():
            stats["images_missing"] += 1
            stats["errors"].append(f"MISSING image id={row['id']}: {src}")
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
        stats["images_copied"] += 1

    cursor.close()
    conn.close()

    OUTPUT_DIR.mkdir(exist_ok=True)
    report_path = OUTPUT_DIR / "copy_storage_report.json"
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(stats, f, ensure_ascii=False, indent=2)

    logger.info("—" * 40)
    logger.info("Archivos copiados: %s | no encontrados: %s", stats["files_copied"], stats["files_missing"])
    logger.info("Imágenes copiadas: %s | no encontradas: %s", stats["images_copied"], stats["images_missing"])
    logger.info("Reporte: %s", report_path)
    if stats["files_missing"] or stats["images_missing"]:
        logger.warning("Revisa las rutas LARAVEL_ROOT o archivos faltantes en el servidor legacy.")


if __name__ == "__main__":
    main()
