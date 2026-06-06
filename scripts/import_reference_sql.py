#!/usr/bin/env python3
"""
Restaura el dump SQL del legado v1 en MySQL/MariaDB — **solo** para alimentar el ETL (migrate.py).

No forma parte de la arquitectura v2: en producción el contenido vive en Sanity. Este script es
opcional cuando necesitas una copia local del dump `admin_conta_blog.sql` para que migrate.py
pueda leer tablas; el sitio Next no depende de esta base en runtime.

Variables (.env):
  DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME
  LARAVEL_ROOT — si REFERENCE_SQL_PATH no está definido, usa:
    {LARAVEL_ROOT}/COMPLEMENTARY_DATA/admin_conta_blog.sql
  REFERENCE_SQL_PATH — ruta absoluta al .sql (opcional, prioridad sobre LARAVEL_ROOT)

Uso:
  python import_reference_sql.py
  python import_reference_sql.py --force   # DROP DATABASE + CREATE + import (¡destructivo!)
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

import mysql.connector
from mysql.connector import errors as mysql_errors
from dotenv import load_dotenv

SCRIPT_DIR = Path(__file__).parent.resolve()
load_dotenv(SCRIPT_DIR / ".env")


def sql_path_from_env() -> Path:
    explicit = os.getenv("REFERENCE_SQL_PATH", "").strip()
    if explicit:
        return Path(explicit)
    root = os.getenv("LARAVEL_ROOT", "").strip()
    if not root:
        print(
            "ERROR: Define REFERENCE_SQL_PATH o LARAVEL_ROOT en scripts/.env",
            file=sys.stderr,
        )
        sys.exit(1)
    return Path(root) / "COMPLEMENTARY_DATA" / "admin_conta_blog.sql"


def main() -> None:
    parser = argparse.ArgumentParser(description="Importar admin_conta_blog.sql a MySQL")
    parser.add_argument(
        "--force",
        action="store_true",
        help="Elimina la base DB_NAME y la vuelve a crear antes de importar",
    )
    args = parser.parse_args()

    host = os.getenv("DB_HOST", "127.0.0.1")
    port = int(os.getenv("DB_PORT", "3306"))
    user = os.getenv("DB_USER", "root")
    password = os.getenv("DB_PASSWORD", "")
    database = os.getenv("DB_NAME", "admin_conta_blog")

    dump_path = sql_path_from_env()
    if not dump_path.is_file():
        print(f"ERROR: No existe el archivo SQL: {dump_path}", file=sys.stderr)
        sys.exit(1)

    print(f"==> SQL: {dump_path} ({dump_path.stat().st_size // 1024 // 1024} MiB approx)")
    print(f"==> Destino: {user}@{host}:{port}/{database}")

    try:
        admin = mysql.connector.connect(
            host=host,
            port=port,
            user=user,
            password=password,
            charset="utf8mb4",
        )
    except mysql_errors.Error as e:
        print(f"ERROR: No se pudo conectar a MySQL: {e}", file=sys.stderr)
        print("  Comprueba que el servidor esté en marcha y DB_* en scripts/.env", file=sys.stderr)
        sys.exit(1)

    ac = admin.cursor()
    try:
        if args.force:
            print(f"==> DROP DATABASE IF EXISTS `{database}`")
            ac.execute(f"DROP DATABASE IF EXISTS `{database}`")
        print(f"==> CREATE DATABASE IF NOT EXISTS `{database}` …")
        ac.execute(
            f"CREATE DATABASE IF NOT EXISTS `{database}` "
            "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
        )
        admin.commit()
    finally:
        ac.close()
        admin.close()

    try:
        cnx = mysql.connector.connect(
            host=host,
            port=port,
            user=user,
            password=password,
            database=database,
            charset="utf8mb4",
            allow_local_infile=True,
        )
    except mysql_errors.Error as e:
        print(f"ERROR: Conexión a la base `{database}`: {e}", file=sys.stderr)
        sys.exit(1)

    sql_text = dump_path.read_text(encoding="utf-8", errors="replace")
    cursor = cnx.cursor()
    try:
        print("==> Ejecutando dump (varias sentencias; puede tardar varios minutos)…")
        for result in cursor.execute(sql_text, multi=True):
            if result is None:
                continue
            if result.with_rows:
                result.fetchall()
        cnx.commit()
    except mysql_errors.Error as e:
        cnx.rollback()
        print(f"ERROR durante el import: {e}", file=sys.stderr)
        if "already exists" in str(e).lower() or "1050" in str(e):
            print(
                "  La base ya tiene tablas. Ejecuta con --force para DROP + import limpio.",
                file=sys.stderr,
            )
        if "max_allowed_packet" in str(e).lower():
            print(
                "  Aumenta max_allowed_packet en el servidor MySQL (p. ej. 64M) y reintenta.",
                file=sys.stderr,
            )
        sys.exit(1)
    finally:
        cursor.close()
        cnx.close()

    print("OK: importación terminada. Puedes ejecutar run_full_migration.ps1 o migrate.py")


if __name__ == "__main__":
    main()
