"""
Utilidades compartidas para migración MySQL → export (NDJSON / manifests).

Rutas físicas Laravel (proyecto legacy):
  - Archivos descargables: {LARAVEL_ROOT}/storage + path + encode_name
    Ej. path=/uploads/files/1/ → storage/uploads/files/1/<encode>
  - Imágenes del blog: {LARAVEL_ROOT}/public + path + encode_name
    Ej. path=images/ → public/images/<encode>
"""

from __future__ import annotations

from pathlib import Path
from typing import Optional

# Valor típico en columna *_type (MySQL guarda una sola barra invertida).
MORPH_POST = "App\\Models\\Blog\\Post"


def normalize_db_path(path: Optional[str]) -> str:
    if not path:
        return ""
    return path.replace("\\", "/").strip("/")


def media_relative_url(path: Optional[str], encode_name: Optional[str]) -> Optional[str]:
    """Ruta relativa bajo /public/media/ del sitio Next (misma jerarquía que en BD)."""
    p = normalize_db_path(path)
    enc = (encode_name or "").strip()
    if not enc:
        return None
    if p:
        return f"{p}/{enc}"
    return enc


def media_absolute_url(
    path: Optional[str],
    encode_name: Optional[str],
    media_base_url: str,
) -> Optional[str]:
    """URL pública final, p.ej. https://midominio.com/media/images/abc.jpg

    En desarrollo (localhost) devuelve ruta relativa /media/... para que funcione en cualquier puerto.
    """
    rel = media_relative_url(path, encode_name)
    if not rel:
        return None
    base = (media_base_url or "").strip().rstrip("/")
    if not base or "localhost" in base.lower():
        return f"/media/{rel}"
    return f"{base}/{rel}"


def laravel_file_disk_path(laravel_root: Path, path: Optional[str], encode_name: Optional[str]) -> Path:
    """Ruta absoluta al archivo en disco (storage/)."""
    rel = media_relative_url(path, encode_name)
    if not rel:
        raise ValueError("path/encode_name inválidos")
    return laravel_root / "storage" / Path(rel)


def laravel_image_disk_path(laravel_root: Path, path: Optional[str], encode_name: Optional[str]) -> Path:
    """Ruta absoluta a imagen en disco (public/)."""
    rel = media_relative_url(path, encode_name)
    if not rel:
        raise ValueError("path/encode_name inválidos")
    return laravel_root / "public" / Path(rel)


def next_media_disk_path(next_public: Path, path: Optional[str], encode_name: Optional[str]) -> Path:
    """Destino bajo next/public/media/..."""
    rel = media_relative_url(path, encode_name)
    if not rel:
        raise ValueError("path/encode_name inválidos")
    return next_public / "media" / Path(rel)
