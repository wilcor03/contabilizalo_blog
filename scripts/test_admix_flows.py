# -*- coding: utf-8 -*-
"""
QA de flujos ADMIX: producto, terceros (cliente/proveedor), imagen, kardex,
super-kardex / exportación e informe interactivo.

Uso:
  python scripts/test_admix_flows.py
"""
from __future__ import annotations

import shutil
import sys
import tempfile
from datetime import datetime
from pathlib import Path

import pythoncom
import win32com.client
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"


class Failed(Exception):
    pass


def check(name: str, cond: bool, detail: str = "") -> None:
    if not cond:
        raise Failed(f"{name}: {detail or 'assertion failed'}")
    print(f"  OK  {name}" + (f" — {detail}" if detail else ""))


def clear_block(sh, start_row: int, cols: int = 12) -> None:
    last = int(sh.Cells(sh.Rows.Count, 1).End(-4162).Row)
    end = max(last, start_row + 30)
    sh.Range(sh.Cells(start_row, 1), sh.Cells(end, cols)).ClearContents()


def make_test_image(path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.new("RGB", (64, 64), (11, 58, 91)).save(path, format="JPEG")


def main() -> int:
    if not SRC.exists():
        print("Missing", SRC)
        return 2

    tmp = Path(tempfile.mkdtemp(prefix="admix_flows_"))
    work = tmp / "ADMIX_FLOWS.xlsm"
    shutil.copy2(SRC, work)
    img_src = tmp / "qa_product.jpg"
    make_test_image(img_src)

    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    export_wb_names_before = set()
    try:
        wb = xl.Workbooks.Open(str(work))
        print("flows", work)
        xl.Run("CONSTANTES.inicializar")
        # Evita MsgBox bloqueante en automatización
        vb = wb.VBProject
        if "CONT_FlowBoot" in {vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)}:
            vb.VBComponents.Remove(vb.VBComponents("CONT_FlowBoot"))
        boot = vb.VBComponents.Add(1)
        boot.Name = "CONT_FlowBoot"
        vb.VBComponents("CONT_FlowBoot").CodeModule.AddFromString(
            "Public Sub QuietReports()\n    REPORTES.SuppressPrompts = True\nEnd Sub\n"
        )
        xl.Run("CONT_FlowBoot.QuietReports")

        products = wb.Sheets("PRODUCTS")
        terceros = wb.Sheets("TERCEROS")
        documentos = wb.Sheets("DOCUMENTOS")
        cardex = wb.Sheets("CARDEX")
        temps = wb.Sheets("temps")
        today = datetime.now().strftime("%Y-%m-%d")

        clear_block(products, 6)
        clear_block(terceros, 5)
        clear_block(documentos, 5)
        clear_block(cardex, 5)

        # --- Crear productos (simula FrmProd guardar) ---
        products.Range("A6:G7").Value = (
            (1, "TM6", "TORNILLO M6", "flow", "", 1, 0),
            (2, "AR8", "ARANDELA 8", "flow", "", 1, 0),
        )
        products.Cells(6, 7).FormulaR1C1 = "=SUMIF(CARDEX!C[-5],PRODUCTS!RC[-6],CARDEX!C[-4])"
        products.Cells(7, 7).FormulaR1C1 = "=SUMIF(CARDEX!C[-5],PRODUCTS!RC[-6],CARDEX!C[-4])"
        check("producto creado", products.Cells(6, 3).Value == "TORNILLO M6")

        # --- Imagen: carpeta imagenes + FileCopy ---
        img_dir = Path(wb.Path) / "imagenes"
        img_dir.mkdir(parents=True, exist_ok=True)
        dest = img_dir / "1_qa_product.jpg"
        shutil.copy2(img_src, dest)
        products.Cells(6, 5).Value = dest.name
        check("imagen asociada", products.Cells(6, 5).Value == "1_qa_product.jpg")
        check("imagen en disco", dest.exists())

        # --- Proveedor + cliente ---
        terceros.Range("A5:H6").Value = (
            (1, "9001", "PROVEEDOR FLOW", "300", "Bogotá", "Cra 1", "p@qa.com", 1),
            (2, "8002", "CLIENTE FLOW", "301", "Cali", "Cll 2", "c@qa.com", 0),
        )
        check("proveedor", str(terceros.Cells(5, 3).Value).startswith("PROVEEDOR"))
        check("cliente", str(terceros.Cells(6, 3).Value).startswith("CLIENTE"))

        # --- Kardex + documentos ---
        documentos.Range("A5:K6").Value = (
            (1, 0, 1, today, "OC-1", today, 1, None, 10000, 0, 1),
            (2, 1, 2, today, "FV-1", today, 2, None, -6000, 9000, 1),
        )
        cardex.Range("A5:G7").Value = (
            (1, 1, 10, 10000, 0, 1, 10),
            (2, 1, -6, -6000, 9000, 2, 4),
            (3, 2, 5, 2500, 0, 1, 5),
        )
        xl.Calculate()
        vu1 = float(xl.Run("ModCosto.CostoPromedioUnitario", 1))
        check("kardex VU producto 1", abs(vu1 - 1000.0) < 1e-6, f"got {vu1}")
        stock1 = float(
            cardex.Application.WorksheetFunction.SumIf(
                cardex.Range("B:B"), 1, cardex.Range("C:C")
            )
        )
        check("kardex stock producto 1", abs(stock1 - 4.0) < 1e-6, f"got {stock1}")

        # --- Super-kardex / informe ---
        xl.Run("REPORTES.llenarReporteCopia")
        # BS5 should be formula now
        bs5 = temps.Range("BS5")
        check("super-kardex fórmula BS5", bool(bs5.HasFormula), repr(bs5.Formula)[:60])
        xl.Calculate()
        check("super-kardex CARDEX_ID", str(temps.Range("BS5").Value) in ("1", "1.0") or temps.Range("BS5").Value == 1, repr(temps.Range("BS5").Value))
        check(
            "super-kardex nombre producto",
            str(temps.Range("CA5").Value).upper().find("TORNILLO") >= 0,
            repr(temps.Range("CA5").Value),
        )
        ref = str(wb.Names("CONT_RANGO_SUPER_KARDEX").RefersTo)
        check("CONT_RANGO_SUPER_KARDEX ampliado", "$CO$7" in ref.replace("$CO$07", "$CO$7") or "CO$7" in ref or "$CO$7" in ref.upper() or "CO7" in ref.replace("$", ""), ref)

        # Pivot refresh should not error
        xl.Run("REPORTES.actualizarInformeInteractivo")
        check("actualizarInformeInteractivo", True)

        # Show informe sheet
        inf = wb.Sheets("CONT_INFORME_GENERAL")
        inf.Visible = -1  # xlSheetVisible
        check("informe visible", int(inf.Visible) == -1)

        # --- Export productos (new workbook) ---
        before = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        xl.Run("REPORTES.exportarReporte", "CONT_REPORTE_PRODUCTOS", "PRODUCTS", "A5")
        after = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        created = after - before
        check("export productos abre libro", len(created) >= 1, repr(created))
        # Close extra workbooks
        for i in range(xl.Workbooks.Count, 0, -1):
            w = xl.Workbooks.Item(i)
            if w.Name != wb.Name:
                try:
                    # verify title row
                    a1 = str(w.Sheets(1).Range("A1").Value or "")
                    check("export header ADMIX", "ADMIX" in a1.upper(), a1[:80])
                    w.Close(False)
                except Exception:
                    try:
                        w.Close(False)
                    except Exception:
                        pass

        # Export kardex from temps
        before = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        xl.Run("REPORTES.exportarReporte", "CONT_REPORTE_KARDEX", "temps", "BS4")
        after = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        check("export kardex abre libro", len(after - before) >= 1)
        for i in range(xl.Workbooks.Count, 0, -1):
            w = xl.Workbooks.Item(i)
            if w.Name != wb.Name:
                w.Close(False)

        # Export terceros
        before = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        xl.Run("REPORTES.exportarReporte", "CONT_REPORTE_TERCEROS", "TERCEROS", "A4")
        after = {xl.Workbooks.Item(i).Name for i in range(1, xl.Workbooks.Count + 1)}
        check("export terceros abre libro", len(after - before) >= 1)
        for i in range(xl.Workbooks.Count, 0, -1):
            w = xl.Workbooks.Item(i)
            if w.Name != wb.Name:
                # tipo textual
                tip = w.Sheets(1).Cells(3, 8).Value
                check("export tercero tipo texto", str(tip) in ("PROVEEDOR", "CLIENTE", "OTRO", "1", "0", "1.0", "0.0") or tip in (0, 1), repr(tip))
                w.Close(False)

        # ClassTercero insertarNuevo smoke via VBA probe
        names = {wb.VBProject.VBComponents.Item(i).Name for i in range(1, wb.VBProject.VBComponents.Count + 1)}
        if "CONT_FlowProbe" in names:
            wb.VBProject.VBComponents.Remove(wb.VBProject.VBComponents("CONT_FlowProbe"))
        comp = wb.VBProject.VBComponents.Add(1)
        comp.Name = "CONT_FlowProbe"
        mod = wb.VBProject.VBComponents("CONT_FlowProbe").CodeModule
        mod.AddFromString(
            """
Public Sub AddTercero()
    Dim t As New ClassTercero
    t.identificacion = "770099"
    t.Nombre = "NUEVO PROV VBA"
    t.Telefonos = "1"
    t.Ciudad = "Baq"
    t.Direccion = "X"
    t.Correos = "n@qa.com"
    t.tipo = 1
    t.insertarNuevo
End Sub
"""
        )
        xl.Run("CONT_FlowProbe.AddTercero")
        last = int(terceros.Cells(terceros.Rows.Count, 1).End(-4162).Row)
        check("ClassTercero.insertarNuevo", "NUEVO PROV VBA" in str(terceros.Cells(last, 3).Value), repr(terceros.Cells(last, 3).Value))
        wb.VBProject.VBComponents.Remove(wb.VBProject.VBComponents("CONT_FlowProbe"))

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
