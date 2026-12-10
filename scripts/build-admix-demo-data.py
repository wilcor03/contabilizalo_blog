# -*- coding: utf-8 -*-
"""
Copia ADMIX FREE 2.0.0 con datos de prueba, sin romper ActiveX/clics.

1) Abre el FREE publicado, inyecta maestros + kardex vía COM
2) SaveCopyAs (Excel mangla ActiveX — esperado)
3) Empaqueta: hojas/datos del Save + ActiveX/VML/drawings del FREE pristine

Salidas:
  public/downloads/ConTabilizalo_ADMIX_FREE_2.0.0_DATOS_PRUEBA.xlsm
  tmp/admix-v1/ADMIX_FREE_2.0.0_DATOS_PRUEBA.xlsm
"""
from __future__ import annotations

import shutil
import tempfile
import time
import zipfile
from datetime import date, datetime, timedelta
from pathlib import Path

import pythoncom
import win32com.client

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"
OUT_PUBLIC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_FREE_2.0.0_DATOS_PRUEBA.xlsm"
OUT_TMP = ROOT / "tmp" / "admix-v1" / "ADMIX_FREE_2.0.0_DATOS_PRUEBA.xlsm"

MOV_ENTRADA = 0
MOV_SALIDA = 1
MOV_DEV_ENTRADA = 2
MOV_DEV_SALIDA = 3

# Keep UI/ActiveX/slicers from FREE; take data sheets from Excel-saved copy.
# CRITICAL: sheet8 (informe) must stay pristine — Excel SaveCopyAs remaps control
# rIds and swaps Limpiar/Buscar/fechas captions (runtime error 5 + overlaps).
KEEP_FROM_SRC_PREFIXES = (
    "xl/activeX/",
    "xl/drawings/",
    "xl/media/",
)
KEEP_FROM_SRC_EXACT = {
    # ADMIX panel
    "xl/worksheets/sheet1.xml",
    "xl/worksheets/_rels/sheet1.xml.rels",
    # Informe ActiveX bindings (Excel remaps rIds on SaveCopyAs)
    "xl/worksheets/sheet8.xml",
    "xl/worksheets/_rels/sheet8.xml.rels",
}


def clear_block(sh, start_row: int, last_col: int = 12) -> None:
    last = int(sh.Cells(sh.Rows.Count, 1).End(-4162).Row)
    end = max(last, start_row + 40)
    sh.Range(sh.Cells(start_row, 1), sh.Cells(end, last_col)).ClearContents()


