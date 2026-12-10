# -*- coding: utf-8 -*-
"""Bloqueo del proyecto VBA de ADMIX (CMG/DPB/GC vía MS-OVBA) sin reabrir hojas ActiveX."""
from __future__ import annotations

import binascii
import hashlib
import os
import re
import struct
import zipfile
from pathlib import Path

try:
    from ms_ovba_crypto import MsOvbaCrypto
except ImportError as e:  # pragma: no cover
    raise SystemExit(
        "Falta ms-ovba-crypto. Instala con: pip install ms-ovba-crypto\n" + str(e)
    ) from e


def _encode_nulls(data: bytes) -> tuple[int, bytes]:
    grbit = 0
    out = bytearray()
    for i, b in enumerate(data):
        if b == 0:
            grbit |= 1 << i
        else:
            out.append(b)
    return grbit, bytes(out)


def build_password_data(password: str, salt: bytes | None = None) -> bytes:
    """Payload DPB (29 bytes típicos) para MsOvbaCrypto.encrypt."""
    if salt is None:
        salt = os.urandom(4)
        while 0 in salt:
            salt = os.urandom(4)
    digest = hashlib.sha1(password.encode("utf-8") + salt).digest()
    grbit_key, key_nn = _encode_nulls(salt)
    grbit_hash, hash_nn = _encode_nulls(digest)
    grbits = (grbit_key & 0xF) | ((grbit_hash & 0xFFFFF) << 4)
    return bytes([0xFF]) + grbits.to_bytes(3, "little") + key_nn + hash_nn + bytes([0x00])


def project_id_from_vba(vba: bytes) -> str:
    m = re.search(rb'ID="(\{[^"]+\})"', vba)
    if not m:
        raise ValueError("ID de proyecto VBA no encontrado")
    return m.group(1).decode("ascii")


def lock_vba_bin(vba: bytes, password: str) -> bytes:
    """
    Aplica protección VBE al stream vbaProject.bin.
    CMG = fUserProtected|fVBEProtected (0x05); GC visible=0; DPB = hash de password.
    """
    if not password or len(password) < 8:
        raise ValueError("ADMIX_VBA_PASSWORD debe tener al menos 8 caracteres")

    clsid = project_id_from_vba(vba)
    cmg_h = binascii.hexlify(MsOvbaCrypto.encrypt(clsid, struct.pack("<I", 0x05))).upper().decode()
    dpb_h = binascii.hexlify(MsOvbaCrypto.encrypt(clsid, build_password_data(password))).upper().decode()
    gc_h = binascii.hexlify(MsOvbaCrypto.encrypt(clsid, bytes([0x00]))).upper().decode()

    replacements = (
        (re.compile(rb'CM[Gx]="[0-9A-Fa-f]+"'), f'CMG="{cmg_h}"'.encode("ascii")),
        (re.compile(rb'DP[Bx]="[0-9A-Fa-f]+"'), f'DPB="{dpb_h}"'.encode("ascii")),
        (re.compile(rb'G[Cx]="[0-9A-Fa-f]+"'), f'GC="{gc_h}"'.encode("ascii")),
    )
    out = vba
    for pat, repl in replacements:
        out, n = pat.subn(repl, out, count=1)
        if n != 1:
            raise ValueError(f"No se pudo escribir marcador VBA ({pat.pattern})")
    return out


def lock_xlsm_file(path: Path, password: str | None = None) -> None:
    """Reescribe xl/vbaProject.bin dentro del .xlsm (no toca ActiveX)."""
    pwd = password or vba_password()
    tmp = path.with_suffix(path.suffix + ".vbalock")
    with zipfile.ZipFile(path, "r") as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            if info.filename == "xl/vbaProject.bin":
                data = lock_vba_bin(data, pwd)
            zout.writestr(info, data)
    tmp.replace(path)


def vba_password() -> str:
    env = os.environ.get("ADMIX_VBA_PASSWORD", "").strip()
    if not env or len(env) < 8:
        raise SystemExit(
            "Define ADMIX_VBA_PASSWORD en el entorno (mín. 8 caracteres) "
            "antes de publicar el xlsm con VBA bloqueado."
        )
    return env
