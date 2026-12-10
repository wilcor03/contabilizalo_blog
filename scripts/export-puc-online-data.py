# -*- coding: utf-8 -*-
"""Exporta Catalogo de ConTabilizalo_PUC_V2.xlsx → lib/herramientas/puc-data.ts

Uso: python scripts/export-puc-online-data.py
Regenerar tras rebuild del Excel PUC v2.
"""
from __future__ import annotations

import json
from datetime import date
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
XLSX = ROOT / "public" / "downloads" / "ConTabilizalo_PUC_V2.xlsx"
OUT = ROOT / "lib" / "herramientas" / "puc-data.ts"

HEADER_MARKERS = {"Código", "Codigo", "código"}


def cell_str(v) -> str:
    if v is None:
        return ""
    if isinstance(v, float) and v == int(v):
        return str(int(v))
    if isinstance(v, int):
        return str(v)
    return str(v).strip()


def export() -> None:
    if not XLSX.exists():
        raise SystemExit(f"No existe {XLSX}")

    wb = load_workbook(XLSX, read_only=True, data_only=True)
    ws = wb["Catalogo"]
    rows = list(ws.iter_rows(values_only=True))

    header_idx = None
    for i, row in enumerate(rows):
        if row and cell_str(row[0]) in HEADER_MARKERS:
            header_idx = i
            break
    if header_idx is None:
        raise SystemExit("No se encontró fila de encabezado en Catalogo")

    accounts = []
    for row in rows[header_idx + 1 :]:
        if not row:
            continue
        code = cell_str(row[0])
        name = cell_str(row[1])
        if not code or not name:
            continue
        level = cell_str(row[2]) or ""
        class_id = cell_str(row[3]) or (code[0] if code[:1].isdigit() else "")
        nature = cell_str(row[5]) or ""
        hist = cell_str(row[6]).lower() in {"sí", "si", "yes", "1", "true"}
        pyme = cell_str(row[7]).lower() in {"sí", "si", "yes", "1", "true"}
        accounts.append(
            {
                "code": code,
                "name": name,
                "level": level,
                "classId": class_id,
                "nature": nature,
                "historicInflation": hist,
                "pyme": pyme,
            }
        )

    wb.close()

    # Compact tuples keep the TS bundle smaller than verbose objects.
    tuples = [
        [
            a["code"],
            a["name"],
            a["level"],
            a["classId"],
            a["nature"],
            1 if a["historicInflation"] else 0,
            1 if a["pyme"] else 0,
        ]
        for a in accounts
    ]

    payload = json.dumps(tuples, ensure_ascii=False, separators=(",", ":"))
    today = date.today().isoformat()

    ts = f"""/**
 * Catálogo PUC online — generado desde ConTabilizalo_PUC_V2.xlsx
 * No editar a mano. Regenerar: python scripts/export-puc-online-data.py
 * Fecha export: {today} · filas: {len(tuples)}
 *
 * Tupla: [code, name, level, classId, nature, historicInflation(0|1), pyme(0|1)]
 */

export type PucRowTuple = readonly [
  code: string,
  name: string,
  level: string,
  classId: string,
  nature: string,
  historicInflation: 0 | 1,
  pyme: 0 | 1,
];

export const PUC_EXPORT_META = {{
  sourceFile: 'ConTabilizalo_PUC_V2.xlsx',
  exportedAt: '{today}',
  count: {len(tuples)},
  normativeRef: 'Decreto 2650 de 1993 (PUC comerciantes) — uso pedagógico / estructura de referencia',
}} as const;

export const PUC_ROW_TUPLES: readonly PucRowTuple[] = {payload} as const;
"""
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(ts, encoding="utf-8")
    print(f"Wrote {OUT} ({len(tuples)} accounts)")


if __name__ == "__main__":
    export()
