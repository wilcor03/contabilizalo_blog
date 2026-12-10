# -*- coding: utf-8 -*-
"""
Tests unitarios ADMIX vía Excel COM (Windows + pywin32).

Uso:
  python scripts/test_admix_unit.py

Abre una copia temporal de ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm,
siembra movimientos en CARDEX (datos desde fila 5; encabezado fila 4)
y valida ModCosto / hojas / versión.
"""
from __future__ import annotations

import shutil
import sys
import tempfile
from pathlib import Path

import pythoncom
import win32com.client

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"
EXPECTED_VERSION = "2.0.0"
HEADER_ROW = 4
DATA_START = 5


class Failed(Exception):
    pass


def check(name: str, cond: bool, detail: str = "") -> None:
    if not cond:
        raise Failed(f"{name}: {detail or 'assertion failed'}")
    print(f"  OK  {name}")


def clear_cardex_data(cardex) -> None:
    """Keep header row 4; clear data rows only."""
    last = int(cardex.Cells(cardex.Rows.Count, 1).End(-4162).Row)  # xlUp
    if last >= DATA_START:
        cardex.Range(f"A{DATA_START}:G{max(last, DATA_START)}").ClearContents()


def write_cardex_row(cardex, row: int, values: tuple) -> None:
    for col, val in enumerate(values, 1):
        cardex.Cells(row, col).Value = val


def main() -> int:
    if not SRC.exists():
        print("Missing", SRC)
        return 2

    tmpdir = Path(tempfile.mkdtemp(prefix="admix_test_"))
    work = tmpdir / "ADMIX_TEST.xlsm"
    shutil.copy2(SRC, work)

    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    try:
        wb = xl.Workbooks.Open(str(work))
        print("test_admix_unit", work)

        names = [wb.Sheets.Item(i).Name for i in range(1, wb.Sheets.Count + 1)]
        for req in (
            "ADMIX",
            "PRODUCTS",
            "CARDEX",
            "DOCUMENTOS",
            "TERCEROS",
            "config",
            "temps",
            "METODOS_COSTO",
        ):
            check(f"hoja {req}", req in names)

        vb = wb.VBProject
        const_mod = vb.VBComponents("CONSTANTES").CodeModule
        const_text = const_mod.Lines(1, const_mod.CountOfLines).replace("\r", "")
        check(
            f"APP_VERSION {EXPECTED_VERSION}",
            f'APP_VERSION As String = "{EXPECTED_VERSION}"' in const_text,
            "CONSTANTES sin versión esperada",
        )
        mod_names = [vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)]
        check("ModCosto existe", "ModCosto" in mod_names)

        cardex = wb.Sheets("CARDEX")
        hdr = [str(cardex.Cells(HEADER_ROW, c).Value or "").upper() for c in range(1, 5)]
        check("CARDEX header ID", "ID" in hdr[0])
        check("CARDEX header PRODUCTO", "PRODUCTO" in hdr[1])
        check("CARDEX header CANTIDAD", "CANT" in hdr[2])
        check("CARDEX header COSTO", "COSTO" in hdr[3])

        try:
            metodo = wb.Names("METODO_COSTO").RefersToRange.Value
        except Exception as e:
            raise Failed(f"METODO_COSTO: {e}")
        check("METODO_COSTO default", str(metodo).upper() == "PROMEDIO", repr(metodo))

        clear_cardex_data(cardex)

        # Producto 9001: entrada 10@1000 + 10@1400 → VU 1200
        write_cardex_row(cardex, DATA_START, (1, 9001, 10, 10000, 0, 1, 10))
        write_cardex_row(cardex, DATA_START + 1, (2, 9001, 10, 14000, 0, 2, 20))

        xl.Run("CONSTANTES.inicializar")
        check("inicializar OK", True)

        vu = xl.Run("ModCosto.CostoPromedioUnitario", 9001)
        check("CostoPromedio tras 2 entradas", abs(float(vu) - 1200.0) < 1e-6, f"got {vu}")

        # Salida 10 → stock 10, VU sigue 1200
        write_cardex_row(cardex, DATA_START + 2, (3, 9001, -10, -12000, 20000, 3, 10))
        vu2 = xl.Run("ModCosto.CostoPromedioUnitario", 9001)
        check("CostoPromedio tras salida", abs(float(vu2) - 1200.0) < 1e-6, f"got {vu2}")
        cant = cardex.Application.WorksheetFunction.SumIf(
            cardex.Range("B:B"), 9001, cardex.Range("C:C")
        )
        check("CantDispo tras salida", abs(float(cant) - 10.0) < 1e-6, f"got {cant}")

        # Devolución parcial
        write_cardex_row(cardex, DATA_START + 3, (4, 9001, -5, -5000, 0, 4, 5))
        vu3 = xl.Run("ModCosto.CostoPromedioUnitario", 9001)
        expected = (10000 + 14000 - 12000 - 5000) / (10 + 10 - 10 - 5)  # 1400
        check(
            "CostoPromedio tras devolución",
            abs(float(vu3) - expected) < 1e-6,
            f"got {vu3} expected {expected}",
        )

        desc = xl.Run("ModCosto.DescripcionMetodo")
        check("DescripcionMetodo contiene promedio", "promedio" in str(desc).lower(), repr(desc))

        out_vu = xl.Run("ModCosto.CostoUnitarioSalida", 9001)
        check("CostoUnitarioSalida", abs(float(out_vu) - float(vu3)) < 1e-6, f"got {out_vu}")

        # Producto inexistente → 0 (no error)
        vu0 = xl.Run("ModCosto.CostoPromedioUnitario", 999999)
        check("CostoPromedio producto vacío", abs(float(vu0)) < 1e-9, f"got {vu0}")

        print("ALL PASSED")
        return 0
    except Failed as e:
        print("FAIL", e)
        return 1
    except Exception as e:
        print("ERROR", type(e).__name__, e)
        return 1
    finally:
        if wb is not None:
            try:
                wb.Close(False)
            except Exception:
                pass
        try:
            xl.Quit()
        except Exception:
            pass
        pythoncom.CoUninitialize()
        shutil.rmtree(tmpdir, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
