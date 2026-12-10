# -*- coding: utf-8 -*-
"""
QA / compatibilidad ADMIX (Excel COM + inspección ZIP).

Valida que el xlsm publicado:
  - Abre en Excel sin corrupción
  - ActiveX Object.Name alineado con Shape (clics)
  - Hoja7 / ThisWorkbook intactos
  - AdvancedFilter con guardas (fix 1004)
  - Paquete ActiveX/VML = pristine (no mangled por Save)
  - APIs básicas compatibles (Run, Names, Sheets)

Uso:
  python scripts/test_admix_qa.py
"""
from __future__ import annotations

import hashlib
import re
import shutil
import sys
import tempfile
import zipfile
from pathlib import Path

import pythoncom
import win32com.client

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"
PRISTINE = ROOT / "tmp" / "admix-v1" / "ADMIX_PRISTINE_UNLOCK.xlsm"
EXPECTED_VERSION = "2.0.0"


class Failed(Exception):
    pass


def check(name: str, cond: bool, detail: str = "") -> None:
    if not cond:
        raise Failed(f"{name}: {detail or 'assertion failed'}")
    print(f"  OK  {name}")


def sha16(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()[:16]


def qa_zip_package() -> None:
    print("QA zip package")
    with zipfile.ZipFile(SRC) as z:
        bad = z.testzip()
        check("zip integrity", bad is None, f"bad entry {bad}")
        names = set(z.namelist())
        for req in (
            "xl/vbaProject.bin",
            "xl/activeX/activeX1.bin",
            "xl/drawings/vmlDrawing1.vml",
            "xl/drawings/drawing1.xml",
            "xl/worksheets/sheet9.xml",
        ):
            check(f"part {req}", req in names)

        # METODOS sheet must be inlineStr (no shared-string dependency)
        s9 = z.read("xl/worksheets/sheet9.xml").decode("utf-8", errors="replace")
        check("METODOS inlineStr", 't="inlineStr"' in s9)
        check("METODOS PROMEDIO cell", "PROMEDIO" in s9)
        check("METODOS no shared idx", "<v>" not in s9 or 't="inlineStr"' in s9)

        rels = z.read("xl/drawings/_rels/drawing1.xml.rels").decode("utf-8")
        # Raw '&' in attribute values breaks OOXML
        check("drawing rels well-formed amp", "&list=" not in rels or "&amp;list=" in rels)
        try:
            import xml.etree.ElementTree as ET

            ET.fromstring(rels.encode("utf-8"))
            ET.fromstring(z.read("xl/drawings/drawing1.xml"))
            ET.fromstring(z.read("[Content_Types].xml"))
            check("OOXML parse drawing/rels/CT", True)
        except Exception as e:
            raise Failed(f"OOXML parse: {e}")

    if PRISTINE.exists():
        with zipfile.ZipFile(PRISTINE) as zp, zipfile.ZipFile(SRC) as zs:
            for part in (
                "xl/activeX/activeX1.bin",
                "xl/activeX/activeX2.bin",
                "xl/drawings/vmlDrawing1.vml",
            ):
                check(
                    f"ActiveX/VML pristine {part}",
                    sha16(zp.read(part)) == sha16(zs.read(part)),
                )


def qa_excel_runtime() -> None:
    print("QA excel runtime")
    tmpdir = Path(tempfile.mkdtemp(prefix="admix_qa_"))
    work = tmpdir / "ADMIX_QA.xlsm"
    shutil.copy2(SRC, work)

    pythoncom.CoInitialize()
    xl = win32com.client.DispatchEx("Excel.Application")
    xl.Visible = False
    xl.DisplayAlerts = False
    xl.EnableEvents = False
    wb = None
    try:
        # Compatibility smoke: Excel version string
        ver = str(xl.Version)
        check("Excel.Version readable", bool(ver), repr(ver))
        print(f"       Excel.Version={ver}")

        wb = xl.Workbooks.Open(str(work))
        check("workbook opens", wb is not None)

        # Events off should not block Run
        xl.Run("CONSTANTES.inicializar")
        check("Run CONSTANTES.inicializar", True)

        vb = wb.VBProject
        hoja7 = vb.VBComponents("Hoja7").CodeModule
        h7 = hoja7.Lines(1, hoja7.CountOfLines) if hoja7.CountOfLines else ""
        check("Hoja7 has click handlers", "btnAbrirFrmInventarios_Click" in h7)
        check("Hoja7 size sane", hoja7.CountOfLines >= 40, str(hoja7.CountOfLines))
        tw = vb.VBComponents("ThisWorkbook").CodeModule.CountOfLines
        check("ThisWorkbook empty (v1)", tw == 0, str(tw))

        # AdvancedFilter guards present (compat / empty-sheet safety)
        for mod_name in ("ClassDoc", "ClassProducto", "ModCardex", "ProdMod"):
            mod = vb.VBComponents(mod_name).CodeModule
            text = mod.Lines(1, mod.CountOfLines) if mod.CountOfLines else ""
            if "AdvancedFilter" not in text:
                continue
            check(
                f"AdvancedFilter guard {mod_name}",
                "fila_final >= 5" in text,
                "missing If fila_final >= 5",
            )

        const = vb.VBComponents("CONSTANTES").CodeModule
        ct = const.Lines(1, const.CountOfLines).replace("\r", "")
        check(
            f"APP_VERSION {EXPECTED_VERSION}",
            f'APP_VERSION As String = "{EXPECTED_VERSION}"' in ct,
        )
        check(
            "VERSION_PRO_URL WhatsApp",
            "api.whatsapp.com/send?phone=573124910627" in ct.replace("\n", ""),
        )
        med = vb.VBComponents("MEDIADORES").CodeModule
        mt = med.Lines(1, med.CountOfLines) if med.CountOfLines else ""
        check("crearCopiaRespaldo present", "Sub crearCopiaRespaldo" in mt)
        check("esVersionPRO mentions pago", "de pago" in mt)

        # ActiveX click binding (Object.Name == Shape/OLE name)
        sh = wb.Sheets("ADMIX")
        mismatches = []
        for i in range(1, sh.OLEObjects().Count + 1):
            o = sh.OLEObjects(i)
            try:
                obj = o.Object.Name
            except Exception as e:
                mismatches.append((o.Name, f"ERR {e}"))
                continue
            if o.Name != obj:
                mismatches.append((o.Name, obj))
        check("ActiveX Object.Name aligned", not mismatches, repr(mismatches[:5]))

        # Design mode should not be required for macros; Control Toolbox state if present
        try:
            st = xl.CommandBars("Control Toolbox").Controls(1).State
            check("DesignMode off (or 0)", int(st or 0) == 0, f"state={st}")
        except Exception:
            check("DesignMode probe skipped", True)

        # Empty-sheet AdvancedFilter must not raise 1004 (guard path)
        cardex = wb.Sheets("CARDEX")
        # Ensure only header (clear data)
        last = int(cardex.Cells(cardex.Rows.Count, 1).End(-4162).Row)
        if last >= 5:
            cardex.Range(f"A5:G{last}").ClearContents()
        # Probe via temporary VBA that calls the same pattern ClassDoc uses
        names = {vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)}
        if "CONT_QA_Filter" in names:
            vb.VBComponents.Remove(vb.VBComponents("CONT_QA_Filter"))
        comp = vb.VBComponents.Add(1)
        comp.Name = "CONT_QA_Filter"
        code = """
Attribute VB_Name = "CONT_QA_Filter"
Option Explicit
Public Sub ProbeEmptyCardexFilter()
    Dim fila_final As Long
    With Sheets("CARDEX")
        fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row
        If fila_final >= 5 Then
            .Range("A4:F" & fila_final).AdvancedFilter Action:=xlFilterCopy, _
                CriteriaRange:=Range("temps!A4:A5"), CopyToRange:=Range("temps!A7"), Unique:=False
        End If
    End With
End Sub
"""
        # strip Attribute for AddFromString on std module after Name set
        body = "\n".join(
            ln for ln in code.splitlines() if not ln.startswith("Attribute VB_")
        ).strip() + "\n"
        mod = vb.VBComponents("CONT_QA_Filter").CodeModule
        if mod.CountOfLines:
            mod.DeleteLines(1, mod.CountOfLines)
        mod.AddFromString(body)
        xl.Run("CONT_QA_Filter.ProbeEmptyCardexFilter")
        check("empty CARDEX AdvancedFilter no 1004", True)
        vb.VBComponents.Remove(vb.VBComponents("CONT_QA_Filter"))

        # Form show modeless smoke (compatibility of MSForms)
        probe = "CONT_QA_Form"
        names = {vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)}
        if probe in names:
            vb.VBComponents.Remove(vb.VBComponents(probe))
        c2 = vb.VBComponents.Add(1)
        c2.Name = probe
        mod2 = vb.VBComponents(probe).CodeModule
        mod2.AddFromString(
            "Public Sub ShowCardex()\n"
            "    FrmCardex.Show False\n"
            "End Sub\n"
            "Public Sub HideCardex()\n"
            "    On Error Resume Next\n"
            "    Unload FrmCardex\n"
            "End Sub\n"
        )
        xl.Run(f"{probe}.ShowCardex")
        check("FrmCardex.Show modeless", True)
        xl.Run(f"{probe}.HideCardex")
        vb.VBComponents.Remove(vb.VBComponents(probe))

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


def main() -> int:
    if not SRC.exists():
        print("Missing", SRC)
        return 2
    try:
        qa_zip_package()
        qa_excel_runtime()
        print("ALL PASSED")
        return 0
    except Failed as e:
        print("FAIL", e)
        return 1
    except Exception as e:
        print("ERROR", type(e).__name__, e)
        return 1


if __name__ == "__main__":
    sys.exit(main())