def seed(wb) -> None:
    products = wb.Sheets("PRODUCTS")
    terceros = wb.Sheets("TERCEROS")
    documentos = wb.Sheets("DOCUMENTOS")
    cardex = wb.Sheets("CARDEX")
    config = wb.Sheets("config")

    today = date.today()

    def d(days_ago: int = 0) -> datetime:
        # win32com exige datetime (no date) para celdas fecha de Excel
        return datetime.combine(today - timedelta(days=days_ago), datetime.min.time())

    # Fechas reales Excel → columnas AÑO/MES del informe
    d_m2a, d_m2b = d(65), d(55)
    d_m1a, d_m1b = d(40), d(28)
    d0, d1, d2, d3, d4 = d(14), d(10), d(7), d(3), d(0)

    clear_block(products, 6)
    # 101-104 conservan VU/stock verificables; 105-110 amplían el informe
    products.Range("A6:G15").Value = (
        (101, "TM6", "TORNILLO M6", "Demo · VU≈1240 stock 10", "", True, 0),
        (102, "ARND", "ARANDELA 8MM", "Demo · VU 250 stock 15", "", True, 0),
        (103, "TUER", "TUERCA M6", "Demo · stock 0 (agotado)", "", False, 0),
        (104, "CINT", "CINTA AISLANTE", "Demo · VU 800 stock 6", "", True, 0),
        (105, "CUTP", "CABLE UTP CAT6", "Demo · bobina parcial", "", True, 0),
        (106, "INTR", "INTERRUPTOR SENCILLO", "Demo · stock medio", "", True, 0),
        (107, "TOMA", "TOMA CORRIENTE DOBLE", "Demo · alta rotación", "", True, 0),
        (108, "BLED", "BOMBILLO LED 9W", "Demo · pack", "", True, 0),
        (109, "ABRZ", "ABRAZADERA 1/2", "Demo · ferretería", "", True, 0),
        (110, "DISC", "DISCO CORTE 4.5", "Demo · consumo", "", True, 0),
    )
    for row in range(6, 16):
        products.Cells(row, 7).FormulaR1C1 = "=SUMIF(CARDEX!C[-5],PRODUCTS!RC[-6],CARDEX!C[-4])"

    clear_block(terceros, 5)
    terceros.Range("A5:H10").Value = (
        (1, "900111001", "PROVEEDOR DEMO SAS", "3001112233", "Bogotá", "Cra 7 #10-20", "prov@demo.co", 1),
        (2, "800222002", "CLIENTE DEMO LTDA", "3104445566", "Medellín", "Cll 50 #40-10", "cli@demo.co", 0),
        (3, "901333003", "FERRETERÍA CENTRAL", "3207778899", "Cali", "Av 3N #45", "ferre@demo.co", 1),
        (4, "900444004", "DISTRIBUIDORA ANDINA", "3015556677", "Bucaramanga", "Cra 15 #20", "andina@demo.co", 1),
        (5, "800555005", "TALLER EL RAYO", "3158889900", "Bogotá", "Cll 80 #12", "rayo@demo.co", 0),
        (6, "901666006", "SUMINISTROS DEL VALLE", "3182223344", "Cali", "Av Roosevelt", "valle@demo.co", 1),
    )

    if not config.Cells(6, 1).Value:
        config.Range("A6:D9").Value = (
            (1, "FC", "FAC DE COMPRA", "ENTRADA"),
            (2, "FV", "FAC DE VENTA", "SALIDA"),
            (3, "DE", "DEVOL COMPRA", "DEV. ENTRADA"),
            (4, "DS", "DEVOL VENTA", "DEV. SALIDA"),
        )

    clear_block(documentos, 5)
    documentos.Range("D:D").NumberFormat = "dd/mm/yyyy"
    documentos.Range("F:F").NumberFormat = "dd/mm/yyyy"
    # id, tipoMov, tipoDoc, fecha, numero, fecha2, tercero, refDoc, costo, venta, ?
    documentos.Range("A5:K22").Value = (
        (1, MOV_ENTRADA, 1, d_m2a, "OC-0901", d_m2a, 1, None, 10000, 0, 1),
        (2, MOV_ENTRADA, 1, d_m2b, "OC-0902", d_m2b, 3, None, 14000, 0, 2),
        (3, MOV_SALIDA, 2, d_m1a, "FV-1901", d_m1a, 2, None, -9600, 16000, 1),
        (4, MOV_ENTRADA, 1, d_m1a, "OC-0903", d_m1a, 4, None, 5000, 0, 3),
        (5, MOV_DEV_ENTRADA, 3, d_m1b, "DEV-0901", d_m1b, 1, 1, -2000, 0, 1),
        (6, MOV_ENTRADA, 1, d_m1b, "OC-0904", d_m1b, 6, None, 3000, 0, 4),
        (7, MOV_SALIDA, 2, d0, "FV-2001", d0, 2, None, -1250, 2000, 2),
        (8, MOV_ENTRADA, 1, d0, "OC-1001", d0, 1, None, 8000, 0, 5),
        (9, MOV_SALIDA, 2, d1, "FV-2002", d1, 5, None, -3200, 4800, 3),
        (10, MOV_ENTRADA, 1, d1, "OC-1002", d1, 3, None, 18000, 0, 6),
        (11, MOV_ENTRADA, 1, d2, "OC-1003", d2, 4, None, 9600, 0, 7),
        (12, MOV_SALIDA, 2, d2, "FV-2003", d2, 2, None, -4500, 7200, 4),
        (13, MOV_DEV_SALIDA, 4, d3, "DEV-2001", d3, 2, 3, 1200, -1800, 5),
        (14, MOV_ENTRADA, 1, d3, "OC-1004", d3, 6, None, 7200, 0, 8),
        (15, MOV_SALIDA, 2, d4, "FV-2004", d4, 5, None, -2800, 4200, 6),
        (16, MOV_ENTRADA, 1, d4, "OC-1005", d4, 1, None, 5500, 0, 9),
        (17, MOV_DEV_ENTRADA, 3, d4, "DEV-1002", d4, 3, 10, -1500, 0, 10),
        (18, MOV_SALIDA, 2, d4, "FV-2005", d4, 2, None, -3600, 5400, 7),
    )

    clear_block(cardex, 5)
    # 101-104: mismas cuentas que verify (VU/stock fijos)
    # 105-110: movimientos extra para slicers / detalle
    cardex.Range("A5:G28").Value = (
        (1, 101, 10, 10000, 0, 1, 10),
        (2, 101, 10, 14000, 0, 2, 20),
        (3, 101, -8, -9600, 16000, 3, 12),
        (4, 101, -2, -2000, 0, 5, 10),
        (5, 102, 20, 5000, 0, 4, 20),
        (6, 102, -5, -1250, 2000, 7, 15),
        (7, 103, 10, 3000, 0, 6, 10),
        (8, 103, -10, -3000, 5000, 3, 0),
        (9, 104, 10, 8000, 0, 8, 10),
        (10, 104, -4, -3200, 4800, 9, 6),
        (11, 105, 30, 18000, 0, 10, 30),
        (12, 105, -10, -6000, 9000, 12, 20),
        (13, 106, 40, 9600, 0, 11, 40),
        (14, 106, -12, -2880, 4800, 12, 28),
        (15, 107, 25, 7500, 0, 14, 25),
        (16, 107, -8, -2400, 4000, 15, 17),
        (17, 108, 50, 10000, 0, 16, 50),
        (18, 108, -20, -4000, 7000, 18, 30),
        (19, 109, 100, 5000, 0, 11, 100),
        (20, 109, -35, -1750, 2800, 15, 65),
        (21, 110, 20, 7200, 0, 14, 20),
        (22, 110, -6, -2160, 3600, 18, 14),
        (23, 105, -5, -1500, 0, 17, 15),
        (24, 106, 10, 2400, 0, 16, 38),
    )

    try:
        wb.Names("METODO_COSTO").RefersToRange.Value = "PROMEDIO"
    except Exception:
        pass


