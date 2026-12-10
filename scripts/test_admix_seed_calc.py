# -*- coding: utf-8 -*-
"""
Inyecta datos multi-producto / multi-escenario en ADMIX y valida cálculos.

Cubre:
  - Varios productos con VU independientes
  - Entradas, salidas y devoluciones
  - METODO_COSTO declarado: PROMEDIO / PEPS / UEPS / ESPECIFICO
    (motor operativo FREE = siempre promedio; se valida MetodoCostoActivo + descripción)
  - Stock/costo vía SumIf alineado a ModCosto
  - Producto sin movimientos → VU 0
  - Stock agotado (cant neta 0) → VU 0

Uso:
  python scripts/test_admix_seed_calc.py
"""
from __future__ import annotations

import shutil
import sys
import tempfile
from datetime import datetime
from pathlib import Path

import pythoncom
import win32com.client

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"

MOV_ENTRADA = 0
MOV_SALIDA = 1
MOV_DEV_ENTRADA = 2
MOV_DEV_SALIDA = 3


class Failed(Exception):
    pass


def check(name: str, cond: bool, detail: str = "") -> None:
    if not cond:
        raise Failed(f"{name}: {detail or 'assertion failed'}")
    suffix = f" — {detail}" if detail else ""
    print(f"  OK  {name}{suffix}")


def clear_block(sh, start_row: int, last_col: int = 11) -> None:
    last = int(sh.Cells(sh.Rows.Count, 1).End(-4162).Row)
    end = max(last, start_row + 40)
    sh.Range(sh.Cells(start_row, 1), sh.Cells(end, last_col)).ClearContents()


def set_metodo(wb, value: str) -> None:
    wb.Names("METODO_COSTO").RefersToRange.Value = value


def seed_masters(wb) -> None:
    products = wb.Sheets("PRODUCTS")
    terceros = wb.Sheets("TERCEROS")
    config = wb.Sheets("config")
    documentos = wb.Sheets("DOCUMENTOS")

    clear_block(products, 6)
    # ID, CÓDIGO, NOMBRE, NOTAS, RUTA, VENDIBLE, CANT DISPO
    products.Range("A6:G8").Value = (
        (101, "TM6", "TORNILLO M6", "QA multi", "", True, 0),
        (102, "ARND", "ARANDELA 8MM", "QA multi", "", True, 0),
        (103, "TUER", "TUERCA M6", "QA multi", "", False, 0),
    )

    clear_block(terceros, 5)
    terceros.Range("A5:H6").Value = (
        (1, "900111", "PROVEEDOR QA", "3001", "Bogotá", "Cra 1", "prov@qa.com", "PROVEEDOR"),
        (2, "800222", "CLIENTE QA", "3002", "Medellín", "Cll 2", "cli@qa.com", "CLIENTE"),
    )

    if not config.Cells(6, 1).Value:
        config.Range("A6:D7").Value = (
            (1, "FC", "FAC DE COMPRA", "ENTRADA"),
            (2, "FV", "FAC DE VENTA", "SALIDA"),
        )

    clear_block(documentos, 5)
    today = datetime.now().strftime("%Y-%m-%d")
    # Varios docs (cabeceras); costos agregados son referenciales
    documentos.Range("A5:K10").Value = (
        (1, MOV_ENTRADA, 1, today, "OC-101A", today, 1, None, 10000, 0, 1),
        (2, MOV_ENTRADA, 1, today, "OC-101B", today, 1, None, 14000, 0, 2),
        (3, MOV_SALIDA, 2, today, "FV-101", today, 2, None, -9600, 16000, 3),
        (4, MOV_ENTRADA, 1, today, "OC-102", today, 1, None, 5000, 0, 4),
        (5, MOV_DEV_ENTRADA, 1, today, "DEV-101", today, 1, None, -2000, 0, 5),
        (6, MOV_ENTRADA, 1, today, "OC-103", today, 1, None, 3000, 0, 6),
    )


def seed_cardex_multi(wb) -> dict:
    """
    Producto 101 TORNILLO:
      +10 @1000 (costo 10000), +10 @1400 (14000), -8 @1200 (-9600),
      dev entrada -2 @1000 (-2000)
      net cant = 10+10-8-2 = 10
      net costo = 10000+14000-9600-2000 = 12400
      VU = 12400/10 = 1240

    Producto 102 ARANDELA:
      +20 @250 (5000), -5 → CMV 5*250=1250 si solo una capa;
      con una sola compra VU=250, stock=15, costo neto=5000-1250=3750, VU=250

    Producto 103 TUERCA:
      +10 @300 (3000), -10 @300 (-3000) → stock 0, VU 0
    """
    cardex = wb.Sheets("CARDEX")
    clear_block(cardex, 5)
    cardex.Range("A5:G12").Value = (
        # 101
        (1, 101, 10, 10000, 0, 1, 10),
        (2, 101, 10, 14000, 0, 2, 20),
        (3, 101, -8, -9600, 16000, 3, 12),
        (4, 101, -2, -2000, 0, 5, 10),  # devolución entrada
        # 102
        (5, 102, 20, 5000, 0, 4, 20),
        (6, 102, -5, -1250, 2000, 3, 15),
        # 103 agotado
        (7, 103, 10, 3000, 0, 6, 10),
        (8, 103, -10, -3000, 5000, 3, 0),
    )
    return {
        101: {"vu": 1240.0, "stock": 10.0, "costo": 12400.0},
        102: {"vu": 250.0, "stock": 15.0, "costo": 3750.0},
        103: {"vu": 0.0, "stock": 0.0, "costo": 0.0},
    }