def hide_informe_overlays(xlsm_path: Path) -> None:
    """Mark Título/Subtítulo hidden in drawing2 without Excel rewrite."""
    import re

    tmp = xlsm_path.with_suffix(".informe-polish.tmp.xlsm")
    if tmp.exists():
        tmp.unlink()
    with zipfile.ZipFile(xlsm_path, "r") as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            if info.filename == "xl/drawings/drawing2.xml":
                text = data.decode("utf-8")

                def hide_named(m: re.Match) -> str:
                    tag = m.group(0)
                    if 'hidden="1"' in tag:
                        return tag
                    return tag[:-1] + ' hidden="1">'

                text = re.sub(
                    r'<xdr:cNvPr\b[^>]*\bname="Título 1"[^>]*>',
                    hide_named,
                    text,
                    count=1,
                )
                text = re.sub(
                    r'<xdr:cNvPr\b[^>]*\bname="Subtítulo 2"[^>]*>',
                    hide_named,
                    text,
                    count=1,
                )
                data = text.encode("utf-8")
            zout.writestr(info, data)
    tmp.replace(xlsm_path)


def merge_preserving_activex(src_clean: Path, mangled: Path, dest: Path) -> None:
    """Sheets/data from mangled; ActiveX/drawings/media from clean FREE."""
    tmp_out = dest.with_suffix(".merge.tmp.xlsm")
    if tmp_out.exists():
        tmp_out.unlink()

    with zipfile.ZipFile(src_clean, "r") as zclean, zipfile.ZipFile(mangled, "r") as zmang, zipfile.ZipFile(
        tmp_out, "w", zipfile.ZIP_DEFLATED
    ) as zout:
        clean_names = set(zclean.namelist())
        mang_names = set(zmang.namelist())
        all_names = sorted(clean_names | mang_names)

        for name in all_names:
            use_clean = name.startswith(KEEP_FROM_SRC_PREFIXES) or name in KEEP_FROM_SRC_EXACT
            # Also keep sheet1 (ADMIX panel) worksheet relationships that point to drawings/activeX
            # from clean when the part itself is a drawing/activeX/media — already covered.
            if use_clean and name in clean_names:
                data = zclean.read(name)
            elif name in mang_names:
                data = zmang.read(name)
            else:
                data = zclean.read(name)
            zout.writestr(name, data)

    tmp_out.replace(dest)