def stock_of(cardex, pid: int) -> float:
    return float(
        cardex.Application.WorksheetFunction.SumIf(
            cardex.Range("B:B"), pid, cardex.Range("C:C")
        )
    )


def costo_of(cardex, pid: int) -> float:
    return float(
        cardex.Application.WorksheetFunction.SumIf(
            cardex.Range("B:B"), pid, cardex.Range("D:D")
        )
    )


def validate_products(xl, wb, expected: dict) -> None:
    xl.Run("CONSTANTES.inicializar")
    cardex = wb.Sheets("CARDEX")
    for pid, exp in expected.items():
        vu = float(xl.Run("ModCosto.CostoPromedioUnitario", pid))
        check(f"P{pid} VU", abs(vu - exp["vu"]) < 1e-6, f"got {vu} expected {exp['vu']}")
        st = stock_of(cardex, pid)
        check(f"P{pid} stock", abs(st - exp["stock"]) < 1e-6, f"got {st}")
        co = costo_of(cardex, pid)
        check(f"P{pid} costo neto", abs(co - exp["costo"]) < 1e-6, f"got {co}")
        if exp["stock"] > 0:
            check(
                f"P{pid} VU==costo/stock",
                abs(co / st - exp["vu"]) < 1e-6,
                f"got {co / st}",
            )


def validate_metodo_configs(xl, wb) -> None:
    """Motor siempre promedio; config solo cambia MetodoCostoActivo / DescripcionMetodo."""
    cases = {
        "PROMEDIO": "promedio ponderado",
        "PEPS": "peps",
        "UEPS": "ueps",
        "ESPECIFICO": "específic",  # matches "específica" / "especifico"
    }
    # Producto 101 VU debe ser idéntico bajo cualquier declaración
    base_vu = float(xl.Run("ModCosto.CostoPromedioUnitario", 101))
    for metodo, needle in cases.items():
        set_metodo(wb, metodo)
        activo = str(xl.Run("ModCosto.MetodoCostoActivo")).upper()
        check(f"MetodoCostoActivo={metodo}", activo == metodo, repr(activo))
        desc = str(xl.Run("ModCosto.DescripcionMetodo")).lower()
        check(f"DescripcionMetodo {metodo}", needle in desc, repr(desc))
        vu = float(xl.Run("ModCosto.CostoPromedioUnitario", 101))
        check(
            f"VU estable bajo {metodo}",
            abs(vu - base_vu) < 1e-6,
            f"got {vu} base {base_vu}",
        )

    # Bajo PROMEDIO, CostoUnitarioSalida == VU (sin MsgBox)
    set_metodo(wb, "PROMEDIO")
    xl.Run("ModCosto.ResetAvisoMetodo")
    out = float(xl.Run("ModCosto.CostoUnitarioSalida", 101))
    check("CostoUnitarioSalida PROMEDIO", abs(out - base_vu) < 1e-6, f"got {out}")

    # Restaurar default plantilla
    set_metodo(wb, "PROMEDIO")


def validate_isolation(xl, wb) -> None:
    """Movimientos de 102 no deben alterar VU de 101."""
    cardex = wb.Sheets("CARDEX")
    vu101_before = float(xl.Run("ModCosto.CostoPromedioUnitario", 101))
    # Extra entrada producto 102
    next_row = int(cardex.Cells(cardex.Rows.Count, 1).End(-4162).Row) + 1
    cardex.Range(f"A{next_row}:G{next_row}").Value = (
        (99, 102, 10, 3000, 0, 4, 25),
    )
    vu101_after = float(xl.Run("ModCosto.CostoPromedioUnitario", 101))
    vu102 = float(xl.Run("ModCosto.CostoPromedioUnitario", 102))
    check("aislamiento 101 tras mov 102", abs(vu101_before - vu101_after) < 1e-6)
    # 102: stock 15+10=25, costo 3750+3000=6750, VU=270
    check("P102 VU tras compra extra", abs(vu102 - 270.0) < 1e-6, f"got {vu102}")


def main() -> int:
    if not SRC.exists():
        print("Missing", SRC)
        return 2

    tmp = Path(tempfile.mkdtemp(prefix="admix_seed_"))
    work = tmp / "ADMIX_SEED_MULTI.xlsm"
    shutil.copy2(SRC, work)
    print("seed+calc multi", work)

    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    try:
        wb = xl.Workbooks.Open(str(work))
        print("--- masters + cardex multi-producto ---")
        seed_masters(wb)
        expected = seed_cardex_multi(wb)
        validate_products(xl, wb, expected)

        print("--- METODO_COSTO configs (motor = promedio) ---")
        validate_metodo_configs(xl, wb)

        print("--- aislamiento entre productos ---")
        validate_isolation(xl, wb)

        out_seed = ROOT / "tmp" / "admix-v1" / "ADMIX_SEEDED_CALC_QA.xlsm"
        if out_seed.exists():
            try:
                out_seed.unlink()
            except PermissionError:
                pass
        set_metodo(wb, "PROMEDIO")
        wb.SaveCopyAs(str(out_seed.resolve()))
        print("  saved", out_seed)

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
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