def verify(path: Path) -> None:
    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    try:
        wb = xl.Workbooks.Open(str(path.resolve()))
        xl.Run("CONSTANTES.inicializar")
        checks = {
            101: (1240.0, 10.0),
            102: (250.0, 15.0),
            103: (0.0, 0.0),
            104: (800.0, 6.0),
        }
        cardex = wb.Sheets("CARDEX")
        for pid, (vu_exp, st_exp) in checks.items():
            vu = float(xl.Run("ModCosto.CostoPromedioUnitario", pid))
            st = float(
                xl.WorksheetFunction.SumIf(cardex.Range("B:B"), pid, cardex.Range("C:C"))
            )
            if abs(vu - vu_exp) > 1e-6 or abs(st - st_exp) > 1e-6:
                raise SystemExit(f"verify fail P{pid}: VU={vu} stock={st}")
            print(f"  OK P{pid} VU={vu} stock={st}")

        sh = wb.Sheets("ADMIX")
        bad = []
        for i in range(1, sh.OLEObjects().Count + 1):
            o = sh.OLEObjects(i)
            try:
                if o.Name != o.Object.Name:
                    bad.append((o.Name, o.Object.Name))
            except Exception as e:
                bad.append((o.Name, str(e)))
        if bad:
            raise SystemExit(f"ActiveX mismatch: {bad[:3]}")
        print("  OK ActiveX Object.Name aligned")

        informe = wb.Sheets("CONT_INFORME_GENERAL")
        expect = {
            "btnBuscarFecha": "Buscar",
            "btnLimpiar": "Limpiar",
            "btnLimpiarTodosLosfiltros": "Limpiar Filtros",
        }
        for name, cap in expect.items():
            ole = informe.OLEObjects(name)
            got = str(ole.Object.Caption)
            if got != cap:
                raise SystemExit(f"informe ActiveX swap: {name} caption={got!r} expected={cap!r}")
            print(f"  OK informe {name} caption={got!r} size={float(ole.Width):.0f}x{float(ole.Height):.0f}")

        try:
            xl.Run("REPORTES.limpiarFiltrosInforme")
            print("  OK limpiarFiltrosInforme")
        except Exception as e:
            raise SystemExit(f"limpiarFiltrosInforme failed: {e}")
        try:
            xl.Run("REPORTES.asegurarSlicersAnioMes")
            xl.Run("REPORTES.restaurarLayoutSegmentadores")
            print("  OK restaurarLayoutSegmentadores")
        except Exception as e:
            raise SystemExit(f"restaurarLayoutSegmentadores failed: {e}")

        sources = []
        for i in range(1, wb.SlicerCaches.Count + 1):
            sources.append(str(wb.SlicerCaches.Item(i).SourceName))
        print("  slicers:", sources)
        joined = " | ".join(sources).lower()
        has_anio = ("año" in joined) or ("ano" in joined) or ("year" in joined)
        has_mes = any(
            s for s in sources if s.upper() in ("MES", "MESES", "MONTH", "MONTHS", "AÑO", "AÑOS")
        ) or ("mes" in joined and "movim" not in joined)
        # stricter month check
        has_mes = any(s.upper() in ("MES", "MESES", "MONTH", "MONTHS") or s.lower() in ("meses", "mes") for s in sources)
        if not has_anio:
            raise SystemExit(f"missing Años/AÑO slicer: {sources}")
        if not has_mes:
            raise SystemExit(f"missing Meses/MES slicer: {sources}")
        print("  OK Años/Meses slicers present")
    finally:
        if wb is not None:
            wb.Close(False)
        try:
            xl.Quit()
        except Exception:
            pass
        pythoncom.CoUninitialize()


def main() -> None:
    if not SRC.exists():
        raise SystemExit(f"Missing {SRC}")

    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    OUT_TMP.parent.mkdir(parents=True, exist_ok=True)

    tmpdir = Path(tempfile.mkdtemp(prefix="admix_demo_"))
    work = tmpdir / "work.xlsm"
    mangled = tmpdir / "mangled.xlsm"
    shutil.copy2(SRC, work)

    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    try:
        wb = xl.Workbooks.Open(str(work.resolve()))
        seed(wb)
        try:
            xl.Run("CONSTANTES.inicializar")
            xl.Run("REPORTES.llenarReporteCopia")
            xl.Run("REPORTES.asegurarSlicersAnioMes")
            xl.Run("REPORTES.restaurarLayoutSegmentadores")
            xl.Run("REPORTES.limpiarFiltrosInforme")
            n_sc = int(wb.SlicerCaches.Count)
            print(f"  informe prep OK slicers={n_sc}")
            if n_sc < 7:
                print("  WARN: expected Años+Meses slicers (7 caches)")
        except Exception as e:
            print("  informe prep warn:", e)
        if mangled.exists():
            mangled.unlink()
        wb.SaveCopyAs(str(mangled.resolve()))
        print("seeded + SaveCopyAs", mangled.stat().st_size)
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

    time.sleep(0.5)
    for dest in (OUT_PUBLIC, OUT_TMP):
        if dest.exists():
            try:
                dest.unlink()
            except PermissionError:
                pass
        merge_preserving_activex(SRC, mangled, dest)
        print("merged", dest, dest.stat().st_size)

    for dest in (OUT_PUBLIC, OUT_TMP):
        hide_informe_overlays(dest)
    print("  informe overlays hidden")

    print("verifying...")
    verify(OUT_PUBLIC)
    print(
        "\nListo para pruebas:\n"
        f"  {OUT_PUBLIC}\n"
        f"  {OUT_TMP}\n"
        "Habilita macros → Exportar / Informe / kardex / formularios."
    )
    shutil.rmtree(tmpdir, ignore_errors=True)


if __name__ == "__main__":
    main()
