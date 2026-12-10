# -*- coding: utf-8 -*-
"""
ADMIX inventarios (macros) → ConTabilizalo_ADMIX_INVENTARIOS_V2

Parte de ADMIX_FREE_V1.0.0.xlsm (proyecto VBA desbloqueado vía parche DPB o clave 0330),
aplica parches FREE 2.0.0 (ModCosto, METODOS_COSTO, integridad, teaser PRO WhatsApp) y publica ZIP.
Al final bloquea el proyecto VBA (código no editable; macros usables) con ADMIX_VBA_PASSWORD.

Requisitos: Excel + pywin32 + ms-ovba-crypto en Windows. Preferible Trust access to VBA project model.
Iconos: python scripts/generate-admix-icons.py
"""
from __future__ import annotations

import os
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from pathlib import Path

import pythoncom
import win32com.client

sys.path.insert(0, str(Path(__file__).resolve().parent))
from admix_vba_lock import lock_xlsm_file, vba_password  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
SRC_V1 = ROOT / "tmp" / "admix-v1" / "ADMIX_FREE_V1.0.0.xlsm"
UNLOCKED = ROOT / "tmp" / "admix-v1" / "ADMIX_UNLOCKED.xlsm"
OUT_XLSM = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm"
OUT_ZIP = ROOT / "public" / "downloads" / "ConTabilizalo_ADMIX_INVENTARIOS_V2.zip"
PDF_INSTRUCTIVO = ROOT / "tmp" / "admix-v1" / "DESBLOQUEO E INSTRUCTIVO ADMIX EXCEL.pdf"
PDF_TALLER = ROOT / "tmp" / "admix-v1" / "TALLER_INVENTARIOS.pdf"
ICONS_DIR = ROOT / "scripts" / "admix-assets" / "icons"
GENERATE_ICONS = ROOT / "scripts" / "generate-admix-icons.py"

APP_VERSION = "2.0.0"

# PRO de pago: solicitud por WhatsApp (mismo canal histórico Contabilizalo / LISTA_CONT_PRO)
VERSION_PRO_URL = (
    "https://api.whatsapp.com/send?phone=573124910627"
    "&text=Hola%2C%20quiero%20solicitar%20la%20versi%C3%B3n%20ADMIX%20PRO%20(pago)"
)
CURSO_YT = "https://www.youtube.com/watch?v=Jcfzt_Cw6pw&list=PLRR0O7Ber9Iz-Q3omOCc-WYm80tuLnMY3"
KARDEX_URL = "https://contabilizalo.com/formato-kardex-inventarios-excel-gratis"
LANDING_FREE_URL = "https://contabilizalo.com/admix"

MEDIADORES = r'''Attribute VB_Name = "MEDIADORES"
Option Explicit

Public Function hojaTieneInfo(nombreHoja As String) As Boolean
    ' True si hay datos numéricos en la columna A de la hoja
    On Error GoTo fail
    If Application.WorksheetFunction.Count( _
        ThisWorkbook.Sheets(nombreHoja).Range("A:A")) = 0 Then
        hojaTieneInfo = False
        Exit Function
    End If
    hojaTieneInfo = True
    Exit Function
fail:
    hojaTieneInfo = False
End Function

Public Sub abreFormulario(Frm As UserForm, nombreHoja As String)
    If Not hojaTieneInfo(nombreHoja) Then
        MsgBox "Para continuar, es necesario agregar información relacionada con «" & nombreHoja & "».", _
            vbInformation, "ADMIX"
    End If
    Frm.Show 0
End Sub

' Alias histórico (typo v1) — mantiene compatibilidad si hay botones antiguos
Sub esVersionPOR()
    Call esVersionPRO
End Sub

Sub esVersionPRO()
    Dim confirm As VbMsgBoxResult
    confirm = MsgBox( _
        "ADMIX FREE 2.0.0 es gratuita." & vbCrLf & vbCrLf & _
        "Compras, ventas, CxC, CxP y config avanzada forman parte de ADMIX PRO (de pago)." & vbCrLf & _
        "¿Quieres escribir por WhatsApp para solicitar PRO?", _
        vbInformation + vbYesNo, "ADMIX PRO · Contabilizalo")

    If confirm = vbYes Then
        ThisWorkbook.FollowHyperlink CONSTANTES.VERSION_PRO_URL
    End If
End Sub

Public Sub crearCopiaRespaldo()
    Dim dest As String
    Dim stamp As String
    On Error GoTo fail
    stamp = Format(Now, "yyyymmdd_hhnnss")
    dest = ThisWorkbook.Path & Application.PathSeparator & _
        "ADMIX_FREE_BACKUP_" & stamp & ".xlsm"
    ThisWorkbook.SaveCopyAs dest
    MsgBox "Copia de respaldo creada:" & vbCrLf & dest & vbCrLf & vbCrLf & _
        "Guárdala fuera de esta carpeta si puedes (OneDrive, USB o correo).", _
        vbInformation, "ADMIX FREE · Respaldo"
    Exit Sub
fail:
    MsgBox "No se pudo crear el respaldo: " & Err.Description & vbCrLf & _
        "Guarda una copia manual (Archivo → Guardar como) antes de seguir.", _
        vbExclamation, "ADMIX FREE · Respaldo"
End Sub
'''

CONSTANTES = r'''Attribute VB_Name = "CONSTANTES"
Option Explicit

Public TIPO_MOVIMIENTOS As Variant
Public TerceroTemporal As ClassTercero
Public formularioLlamador As UserForm
Private pDocTemporal As ClassDoc
Private pProdTemporal As ClassProducto
Private pFormularioLlamador As UserForm
Private pLetFiltrodoc As Byte

Public Const APP_NAME As String = "ADMIX FREE"
Public Const APP_VERSION As String = "2.0.0"

'COLORES de validación formularios##################################
Public Const FRM_BG_COLOR_OK = "&H00C0E0FF"
Public Const FRM_BG_COLOR_ERROR = vbCyan

'COLORES DE FONDO FORMULARIO
Const BG_FORM = "&H00808080"

Const BG_TXT = "&H00C0E0FF" 'campos de texto
Const BG_IMAGE = "&H00C0E0FF"
Const BG_BTN = "&H8000000F"
Const BG_LISTAS = "&H00008080"
Const BG_COMBOS = "&H00C0E0FF"
Const BG_FRAMES = vbBlack

'COLORES DE TEXTO FORMULARIO
Const TEXT_LABEL = vbWhite
Const TEXT_CHECKBOX = vbWhite
Const TEXT_LISTAS = vbWhite
Const TEXT_COMBOS = vbBlack
Const TEXT_RADIOS = vbWhite
Const TEXT_FRAMES = vbWhite

'NOMBRES DE HOJAS
Public Const HOJA_KARDEX As String = "CARDEX"
Public Const HOJA_TEMPS As String = "temps"
Public Const HOJA_PRODUCTS As String = "PRODUCTS"
Public Const HOJA_DOCUMENTOS As String = "DOCUMENTOS"
Public Const HOJA_TERCEROS As String = "TERCEROS"
Public Const HOJA_PRINCIPAL As String = "ADMIX"
Public Const HOJA_METODOS As String = "METODOS_COSTO"
Public Const HOJA_CONFIG As String = "config"

'RUTAS
Public img_ruta_base As String

'URLs — PRO de pago vía WhatsApp
Public Const VERSION_PRO_URL = "https://api.whatsapp.com/send?phone=573124910627&text=Hola%2C%20quiero%20solicitar%20la%20versi%C3%B3n%20ADMIX%20PRO%20(pago)"
Public Const LANDING_FREE_URL = "https://contabilizalo.com/admix"

Sub inicializar()
    img_ruta_base = ThisWorkbook.Path & Application.PathSeparator & "imagenes"
    TIPO_MOVIMIENTOS = [{"ENTRADA", 0; "SALIDA",1; "DEVOLUCIÓN EN ENTRADA", 2; "DEVOLUCIÓN EN SALIDA", 3; "TODOS", 4}]
End Sub

Public Function LetDoctemporal(obj As ClassDoc)
    Set pDocTemporal = obj
End Function

Public Function GetDoctemporal() As ClassDoc
    Set GetDoctemporal = pDocTemporal
End Function

Public Function LetProdTemporal(obj As ClassProducto)
    Set pProdTemporal = obj
End Function

Public Function GetProdTemporal() As ClassProducto
    Set GetProdTemporal = pProdTemporal
End Function

Public Function LetFormulario(obj As UserForm)
    Set pFormularioLlamador = obj
End Function

Public Function GetFormulario() As UserForm
    Set GetFormulario = pFormularioLlamador
End Function

Public Function LetFiltrodoc(tipoMov As Byte)
    pLetFiltrodoc = tipoMov
End Function

Public Function GetFiltrodoc() As Byte
    GetFiltrodoc = pLetFiltrodoc
End Function

'configurar colores de los formularios
Public Sub configurarColores(Frm As UserForm)
    Dim ctrl As Control

    If Not TypeOf Frm Is FrmCardex Then
        Frm.BackColor = BG_FORM
    End If

    For Each ctrl In Frm.Controls
        If ctrl.Tag = Empty Then

            If TypeName(ctrl) = "Frame" Then
                ctrl.Font.Name = "Arial"
            Else
                If TypeName(ctrl) <> "Image" Then
                    ctrl.Font.Name = "Arial Narrow"
                End If
            End If

            Select Case TypeName(ctrl)
                Case "TextBox":
                    ctrl.BackColor = BG_TXT
                Case "Image":
                    ctrl.BackColor = BG_IMAGE
                Case "CommandButton":
                    ctrl.BackColor = BG_BTN
                Case "ListBox":
                    ctrl.BackColor = BG_LISTAS
                    ctrl.ForeColor = TEXT_LISTAS
                Case "Label":
                    ctrl.ForeColor = TEXT_LABEL
                    ctrl.BackStyle = 0
                Case "CheckBox":
                    ctrl.ForeColor = TEXT_CHECKBOX
                    ctrl.BackStyle = 0
                Case "ComboBox":
                    ctrl.BackColor = BG_COMBOS
                    ctrl.ForeColor = TEXT_COMBOS
                Case "OptionButton":
                    ctrl.BackStyle = 0
                    ctrl.ForeColor = TEXT_RADIOS
                Case "Frame":
                    ctrl.ForeColor = TEXT_FRAMES
                    ctrl.BackColor = BG_FRAMES
                    ctrl.Font.Bold = True
            End Select

        End If
    Next ctrl
End Sub

Sub asignacionDeRangos()
    Dim nombre_hoja As String
    With ThisWorkbook

        nombre_hoja = "PRODUCTS"
        .Names.Add Name:="CONT_RANGO_PRODUCTOS", RefersToR1C1:= _
        "=" & nombre_hoja & "!R5C1:R" & filaFinal(.Sheets(nombre_hoja)) & "C" & columnaFinal(.Sheets(nombre_hoja))

        nombre_hoja = "DOCUMENTOS"
        .Names.Add Name:="CONT_RANGO_DOCUMENTOS", RefersToR1C1:= _
        "=" & nombre_hoja & "!R4C1:R" & filaFinal(.Sheets(nombre_hoja)) & "C" & columnaFinal(.Sheets(nombre_hoja))

        nombre_hoja = "config"
        .Names.Add Name:="CONT_RANGO_TIPO_DOCS", RefersToR1C1:= _
        "=" & nombre_hoja & "!R5C1:R" & filaFinal(.Sheets(nombre_hoja)) & "C" & columnaFinal(.Sheets(nombre_hoja))

        nombre_hoja = "TERCEROS"
        .Names.Add Name:="CONT_TERCEROS", RefersToR1C1:= _
        "=" & nombre_hoja & "!R4C1:R" & filaFinal(.Sheets(nombre_hoja)) & "C" & columnaFinal(.Sheets(nombre_hoja))

        .Names.Add Name:="CONT_RANGO_SUPER_KARDEX", RefersToR1C1:= _
        "=" & HOJA_TEMPS & "!R4C71:R" & .Sheets(HOJA_TEMPS).Cells(.Sheets(HOJA_TEMPS).Rows.Count, 71).End(xlUp).Row & "C93"
    End With
End Sub

Function filaFinal(hoja As Worksheet) As Long
    filaFinal = hoja.Cells(hoja.Rows.Count, 1).End(xlUp).Row
End Function

Function columnaFinal(hoja As Worksheet) As Long
    Dim fila_inicial As Byte
    fila_inicial = hoja.Cells(1, 1).End(xlDown).Row
    columnaFinal = hoja.Cells(fila_inicial, hoja.Columns.Count).End(xlToLeft).Column
End Function
'''

MOD_COSTO = r'''Attribute VB_Name = "ModCosto"
Option Explicit

' Único motor operativo de ADMIX FREE: promedio ponderado.
' METODO_COSTO en config declara la política educativa (Colombia / NIIF Pymes).

Private yaAvisoMetodo As Boolean

Public Function MetodoCostoActivo() As String
    On Error GoTo fail
    Dim v As String
    v = UCase$(Trim$(CStr(ThisWorkbook.Names("METODO_COSTO").RefersToRange.Value)))
    If v = "" Then v = "PROMEDIO"
    MetodoCostoActivo = v
    Exit Function
fail:
    MetodoCostoActivo = "PROMEDIO"
End Function

Public Function DescripcionMetodo() As String
    Select Case MetodoCostoActivo()
        Case "PEPS"
            DescripcionMetodo = "PEPS (FIFO) — declarado; motor operativo = promedio"
        Case "ESPECIFICO"
            DescripcionMetodo = "Identificación específica — declarado; motor = promedio"
        Case "UEPS"
            DescripcionMetodo = "UEPS (LIFO) — no recomendado bajo NIIF; motor = promedio"
        Case Else
            DescripcionMetodo = "Promedio ponderado (operativo en ADMIX FREE)"
    End Select
End Function

Public Function CostoPromedioUnitario(ByVal producto_id As Long) As Double
    Dim cant_dispo As Double
    Dim costo_total As Double
    On Error GoTo fail
    With Sheets(CONSTANTES.HOJA_KARDEX)
        cant_dispo = Application.WorksheetFunction.SumIf(.Range("B:B"), producto_id, .Range("C:C"))
        If cant_dispo > 0 Then
            costo_total = Application.WorksheetFunction.SumIf(.Range("B:B"), producto_id, .Range("D:D"))
            CostoPromedioUnitario = costo_total / cant_dispo
        Else
            CostoPromedioUnitario = 0
        End If
    End With
    Exit Function
fail:
    CostoPromedioUnitario = 0
End Function

Public Function CostoUnitarioSalida(ByVal producto_id As Long) As Double
    Dim m As String
    m = MetodoCostoActivo()
    If m <> "PROMEDIO" And Not yaAvisoMetodo Then
        yaAvisoMetodo = True
        MsgBox "ADMIX FREE calcula salidas con promedio ponderado." & vbCrLf & _
            "Método declarado: " & m & vbCrLf & _
            "Consulta METODOS_COSTO. Para practicar PEPS usa el formato Kardex de Contabilizalo.", _
            vbInformation, "ADMIX FREE · Método de costo"
    End If
    CostoUnitarioSalida = CostoPromedioUnitario(producto_id)
End Function

Public Function StockDisponible(ByVal producto_id As Long) As Double
    On Error GoTo fail
    With Sheets(CONSTANTES.HOJA_KARDEX)
        StockDisponible = Application.WorksheetFunction.SumIf(.Range("B:B"), producto_id, .Range("C:C"))
    End With
    Exit Function
fail:
    StockDisponible = 0
End Function

Public Function PuedeRegistrarSalida(ByVal producto_id As Long, ByVal cantidad As Double) As Boolean
    PuedeRegistrarSalida = (StockDisponible(producto_id) - cantidad) >= 0
End Function

Public Sub ResetAvisoMetodo()
    yaAvisoMetodo = False
End Sub
'''

# Original ADMIX has empty ThisWorkbook (no Workbook_Open). inicializar runs from forms.
# Do NOT inject Workbook_Open / rewrite ThisWorkbook — document-module edits are fragile.

# Fragment replacements applied via CodeModule Find/Replace-style edits on forms
FRM_BUSCAR_PRODUCTOS_FIXES = [
    (
        'If Not MEDIADORES.hojaTieneInfo(HOJA_KARDEX) Then\r\n    Exit Sub\r\nEnd If',
        'If Not MEDIADORES.hojaTieneInfo(HOJA_PRODUCTS) Then\r\n    MsgBox "Primero crea al menos un producto.", vbInformation, "ADMIX"\r\n    Exit Sub\r\nEnd If',
    ),
    (
        "'actulizamos el cbx del formulario FRMCardex antes de enviar el dato\r\nCall ProdMod.cargarEnCbxProductos(FrmCardex)\r\nApplication.Wait (Now + TimeValue(\"0:00:1\"))\r\n\r\nWith Sheets(\"TERCEROS\")\r\n    FrmCardex.cbxProducto.Value = Me.listItems.Column(2) & \" [\" & Me.listItems.Column(1) & \"]\"\r\nEnd With",
        "'Actualizamos el combo del formulario FrmCardex antes de enviar el dato\r\nCall ProdMod.cargarEnCbxProductos(FrmCardex)\r\nDoEvents\r\nFrmCardex.cbxProducto.Value = Me.listItems.Column(2) & \" [\" & Me.listItems.Column(1) & \"]\"",
    ),
]

FRM_BUSCAR_TERCEROS_FIXES = [
    (
        'Application.Wait (Now + TimeValue("0:00:1"))',
        'DoEvents',
    ),
]


def _rewrite_xlsm(src: Path, dest: Path, mutate) -> None:
    """Extract xlsm, run mutate(tmpdir: Path), rewrite dest."""
    tmpdir = Path(tempfile.mkdtemp(prefix="admix_xlsm_"))
    try:
        with zipfile.ZipFile(src, "r") as zin:
            zin.extractall(tmpdir)
        mutate(tmpdir)
        if dest.exists():
            dest.unlink()
        with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as zout:
            for root, _, files in os.walk(tmpdir):
                for name in files:
                    full = Path(root) / name
                    arc = full.relative_to(tmpdir).as_posix()
                    zout.write(full, arc)
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)


def strip_sheet_drawing_protection(tmpdir: Path) -> None:
    """Remove sheetProtection so dashboard Pictures/TextBoxes can be edited via COM."""
    import re

    ws_dir = tmpdir / "xl" / "worksheets"
    for p in ws_dir.glob("*.xml"):
        text = p.read_text(encoding="utf-8")
        if "sheetProtection" not in text:
            continue
        text2 = re.sub(r"<sheetProtection\b[^/]*/>", "", text)
        text2 = re.sub(r"<sheetProtection\b[^>]*>.*?</sheetProtection>", "", text2, flags=re.S)
        if text2 != text:
            p.write_text(text2, encoding="utf-8")
            print("  stripped protection", p.name)


def ensure_unlocked_copy() -> Path:
    """Always rebuild from pristine v1 (never reuse a previously patched UNLOCKED).

    Older builds Saved() into ADMIX_UNLOCKED.xlsm; reusing that compounded VBA/ActiveX
    damage (dead clicks). Each publish must start from ADMIX_FREE_V1.0.0.xlsm.
    """
    if not SRC_V1.exists():
        raise SystemExit(f"Missing source: {SRC_V1}")

    # Close any stale Excel handle on the target path before rewrite.
    try:
        if UNLOCKED.exists():
            UNLOCKED.unlink()
    except PermissionError:
        print("  warn: could not delete UNLOCKED (file in use); will overwrite via zip rewrite")

    def mutate(tmpdir: Path) -> None:
        vba_path = tmpdir / "xl" / "vbaProject.bin"
        data = bytearray(vba_path.read_bytes())
        for marker in (b"DPB=", b"CMG=", b"GC="):
            idx = data.find(marker)
            if idx >= 0:
                data[idx + 2] = ord("x")
        vba_path.write_bytes(data)
        strip_sheet_drawing_protection(tmpdir)

    _rewrite_xlsm(SRC_V1, UNLOCKED, mutate)
    return UNLOCKED

def get_excel():
    pythoncom.CoInitialize()
    xl = win32com.client.Dispatch("Excel.Application")
    xl.Visible = True
    xl.DisplayAlerts = False
    return xl


def find_or_open(xl, path: Path):
    for i in range(1, xl.Workbooks.Count + 1):
        w = xl.Workbooks.Item(i)
        if path.name.lower() in w.Name.lower() or "UNLOCKED" in w.Name.upper():
            if Path(w.FullName).resolve() == path.resolve() or "UNLOCKED" in w.Name.upper():
                return w
    # Open with dialog dismisser for DPx
    import threading
    import win32gui

    opened = {"wb": None, "err": None}
    stop = threading.Event()

    def dismisser():
        pythoncom.CoInitialize()
        shell = win32com.client.Dispatch("WScript.Shell")
        while not stop.is_set():
            def enum_handler(hwnd, _):
                if win32gui.IsWindowVisible(hwnd) and win32gui.GetClassName(hwnd) == "#32770":
                    title = win32gui.GetWindowText(hwnd)
                    if title:
                        try:
                            win32gui.SetForegroundWindow(hwnd)
                        except Exception:
                            pass
                        shell.SendKeys("{ENTER}")
            try:
                win32gui.EnumWindows(enum_handler, None)
            except Exception:
                pass
            time.sleep(0.2)
        pythoncom.CoUninitialize()

    th = threading.Thread(target=dismisser, daemon=True)
    th.start()
    try:
        opened["wb"] = xl.Workbooks.Open(str(path))
    except Exception as e:
        opened["err"] = e
    time.sleep(1.5)
    stop.set()
    th.join(timeout=2)
    if opened["err"]:
        raise opened["err"]
    return opened["wb"]


def set_module_code(vb, name: str, code: str) -> None:
    """Replace module body. For document modules (ThisWorkbook/Hoja*), preserve Attribute VB_*."""
    body_lines = []
    for line in code.replace("\r\n", "\n").split("\n"):
        if line.startswith("Attribute VB_"):
            continue
        body_lines.append(line)
    body = "\n".join(body_lines).strip() + "\n"

    comp = vb.VBComponents(name)
    mod = comp.CodeModule
    # vbext_ct_Document = 100 (ThisWorkbook / Hoja*).
    # Attributes live in the component metadata (often not in CountOfDeclarationLines).
    # NEVER rewrite Hoja7 here — ActiveX Click procs must stay the original sheet code-behind.
    if int(comp.Type) == 100:
        # Hoja7 = panel ActiveX (never rewrite). Hoja8 = informe (safe to replace handlers).
        if name.startswith("Hoja") and name not in ("ThisWorkbook", "Hoja8"):
            raise RuntimeError(
                f"Refusing to rewrite document module {name}; "
                "ActiveX button events bind to the original sheet code-behind."
            )
        n = mod.CountOfLines
        if n > 0:
            mod.DeleteLines(1, n)
        mod.AddFromString(body)
        return

    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(body)


def replace_in_module(vb, name: str, old: str, new: str) -> bool:
    """Replace first occurrence of old with new in module code. Returns True if replaced."""
    mod = vb.VBComponents(name).CodeModule
    text = mod.Lines(1, mod.CountOfLines) if mod.CountOfLines else ""
    # Normalize newlines for search
    norm = text.replace("\r\n", "\n")
    old_n = old.replace("\r\n", "\n")
    new_n = new.replace("\r\n", "\n")
    if old_n not in norm:
        # try flexible whitespace
        compact_old = " ".join(old_n.split())
        compact_norm = " ".join(norm.split())
        if compact_old not in compact_norm:
            print(f"  WARN: pattern not found in {name}")
            return False
        print(f"  WARN: exact pattern missing in {name}; trying line-based fallback")
        return False
    norm2 = norm.replace(old_n, new_n, 1)
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(norm2)
    return True


def patch_frm_buscar_productos(vb) -> None:
    mod = vb.VBComponents("FrmBuscarProductos").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")

    text2 = text.replace(
        "If Not MEDIADORES.hojaTieneInfo(HOJA_KARDEX) Then\n    Exit Sub\nEnd If",
        'If Not MEDIADORES.hojaTieneInfo(HOJA_PRODUCTS) Then\n'
        '    MsgBox "Primero crea al menos un producto.", vbInformation, "ADMIX"\n'
        "    Exit Sub\nEnd If",
    )
    # Remove 1s Wait + wrong With TERCEROS
    text2 = text2.replace(
        "Application.Wait (Now + TimeValue(\"0:00:1\"))",
        "DoEvents",
    )
    text2 = text2.replace(
        'With Sheets("TERCEROS")\n'
        '    FrmCardex.cbxProducto.Value = Me.listItems.Column(2) & " [" & Me.listItems.Column(1) & "]"\n'
        "End With",
        'FrmCardex.cbxProducto.Value = Me.listItems.Column(2) & " [" & Me.listItems.Column(1) & "]"',
    )
    text2 = text2.replace(
        "'actulizamos el cbx del formulario FRMCardex antes de enviar el dato",
        "'Actualizamos el combo del formulario FrmCardex antes de enviar el dato",
    )
    if text2 == text:
        print("  WARN: FrmBuscarProductos unchanged")
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)


def patch_frm_buscar_terceros(vb) -> None:
    mod = vb.VBComponents("FrmBuscarTerceros").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    text2 = text.replace(
        'Application.Wait (Now + TimeValue("0:00:1"))',
        "DoEvents",
    )
    text2 = text2.replace("actulizamos", "Actualizamos")
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)


def patch_varios(vb) -> None:
    mod = vb.VBComponents("Varios").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    text2 = text.replace("no sorportado", "no soportado")
    text2 = text2.replace("imágen", "imagen")
    if "Sub crearCopiaRespaldo(" not in text2 and "Function crearCopiaRespaldo(" not in text2:
        text2 = text2.rstrip() + "\n\n" + (
            "Public Sub crearCopiaRespaldo()\n"
            "    Call MEDIADORES.crearCopiaRespaldo\n"
            "End Sub\n"
        )
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)
    print("  Varios + crearCopiaRespaldo alias")


def patch_mod_documentos(vb) -> None:
    mod = vb.VBComponents("ModDocumentos").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    # Remove Debug.Print noise and prebas test
    text2 = text.replace("Debug.Print items.Count\n\n", "")
    if "Sub prebas()" in text2:
        idx = text2.index("Sub prebas()")
        text2 = text2[:idx].rstrip() + "\n"
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)


REPORTES = r'''Attribute VB_Name = "REPORTES"
Option Explicit

' True en pruebas automatizadas (oculta MsgBox de export / errores).
Public SuppressPrompts As Boolean

' Plantilla de fórmulas del super-kardex (temps!BS:CO). Fila 4 = encabezados; fila 5 = fórmulas.

Private Sub asegurarPlantillaSuperKardex()
    Dim t As Worksheet
    Set t = ThisWorkbook.Sheets(HOJA_TEMPS)

    t.Range("BS4:CQ4").Value = Array( _
        "CARDEX_ID", "PRODUCTO_ID", "CANTIDAD", "COSTO", "VALOR VENTA", "DOCUMENTO_ID", _
        "SALDOS", "FECHA REGISTRADO", "NOMBRE PRODUCTO", "PREFIJO DOCUMENTO", "DOCUMENTO", _
        "DOCUMENTO #", "FECHA DOCUMENTO", "REFERENCIA", "FECHA SOPORTE", "TIPO MOVIMIENTO", _
        "TERCERO ID", "NOMBRE TERCERO", "DOC CRUCE PREFIJO", "DOCUMENTO CRUCE", "DOC CRUCE #", _
        "CÓDIGO PRODUCTO", "TIPO TERCERO", "AÑO", "MES")

    ' Fórmulas relativas a CARDEX fila 5 (+ VLOOKUPs). FillDown las ajusta por fila.
    t.Range("BS5").Formula = "=IF(CARDEX!A5="""","""",CARDEX!A5)"
    t.Range("BT5").Formula = "=IF(BS5="""","""",CARDEX!B5)"
    t.Range("BU5").Formula = "=IF(BS5="""","""",CARDEX!C5)"
    t.Range("BV5").Formula = "=IF(BS5="""","""",CARDEX!D5)"
    t.Range("BW5").Formula = "=IF(BS5="""","""",CARDEX!E5)"
    t.Range("BX5").Formula = "=IF(BS5="""","""",CARDEX!F5)"
    t.Range("BY5").Formula = "=IF(BS5="""","""",CARDEX!G5)"
    t.Range("BZ5").Formula = "=IF(BS5="""","""",IF(CARDEX!H5="""","""",CARDEX!H5))"
    t.Range("CA5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(BT5,PRODUCTS!A:C,3,FALSE),""""))"
    t.Range("CB5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:C,3,FALSE),""""),config!A:B,2,FALSE),""""))"
    t.Range("CC5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:C,3,FALSE),""""),config!A:C,3,FALSE),""""))"
    t.Range("CD5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:K,11,FALSE),""""))"
    ' Forzar fecha real (no texto ni serial «número suelto») para poder Group → Años/Meses
    t.Range("CE5").Formula = "=IF(BS5="""","""",IFERROR(DATEVALUE(TEXT(VLOOKUP(BX5,DOCUMENTOS!A:D,4,FALSE),""yyyy-mm-dd"")),IFERROR(N(VLOOKUP(BX5,DOCUMENTOS!A:D,4,FALSE)),"""")))"
    t.Range("CF5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:E,5,FALSE),""""))"
    t.Range("CG5").Formula = "=IF(BS5="""","""",IFERROR(DATEVALUE(TEXT(VLOOKUP(BX5,DOCUMENTOS!A:F,6,FALSE),""yyyy-mm-dd"")),IFERROR(N(VLOOKUP(BX5,DOCUMENTOS!A:F,6,FALSE)),"""")))"
    t.Range("CH5").Formula = "=IF(BS5="""","""",IFERROR(CHOOSE(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:B,2,FALSE),0)+1,""ENTRADA"",""SALIDA"",""DEV. ENTRADA"",""DEV. SALIDA""),""""))"
    t.Range("CI5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:G,7,FALSE),""""))"
    t.Range("CJ5").Formula = "=IF(OR(BS5="""",CI5=""""),"""",IFERROR(VLOOKUP(CI5,TERCEROS!A:C,3,FALSE),""""))"
    t.Range("CK5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(IFERROR(VLOOKUP(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:H,8,FALSE),""""),DOCUMENTOS!A:C,3,FALSE),""""),config!A:B,2,FALSE),""""))"
    t.Range("CL5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(IFERROR(VLOOKUP(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:H,8,FALSE),""""),DOCUMENTOS!A:C,3,FALSE),""""),config!A:C,3,FALSE),""""))"
    t.Range("CM5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(IFERROR(VLOOKUP(BX5,DOCUMENTOS!A:H,8,FALSE),""""),DOCUMENTOS!A:K,11,FALSE),""""))"
    t.Range("CN5").Formula = "=IF(BS5="""","""",IFERROR(VLOOKUP(BT5,PRODUCTS!A:B,2,FALSE),""""))"
    ' TIPO TERCERO legible (0/1/2 o texto ya guardado)
    t.Range("CO5").Formula = "=IF(OR(BS5="""",CI5=""""),"""",IFERROR(IF(ISNUMBER(VLOOKUP(CI5,TERCEROS!A:H,8,FALSE)),CHOOSE(VLOOKUP(CI5,TERCEROS!A:H,8,FALSE)+1,""CLIENTE"",""PROVEEDOR"",""OTRO""),VLOOKUP(CI5,TERCEROS!A:H,8,FALSE)),""""))"
    ' Columnas dedicadas para slicers (evita depender de Pivot Group de fechas)
    t.Range("CP5").Formula = "=IF(OR(BS5="""",CE5=""""),"""",YEAR(CE5))"
    t.Range("CQ5").Formula = "=IF(OR(BS5="""",CE5=""""),"""",TEXT(CE5,""mmmm""))"
End Sub

Private Sub asegurarKpisInforme()
    ' KPIs del panel (shapes → temps!DT/DU) calculados sobre super-kardex, no sobre columnas frágiles del pivot.
    Dim t As Worksheet
    Set t = ThisWorkbook.Sheets(HOJA_TEMPS)

    t.Range("DS4").Value = "MOVIMIENTO"
    t.Range("DT4").Value = "CANTIDAD"
    t.Range("DU4").Value = "COSTO"
    t.Range("DV4").Value = "VENTAS"

    t.Range("DS5").Value = "ENTRADA"
    t.Range("DS6").Value = "SALIDA"
    t.Range("DS7").Value = "DEV. ENTRADA"
    t.Range("DS8").Value = "DEV. SALIDA"

    ' Cantidades / costo / ventas por tipo (criterio = etiqueta DS)
    t.Range("DT5").Formula = "=ABS(SUMIF($CH:$CH,DS5,$BU:$BU))"
    t.Range("DU5").Formula = "=ABS(SUMIF($CH:$CH,DS5,$BV:$BV))"
    t.Range("DV5").Formula = "=ABS(SUMIF($CH:$CH,DS5,$BW:$BW))"
    t.Range("DT6").Formula = "=ABS(SUMIF($CH:$CH,DS6,$BU:$BU))"
    t.Range("DU6").Formula = "=ABS(SUMIF($CH:$CH,DS6,$BV:$BV))"
    t.Range("DV6").Formula = "=ABS(SUMIF($CH:$CH,DS6,$BW:$BW))"
    t.Range("DT7").Formula = "=ABS(SUMIF($CH:$CH,DS7,$BU:$BU))"
    t.Range("DU7").Formula = "=ABS(SUMIF($CH:$CH,DS7,$BV:$BV))"
    t.Range("DV7").Formula = "=ABS(SUMIF($CH:$CH,DS7,$BW:$BW))"
    t.Range("DT8").Formula = "=ABS(SUMIF($CH:$CH,DS8,$BU:$BU))"
    t.Range("DU8").Formula = "=ABS(SUMIF($CH:$CH,DS8,$BV:$BV))"
    t.Range("DV8").Formula = "=ABS(SUMIF($CH:$CH,DS8,$BW:$BW))"

    t.Range("DS11").Value = "ENTRADAS REALES"
    t.Range("DT11").Formula = "=DT5-DT7"
    t.Range("DU11").Formula = "=DU5-DU7"
    t.Range("DS12").Value = "SALIDAS REALES (COSTO)"
    t.Range("DT12").Formula = "=DT6-DT8"
    t.Range("DU12").Formula = "=DU6-DU8"
    t.Range("DS13").Value = "VENTAS REALES"
    t.Range("DT13").Formula = "=DT6-DT8"
    t.Range("DU13").Formula = "=DV6-DV8"
    t.Range("DS15").Value = "SALDOS"
    t.Range("DT15").Formula = "=DT11-DT12"
    t.Range("DU15").Formula = "=DU11-DU12"
    t.Range("DS16").Value = "UTILIDAD EN VENTAS"
    t.Range("DT16").Formula = "=DU13-DU12"
    t.Range("DU16").Formula = "=DU13-DU12"
End Sub

Public Sub llenarReporteCopia()
    Dim t As Worksheet
    Dim filaKardex As Long
    Dim filaFin As Long
    Dim calcPrev As XlCalculation

    On Error GoTo fail
    Application.ScreenUpdating = False
    calcPrev = Application.Calculation
    Application.Calculation = xlCalculationManual

    Set t = ThisWorkbook.Sheets(HOJA_TEMPS)
    Call asegurarPlantillaSuperKardex
    Call asegurarKpisInforme

    ' Limpia filas de datos previas (deja encabezado + plantilla fila 5)
    filaFin = t.Cells(t.Rows.Count, 71).End(xlUp).Row
    If filaFin > 5 Then
        t.Range("BS6:CQ" & filaFin).ClearContents
    End If

    filaKardex = CONSTANTES.filaFinal(ThisWorkbook.Sheets(HOJA_KARDEX))
    If filaKardex < 5 Then
        ' Solo encabezados: rango mínimo para el pivot
        ThisWorkbook.Names.Add Name:="CONT_RANGO_SUPER_KARDEX", _
            RefersTo:="='" & HOJA_TEMPS & "'!$BS$4:$CQ$5"
        GoTo done
    End If

    ' Extiende fórmulas desde fila 5 hasta la última fila de CARDEX
    If filaKardex > 5 Then
        t.Range("BS5:CQ5").AutoFill Destination:=t.Range("BS5:CQ" & filaKardex), Type:=xlFillDefault
    End If
    filaFin = filaKardex

    ' Formato fecha en columnas del super-kardex
    t.Range("CE5:CE" & filaFin).NumberFormat = "dd/mm/yyyy"
    t.Range("CG5:CG" & filaFin).NumberFormat = "dd/mm/yyyy"
    If filaFin >= 5 Then
        t.Range("BZ5:BZ" & filaFin).NumberFormat = "dd/mm/yyyy"
    End If

    ThisWorkbook.Names.Add Name:="CONT_RANGO_SUPER_KARDEX", _
        RefersTo:="='" & HOJA_TEMPS & "'!$BS$4:$CQ$" & filaFin

    Call actualizarInformeInteractivo

done:
    Application.Calculation = calcPrev
    Application.ScreenUpdating = True
    Exit Sub
fail:
    Application.Calculation = xlCalculationAutomatic
    Application.ScreenUpdating = True
    If Not SuppressPrompts Then
        MsgBox "No se pudo armar el super-kardex: " & Err.Description, vbExclamation, "ADMIX · Reportes"
    End If
End Sub

Public Sub limpiarFiltrosInforme()
    ' Solo ClearManualFilter en slicers. NUNCA PivotTable.ClearAllFilters
    ' ni ClearAllFilters en campos ligados a segmentadores (error 5).
    Dim sc As SlicerCache
    Dim sh As Worksheet
    Dim pt As PivotTable
    Dim pf As PivotField

    On Error Resume Next
    For Each sc In ThisWorkbook.SlicerCaches
        sc.ClearManualFilter
    Next sc

    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then GoTo done
    Set pt = sh.PivotTables("cont_td_listado_kardex")
    If pt Is Nothing Then GoTo done

    Set pf = pt.PivotFields("FECHA DOCUMENTO")
    If Not pf Is Nothing Then
        Do While pf.PivotFilters.Count > 0
            pf.PivotFilters(1).Delete
        Loop
    End If
done:
    On Error GoTo 0
End Sub

Public Function pivotFieldExists(ByVal pt As PivotTable, ByVal fieldName As String) As Boolean
    Dim pf As PivotField
    On Error Resume Next
    Set pf = pt.PivotFields(fieldName)
    pivotFieldExists = Not pf Is Nothing
    On Error GoTo 0
End Function

Public Function slicerCacheExists(ByVal sourceName As String) As Boolean
    Dim sc As SlicerCache
    On Error Resume Next
    For Each sc In ThisWorkbook.SlicerCaches
        If StrComp(sc.SourceName, sourceName, vbTextCompare) = 0 Then
            slicerCacheExists = True
            Exit Function
        End If
        If InStr(1, sc.SourceName, sourceName, vbTextCompare) > 0 Then
            slicerCacheExists = True
            Exit Function
        End If
    Next sc
    slicerCacheExists = False
    On Error GoTo 0
End Function

Public Sub asegurarSlicersAnioMes()
    ' Usa columnas AÑO/MES del super-kardex (fiable). Si ya hay slicers Años/Meses
    ' (Group clásico del FREE) no toca SourceData. Evita paneles verdes vacíos.
    Dim sh As Worksheet
    Dim pt As PivotTable
    Dim pc As PivotCache
    Dim sc As SlicerCache
    Dim sl As Slicer
    Dim anioName As String
    Dim mesName As String
    Dim src As String
    Dim needCols As Boolean

    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub
    Set pt = sh.PivotTables("cont_td_listado_kardex")
    If pt Is Nothing Then Exit Sub

    ' ¿Ya están los slicers de fecha?
    If (slicerCacheExists("Años") Or slicerCacheExists("Years") Or slicerCacheExists("AÑO")) _
            And (slicerCacheExists("Meses") Or slicerCacheExists("Months") Or slicerCacheExists("MES")) Then
        On Error GoTo 0
        Exit Sub
    End If

    Set pc = pt.PivotCache
    src = CStr(pc.SourceData & "")
    needCols = (InStr(1, src, "$CQ$", vbTextCompare) = 0 And InStr(1, src, "CQ", vbTextCompare) = 0)
    If needCols Then
        ' Ampliar fuente para incluir columnas AÑO/MES (sin romper si ya apunta al nombre)
        Err.Clear
        pc.SourceData = "CONT_RANGO_SUPER_KARDEX"
    End If
    Err.Clear
    pc.Refresh

    anioName = vbNullString
    mesName = vbNullString
    If pivotFieldExists(pt, "Años") Then anioName = "Años"
    If Len(anioName) = 0 And pivotFieldExists(pt, "Years") Then anioName = "Years"
    If Len(anioName) = 0 And pivotFieldExists(pt, "AÑO") Then anioName = "AÑO"
    If Len(anioName) = 0 And pivotFieldExists(pt, "ANO") Then anioName = "ANO"

    If pivotFieldExists(pt, "Meses") Then mesName = "Meses"
    If Len(mesName) = 0 And pivotFieldExists(pt, "Months") Then mesName = "Months"
    If Len(mesName) = 0 And pivotFieldExists(pt, "MES") Then mesName = "MES"

    If Len(anioName) > 0 Then
        If Not slicerCacheExists(anioName) Then
            Err.Clear
            Set sc = ThisWorkbook.SlicerCaches.Add2(pt, anioName)
            If sc Is Nothing Then Set sc = ThisWorkbook.SlicerCaches.Add(pt, anioName)
            If Not sc Is Nothing Then
                Set sl = sc.Slicers.Add(sh, , "Años", "Años")
            End If
        End If
    End If

    If Len(mesName) > 0 Then
        If Not slicerCacheExists(mesName) Then
            Err.Clear
            Set sc = ThisWorkbook.SlicerCaches.Add2(pt, mesName)
            If sc Is Nothing Then Set sc = ThisWorkbook.SlicerCaches.Add(pt, mesName)
            If Not sc Is Nothing Then
                Set sl = sc.Slicers.Add(sh, , "Meses", "Meses")
            End If
        End If
    End If
    On Error GoTo 0
End Sub

Public Sub limpiarItemsSlicerRotos()
    ' Quita del filtro ítems basura (#REF!, vacíos) que ensucian el slicer.
    Dim sc As SlicerCache
    Dim si As SlicerItem
    Dim nm As String
    On Error Resume Next
    For Each sc In ThisWorkbook.SlicerCaches
        For Each si In sc.SlicerItems
            nm = CStr(si.Name & "")
            If InStr(1, nm, "REF", vbTextCompare) > 0 Or Len(Trim$(nm)) = 0 Then
                si.Selected = False
            End If
        Next si
    Next sc
    On Error GoTo 0
End Sub

Public Sub restaurarLayoutSegmentadores()
    ' Grilla fija 5 columnas — sin solapes (C4 UTILIDAD/VENTAS | C5 KPIs).
    ' C1=12/176  C2=196/176  C3=380/168  C4=556/168  C5=736/212  canvas=960x555
    Dim sh As Worksheet
    Dim sc As SlicerCache
    Dim sl As Slicer
    Dim ole As OLEObject
    Dim key As String

    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub

    Call desprotegerInformeUI
    Call asegurarSlicersAnioMes
    Call limpiarItemsSlicerRotos

    sh.Shapes("Título 1").Visible = False
    sh.Shapes("Subtítulo 2").Visible = False

    ' —— Paneles verdes (contenedores) ——
    moveShape sh.Shapes("Rounded Rectangle 8284"), 0, 0, 960, 555, 0
    moveShape sh.Shapes("Rounded Rectangle 8287"), 12, 10, 176, 52, 0          ' logo
    moveShape sh.Shapes("Rounded Rectangle 8288"), 196, 10, 528, 52, 0         ' título → R=724
    moveShape sh.Shapes("Rounded Rectangle 8289"), 12, 70, 176, 128, 0         ' Años
    moveShape sh.Shapes("Rounded Rectangle 8290"), 12, 206, 176, 128, 0        ' Meses
    moveShape sh.Shapes("Rounded Rectangle 8291"), 12, 342, 176, 158, 0        ' Tipo mov
    moveShape sh.Shapes("Rounded Rectangle 8292"), 196, 70, 176, 128, 0        ' Fecha
    moveShape sh.Shapes("Rounded Rectangle 8293"), 196, 206, 176, 148, 0       ' Documento
    moveShape sh.Shapes("Rounded Rectangle 8400"), 196, 362, 176, 138, 0       ' Tipo tercero
    moveShape sh.Shapes("Rounded Rectangle 8294"), 380, 70, 168, 430, 0        ' Producto
    moveShape sh.Shapes("Rounded Rectangle 8295"), 556, 70, 168, 292, 0        ' Tercero
    moveShape sh.Shapes("Rounded Rectangle 8359"), 12, 508, 220, 40, 0         ' Detalles kardex

    ' —— Slicers (inset 8px dentro de cada panel) ——
    For Each sc In ThisWorkbook.SlicerCaches
        For Each sl In sc.Slicers
            key = UCase$(Trim$(sl.Name & " " & sc.SourceName))
            If InStr(1, key, "AÑO", vbTextCompare) > 0 Or InStr(1, key, "ANO", vbTextCompare) > 0 Or InStr(1, key, "YEAR", vbTextCompare) > 0 Then
                sl.Left = 20: sl.Top = 106: sl.Width = 160: sl.Height = 84
                sl.NumberOfColumns = 2
            ElseIf (InStr(1, key, "MES", vbTextCompare) > 0 Or InStr(1, key, "MONTH", vbTextCompare) > 0) _
                    And InStr(1, key, "TIPO", vbTextCompare) = 0 Then
                sl.Left = 20: sl.Top = 216: sl.Width = 160: sl.Height = 110
                sl.NumberOfColumns = 3
            ElseIf InStr(1, key, "TIPO MOV", vbTextCompare) > 0 Then
                sl.Left = 20: sl.Top = 352: sl.Width = 160: sl.Height = 140
                sl.NumberOfColumns = 1
            ElseIf InStr(1, key, "DOCUMENTO", vbTextCompare) > 0 And InStr(1, key, "TIPO", vbTextCompare) = 0 Then
                sl.Left = 204: sl.Top = 216: sl.Width = 160: sl.Height = 130
                sl.NumberOfColumns = 1
            ElseIf InStr(1, key, "TIPO TERCERO", vbTextCompare) > 0 Then
                sl.Left = 204: sl.Top = 372: sl.Width = 160: sl.Height = 120
                sl.NumberOfColumns = 1
            ElseIf InStr(1, key, "PRODUCTO", vbTextCompare) > 0 Then
                sl.Left = 388: sl.Top = 80: sl.Width = 152: sl.Height = 410
                sl.NumberOfColumns = 1
            ElseIf InStr(1, key, "TERCERO", vbTextCompare) > 0 Then
                sl.Left = 564: sl.Top = 80: sl.Width = 152: sl.Height = 274
                sl.NumberOfColumns = 1
            End If
        Next sl
    Next sc

    ' —— ActiveX (panel fecha C2) ——
    Set ole = sh.OLEObjects("btnLimpiarTodosLosfiltros")
    If Not ole Is Nothing Then
        ole.Left = 20: ole.Top = 74: ole.Width = 160: ole.Height = 26
        ole.Object.Caption = "Limpiar Filtros"
    End If
    Set ole = sh.OLEObjects("txtFechaInicial")
    If Not ole Is Nothing Then
        ole.Left = 204: ole.Top = 100: ole.Width = 72: ole.Height = 22
    End If
    Set ole = sh.OLEObjects("txtFechaFinal")
    If Not ole Is Nothing Then
        ole.Left = 284: ole.Top = 100: ole.Width = 72: ole.Height = 22
    End If
    Set ole = sh.OLEObjects("btnBuscarFecha")
    If Not ole Is Nothing Then
        ole.Left = 204: ole.Top = 132: ole.Width = 72: ole.Height = 28
        ole.Object.Caption = "Buscar"
    End If
    Set ole = sh.OLEObjects("btnLimpiar")
    If Not ole Is Nothing Then
        ole.Left = 284: ole.Top = 132: ole.Width = 72: ole.Height = 28
        ole.Object.Caption = "Limpiar"
    End If

    Call restaurarLayoutKpis
    Call protegerInformeUI
    On Error GoTo 0
End Sub

Private Function shapeText(ByVal s As Shape) As String
    On Error Resume Next
    shapeText = Trim$(Replace(Replace(s.TextFrame2.TextRange.Text, Chr$(13), " "), Chr$(10), " "))
    On Error GoTo 0
End Function

Private Sub moveShape(ByVal s As Shape, ByVal L As Double, ByVal T As Double, _
        ByVal W As Double, ByVal H As Double, Optional ByVal fontSize As Double = 0)
    On Error Resume Next
    s.Left = L: s.Top = T: s.Width = W: s.Height = H
    If fontSize > 0 Then s.TextFrame2.TextRange.Font.Size = fontSize
    On Error GoTo 0
End Sub

Public Sub restaurarLayoutKpis()
    ' C5 KPIs en L=736 (R=948). C4 UTILIDAD/VENTAS en L=556 (R=724). Gap 12px.
    Dim sh As Worksheet
    Dim s As Shape
    Dim txt As String
    Dim x As Double, qW As Double, vW As Double, gap As Double, cardH As Double
    Dim pairW As Double
    Dim nCant As Long, nValor As Long
    Dim uL As Double, uW As Double

    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub

    x = 736#: qW = 100#: vW = 100#: gap = 8#: cardH = 46#: pairW = 208#
    uL = 556#: uW = 168#
    nCant = 0: nValor = 0

    ' —— C4: UTILIDAD + VENTAS (debajo del slicer tercero, sin invadir C5) ——
    moveShape sh.Shapes("Rounded Rectangle 8384"), uL, 370, uW, 56, 0
    moveShape sh.Shapes("Group 8296"), uL, 434, uW, 56, 0
    moveShape sh.Shapes("TextBox 8387"), uL + 8, 392, uW - 40, 24, 12   ' $ utilidad
    moveShape sh.Shapes("TextBox 8378"), uL + 8, 448, 70, 18, 9          ' VENTAS REALES
    moveShape sh.Shapes("TextBox 8379"), uL + 80, 448, 80, 20, 11        ' $ ventas
    moveShape sh.Shapes("Gráfico 203"), uL + uW - 32, 376, 26, 26, 0
    moveShape sh.Shapes("Straight Connector 8391"), uL + 10, 390, uW - 20, 0, 0

    ' —— C5: stack ENTRADAS → SALIDAS → netas → saldo ——
    ' Fila ENTRADAS
    moveShape sh.Shapes("Rounded Rectangle 8298"), x, 32, qW, cardH, 0
    moveShape sh.Shapes("Rounded Rectangle 8301"), x + qW + gap, 32, vW, cardH, 0
    moveShape sh.Shapes("TextBox 8361"), x + 6, 50, qW - 12, 22, 12
    moveShape sh.Shapes("TextBox 8362"), x + qW + gap, 50, vW, 22, 11
    moveShape sh.Shapes("Straight Connector 8299"), x + 8, 48, qW - 16, 0, 0
    moveShape sh.Shapes("Straight Connector 8302"), x + qW + gap + 8, 48, vW - 16, 0, 0
    moveShape sh.Shapes("Freeform 8338"), x + pairW - 14, 16, 10, 8, 0
    moveShape sh.Shapes("Freeform 8339"), x + pairW - 18, 12, 16, 16, 0

    ' DEV EN ENTRADAS
    moveShape sh.Shapes("Rounded Rectangle 8310"), x, 102, qW, cardH, 0
    moveShape sh.Shapes("Rounded Rectangle 8307"), x + qW + gap, 102, vW, cardH, 0
    moveShape sh.Shapes("TextBox 8363"), x + 6, 120, qW - 12, 22, 11
    moveShape sh.Shapes("TextBox 8364"), x + qW + gap, 120, vW, 22, 11
    moveShape sh.Shapes("Straight Connector 8311"), x + 8, 118, qW - 16, 0, 0
    moveShape sh.Shapes("Straight Connector 8308"), x + qW + gap + 8, 118, vW - 16, 0, 0
    moveShape sh.Shapes("Freeform 8340"), x + pairW - 14, 86, 10, 8, 0
    moveShape sh.Shapes("Freeform 8341"), x + pairW - 18, 82, 16, 16, 0

    ' Líneas decorativas de tarjetas anchas: ocultar (se cruzan con título/$ )
    sh.Shapes("Straight Connector 8305").Visible = False
    sh.Shapes("Straight Connector 8313").Visible = False
    sh.Shapes("Straight Connector 8324").Visible = False
    sh.Shapes("Straight Connector 8326").Visible = False
    sh.Shapes("Straight Connector 8335").Visible = False
    sh.Shapes("Straight Connector 8337").Visible = False

    ' Entradas Netas — título arriba, solo $ abajo (sin segunda etiqueta)
    moveShape sh.Shapes("Rounded Rectangle 8304"), x, 154, pairW, 50, 0
    sh.Shapes("TextBox 8368").Visible = False   ' "ENTRADAS REALES" redundante
    moveShape sh.Shapes("TextBox 8369"), x + 8, 176, pairW - 16, 22, 12

    ' SALIDAS
    moveShape sh.Shapes("Rounded Rectangle 8320"), x, 230, qW, cardH, 0
    moveShape sh.Shapes("Rounded Rectangle 8317"), x + qW + gap, 230, vW, cardH, 0
    moveShape sh.Shapes("TextBox 8370"), x + 6, 248, qW - 12, 22, 12
    moveShape sh.Shapes("TextBox 8371"), x + qW + gap, 248, vW, 22, 11
    moveShape sh.Shapes("Straight Connector 8321"), x + 8, 246, qW - 16, 0, 0
    moveShape sh.Shapes("Straight Connector 8318"), x + qW + gap + 8, 246, vW - 16, 0, 0
    moveShape sh.Shapes("Freeform 8344"), x + pairW - 14, 214, 10, 8, 0
    moveShape sh.Shapes("Freeform 8345"), x + pairW - 18, 210, 16, 16, 0

    ' DEV EN SALIDAS
    moveShape sh.Shapes("Rounded Rectangle 8331"), x, 300, qW, cardH, 0
    moveShape sh.Shapes("Rounded Rectangle 8328"), x + qW + gap, 300, vW, cardH, 0
    moveShape sh.Shapes("TextBox 8372"), x + 6, 318, qW - 12, 22, 11
    moveShape sh.Shapes("TextBox 8373"), x + qW + gap, 318, vW, 22, 11
    moveShape sh.Shapes("Straight Connector 8332"), x + 8, 316, qW - 16, 0, 0
    moveShape sh.Shapes("Straight Connector 8329"), x + qW + gap + 8, 316, vW - 16, 0, 0
    moveShape sh.Shapes("Freeform 8342"), x + pairW - 14, 284, 10, 8, 0
    moveShape sh.Shapes("Freeform 8343"), x + pairW - 18, 280, 16, 16, 0

    ' Salidas Netas — título arriba, solo $ abajo
    moveShape sh.Shapes("Rounded Rectangle 8323"), x, 354, pairW, 50, 0
    sh.Shapes("TextBox 8374").Visible = False   ' "SALIDAS REALES (COSTO)" redundante
    moveShape sh.Shapes("TextBox 8375"), x + 8, 376, pairW - 16, 22, 12

    ' Saldo inventario — título arriba, solo $ abajo
    moveShape sh.Shapes("Rounded Rectangle 8334"), x, 412, pairW, 50, 0
    sh.Shapes("TextBox 8376").Visible = False   ' "SALDOS" redundante
    moveShape sh.Shapes("TextBox 8377"), x + 8, 434, pairW - 16, 22, 12
    moveShape sh.Shapes("Gráfico 134"), x + pairW - 22, 420, 16, 14, 0
    moveShape sh.Shapes("Gráfico 126"), uL + uW - 24, 478, 16, 14, 0

    ' Etiquetas por texto (nombres duplicados en el libro)
    For Each s In sh.Shapes
        txt = UCase$(shapeText(s))
        If Len(txt) = 0 Then GoTo contLabel
        If txt = "ENTRADAS" Then
            moveShape s, x, 10, 120, 18, 12
        ElseIf txt = "DEV EN ENTRADAS" Then
            moveShape s, x, 84, 160, 16, 11
        ElseIf InStr(txt, "ENTRADAS NETAS") > 0 Then
            moveShape s, x + 8, 158, pairW - 16, 16, 10
        ElseIf txt = "SALIDAS" And s.Width < 200 Then
            moveShape s, x, 210, 100, 18, 12
        ElseIf InStr(txt, "DEV EN SALIDAS") > 0 Then
            moveShape s, x, 284, 150, 16, 11
        ElseIf InStr(txt, "SALIDAS NETAS") > 0 Then
            moveShape s, x + 8, 358, pairW - 16, 16, 10
        ElseIf InStr(txt, "SALDO EN INVENTARIO") > 0 Then
            moveShape s, x + 8, 416, pairW - 16, 16, 10
        ElseIf InStr(txt, "UTILIDAD") > 0 Then
            moveShape s, uL + 6, 374, uW - 36, 18, 11
        ElseIf txt = "CANTIDAD" Then
            nCant = nCant + 1
            If nCant = 1 Then moveShape s, x + 6, 34, qW - 12, 14, 10
            If nCant = 2 Then moveShape s, x + 6, 104, qW - 12, 14, 10
            If nCant = 3 Then moveShape s, x + 6, 232, qW - 12, 14, 10
            If nCant = 4 Then moveShape s, x + 6, 302, qW - 12, 14, 10
        ElseIf txt = "VALOR" Then
            nValor = nValor + 1
            If nValor = 1 Then moveShape s, x + qW + gap + 4, 34, vW - 10, 14, 10
            If nValor = 2 Then moveShape s, x + qW + gap + 4, 104, vW - 10, 14, 10
            If nValor = 3 Then moveShape s, x + qW + gap + 4, 232, vW - 10, 14, 10
            If nValor = 4 Then moveShape s, x + qW + gap + 4, 302, vW - 10, 14, 10
        ElseIf InStr(txt, "INGRESO - COSTO") > 0 Then
            moveShape s, uL + 90, 372, 70, 14, 8
        ElseIf txt = "COSTO" And s.Left > 700 Then
            s.Visible = False
        ElseIf txt = "INGRESO" Then
            moveShape s, uL + uW - 50, 432, 44, 14, 8
        ElseIf InStr(txt, "BUSQUEDA POR FECHA") > 0 Or InStr(txt, "BÚSQUEDA POR FECHA") > 0 Then
            moveShape s, 200, 76, 130, 16, 9
        End If
contLabel:
    Next s

    Call asegurarBotonActualizarInforme
    On Error GoTo 0
End Sub

Public Sub asegurarBotonActualizarInforme()
    ' Shape (no ActiveX) → no se rompe con el merge; OnAction = actualizarTodo
    Dim sh As Worksheet
    Dim s As Shape
    Dim x As Double

    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub
    x = 736#

    Set s = sh.Shapes("btnActualizarInforme")
    If s Is Nothing Then
        Err.Clear
        Set s = sh.Shapes.AddShape(5, x, 470, 208, 32) ' msoShapeRoundedRectangle = 5
        If Not s Is Nothing Then s.Name = "btnActualizarInforme"
    End If
    If s Is Nothing Then Exit Sub

    s.Visible = True
    s.Left = x: s.Top = 470: s.Width = 208: s.Height = 32
    s.Fill.ForeColor.RGB = RGB(11, 58, 91)      ' navy Contabilizalo
    s.Line.ForeColor.RGB = RGB(56, 189, 248)    ' sky
    s.TextFrame2.TextRange.Text = "Actualizar informe"
    s.TextFrame2.TextRange.Font.Size = 11
    s.TextFrame2.TextRange.Font.Bold = True
    s.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = RGB(255, 255, 255)
    s.TextFrame2.VerticalAnchor = 3             ' msoAnchorMiddle
    s.TextFrame2.TextRange.ParagraphFormat.Alignment = 2 ' msoAlignCenter
    s.OnAction = "REPORTES.actualizarTodo"
    On Error GoTo 0
End Sub

Public Sub desprotegerInformeUI()
    Dim sh As Worksheet
    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If Not sh Is Nothing Then sh.Unprotect Password:="admix_ui_lock"
    On Error GoTo 0
End Sub

Public Sub protegerInformeUI()
    ' IMPORTANTE Excel:
    ' - Contents:=True BLOQUEA "Datos > Actualizar todo" / PivotCache.Refresh desde UI
    '   aunque AllowUsingPivotTables:=True (solo permite filtrar/usar, no refrescar).
    ' - Si hay varios pivots/slicers con el mismo PivotCache, basta UNA hoja con
    '   Contents protegido para que falle Refresh All con el mensaje de "otro informe…".
    ' - DrawingObjects:=True sí bloquea mover/redimensionar shapes sin impedir refresh.
    Dim sh As Worksheet
    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub
    sh.Unprotect Password:="admix_ui_lock"
    sh.Protect Password:="admix_ui_lock", DrawingObjects:=True, Contents:=False, _
        Scenarios:=False, UserInterfaceOnly:=True
    On Error GoTo 0
End Sub

Public Sub refrescarPivotsInforme()
    ' Desprotege → refresca caches → re-aplica layout/UI lock.
    Dim sh As Worksheet
    Dim pt As PivotTable
    Dim pc As PivotCache
    Dim seen As Object
    Dim key As String

    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub

    Call desprotegerInformeUI
    Set seen = CreateObject("Scripting.Dictionary")

    For Each pt In sh.PivotTables
        Set pc = pt.PivotCache
        If Not pc Is Nothing Then
            key = CStr(pc.Index)
            If Not seen.Exists(key) Then
                seen.Add key, True
                pc.Refresh
            End If
        End If
    Next pt

    ' Slicers / otros caches del libro (misma fuente)
    Dim i As Long
    For i = 1 To ThisWorkbook.PivotCaches.Count
        key = "wb" & CStr(i)
        If Not seen.Exists(key) Then
            ThisWorkbook.PivotCaches(i).Refresh
        End If
    Next i
    On Error GoTo 0
End Sub

Public Sub actualizarTodo()
    ' Botón «Actualizar informe» / Alt+F8 → actualizarTodo.
    Dim calcPrev As XlCalculation
    On Error GoTo fail
    Application.ScreenUpdating = False
    calcPrev = Application.Calculation
    Call desprotegerInformeUI
    ThisWorkbook.RefreshAll
    Call llenarReporteCopia
    Call restaurarLayoutSegmentadores
    Application.Calculation = calcPrev
    Application.ScreenUpdating = True
    If Not SuppressPrompts Then
        MsgBox "Informe actualizado.", vbInformation, "ADMIX · Actualizar"
    End If
    Exit Sub
fail:
    On Error Resume Next
    Application.Calculation = calcPrev
    Application.ScreenUpdating = True
    Call protegerInformeUI
    MsgBox "No se pudo actualizar: " & Err.Description, vbExclamation, "ADMIX · Actualizar"
End Sub

Public Sub actualizarInformeInteractivo()
    Dim sh As Worksheet
    On Error Resume Next
    Set sh = ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    If sh Is Nothing Then Exit Sub

    Call desprotegerInformeUI
    ' No reasignar SourceData en cada apertura: rompe agrupaciones Años/Meses y slicers.
    Call refrescarPivotsInforme
    Call limpiarFiltrosInforme
    Call restaurarLayoutSegmentadores
    On Error GoTo 0
End Sub

Public Sub exportarReporte(ByVal nombreReporte As String, hojaOrigen As String, celdaOrigen As String)
    Dim NuevoLibro As Workbook
    Dim hojaLibroNuevo As Worksheet
    Dim rng As Range
    Dim fila As Long
    Dim calcPrev As XlCalculation
    Dim nFilas As Long

    On Error GoTo fail
    Application.ScreenUpdating = False
    calcPrev = Application.Calculation

    On Error Resume Next
    Unload FrmExportarReportes
    On Error GoTo fail

    Set rng = ThisWorkbook.Sheets(hojaOrigen).Range(celdaOrigen).CurrentRegion
    nFilas = rng.Rows.Count
    If nFilas < 2 Then
        Application.ScreenUpdating = True
        If Not SuppressPrompts Then
            MsgBox "No hay datos para exportar en «" & nombreReporte & "».", vbInformation, "ADMIX · Exportar"
        End If
        Exit Sub
    End If

    rng.Copy
    Set NuevoLibro = Workbooks.Add(xlWBATWorksheet)
    Set hojaLibroNuevo = NuevoLibro.Sheets(1)

    hojaLibroNuevo.Range("A2").PasteSpecial Paste:=xlPasteFormats
    hojaLibroNuevo.Range("A2").PasteSpecial Paste:=xlPasteValuesAndNumberFormats
    Application.CutCopyMode = False

    If hojaOrigen = CONSTANTES.HOJA_TEMPS Then
        On Error Resume Next
        hojaLibroNuevo.Range("B:B,F:F").Delete
        On Error GoTo fail
    End If

    On Error Resume Next
    hojaLibroNuevo.Name = Left$(nombreReporte, 31)
    On Error GoTo fail

    With hojaLibroNuevo.Range("A1")
        .Value = "ADMIX FREE " & CONSTANTES.APP_VERSION & " · " & nombreReporte & " · " & Format(Now, "yyyy-mm-dd hh:nn")
        .Font.Bold = True
    End With

    If hojaOrigen = CONSTANTES.HOJA_TERCEROS Then
        fila = 3
        Do While hojaLibroNuevo.Cells(fila, 1).Value <> Empty
            Select Case hojaLibroNuevo.Cells(fila, 8).Value
                Case 0: hojaLibroNuevo.Cells(fila, 8).Value = "CLIENTE"
                Case 1: hojaLibroNuevo.Cells(fila, 8).Value = "PROVEEDOR"
                Case 2: hojaLibroNuevo.Cells(fila, 8).Value = "OTRO"
            End Select
            fila = fila + 1
        Loop
    End If

    If hojaOrigen = CONSTANTES.HOJA_PRODUCTS Then
        fila = 3
        Do While hojaLibroNuevo.Cells(fila, 1).Value <> Empty
            Select Case hojaLibroNuevo.Cells(fila, 6).Value
                Case 0, False: hojaLibroNuevo.Cells(fila, 6).Value = "NO"
                Case 1, True: hojaLibroNuevo.Cells(fila, 6).Value = "SI"
            End Select
            fila = fila + 1
        Loop
    End If

    hojaLibroNuevo.Columns.AutoFit
    hojaLibroNuevo.Range("A2").Select

    Application.Calculation = calcPrev
    Application.ScreenUpdating = True
    If Not SuppressPrompts Then
        MsgBox "Reporte «" & nombreReporte & "» generado (" & (nFilas - 1) & " filas de datos)." & vbCrLf & _
            "Guárdalo como Excel (.xlsx) si quieres conservarlo.", vbInformation, "ADMIX · Exportar"
    End If
    Exit Sub
fail:
    Application.CutCopyMode = False
    Application.Calculation = xlCalculationAutomatic
    Application.ScreenUpdating = True
    If Not SuppressPrompts Then
        MsgBox "Error al exportar: " & Err.Description, vbCritical, "ADMIX · Exportar"
    End If
End Sub
'''


def patch_reportes(vb) -> None:
    set_module_code(vb, "REPORTES", REPORTES)
    print("  REPORTES replaced (super-kardex + export + pivot refresh)")


def patch_frm_prod_compat(vb) -> None:
    """Safer next-ID + create imagenes folder before FileCopy (Excel path quirks)."""
    mod = vb.VBComponents("FrmProd").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    old_id = (
        "    If Me.lblMode.Caption = \"insertando\" Then\n"
        "        fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row + 1\n"
        "        proximoId = Application.WorksheetFunction.Max(.Range(\"A:A\")) + 1\n"
        "        .Cells(fila_final, 1).Value = proximoId\n"
        "    End If"
    )
    new_id = (
        "    If Me.lblMode.Caption = \"insertando\" Then\n"
        "        fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row + 1\n"
        "        If fila_final < 6 Then fila_final = 6\n"
        "        On Error Resume Next\n"
        "        proximoId = Application.WorksheetFunction.Max(.Range(\"A6:A1048576\")) + 1\n"
        "        If Err.Number <> 0 Or proximoId < 1 Then proximoId = 1\n"
        "        Err.Clear\n"
        "        On Error GoTo 0\n"
        "        .Cells(fila_final, 1).Value = proximoId\n"
        "    End If"
    )
    if old_id in text:
        text = text.replace(old_id, new_id, 1)
        print("  FrmProd next-id hardened")
    else:
        print("  FrmProd next-id pattern skip")

    old_img = (
        "    If RutaIMG <> Empty And RutaIMG <> \"Falso\" Then\n"
        "        rutaDestino = img_ruta_base & Application.PathSeparator\n"
        "        \n"
        "        parts = Split(RutaIMG, Application.PathSeparator)\n"
        "        nombreArchivo = proximoId & \"_\" & parts(UBound(parts))\n"
        "        FileCopy RutaIMG, rutaDestino & nombreArchivo"
    )
    new_img = (
        "    If RutaIMG <> Empty And RutaIMG <> \"Falso\" Then\n"
        "        rutaDestino = img_ruta_base & Application.PathSeparator\n"
        "        On Error Resume Next\n"
        "        If Dir(img_ruta_base, vbDirectory) = \"\" Then MkDir img_ruta_base\n"
        "        Err.Clear\n"
        "        On Error GoTo 0\n"
        "        parts = Split(RutaIMG, Application.PathSeparator)\n"
        "        nombreArchivo = proximoId & \"_\" & parts(UBound(parts))\n"
        "        FileCopy RutaIMG, rutaDestino & nombreArchivo"
    )
    if old_img in text:
        text = text.replace(old_img, new_img, 1)
        print("  FrmProd imagenes MkDir")
    else:
        print("  FrmProd imagen pattern skip")

    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text)


def patch_class_tercero_next_id(vb) -> None:
    mod = vb.VBComponents("ClassTercero").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    old = (
        "        Else 'modo inserción\n"
        "            fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row + 1\n"
        "            .Cells(fila_final, 1).Value = Application.WorksheetFunction.Max(.Range(\"A:A\")) + 1\n"
        "        End If"
    )
    new = (
        "        Else 'modo inserción\n"
        "            fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row + 1\n"
        "            If fila_final < 5 Then fila_final = 5\n"
        "            On Error Resume Next\n"
        "            .Cells(fila_final, 1).Value = Application.WorksheetFunction.Max(.Range(\"A5:A1048576\")) + 1\n"
        "            If Err.Number <> 0 Or .Cells(fila_final, 1).Value < 1 Then .Cells(fila_final, 1).Value = 1\n"
        "            Err.Clear\n"
        "            On Error GoTo 0\n"
        "        End If"
    )
    if old in text:
        text = text.replace(old, new, 1)
        n = mod.CountOfLines
        if n > 0:
            mod.DeleteLines(1, n)
        mod.AddFromString(text)
        print("  ClassTercero next-id hardened")
    else:
        print("  ClassTercero next-id pattern skip")


def patch_advanced_filter_guards(vb) -> None:
    """Excel AdvancedFilter 1004 if list range is a single row (header only).

    When CARDEX/DOCUMENTOS/PRODUCTS only have the header at row 4, fila_final=4 and
    Range("A4:…4") raises: "Este comando requiere al menos dos filas de datos".
    Guard: run filter only if fila_final >= 5 (header + ≥1 data row).
    """
    import re

    modules = ("ClassDoc", "ClassProducto", "ModCardex", "ProdMod")
    # Match: fila_final = …End(xlUp).Row + following .Range(...).AdvancedFilter … (cont. lines)
    pat = re.compile(
        r"(?P<indent>[ \t]*)fila_final\s*=\s*\.Cells\(\.Rows\.Count,\s*1\)\.End\(xlUp\)\.Row\r?\n"
        r"(?P<body>(?P=indent)\.Range\([^\n]*AdvancedFilter[^\n]*(?:\r?\n(?P=indent)[ \t]+[^\n]+)*)",
        re.M,
    )

    for name in modules:
        try:
            mod = vb.VBComponents(name).CodeModule
        except Exception:
            print(f"  advfilter skip missing {name}")
            continue
        if mod.CountOfLines == 0:
            continue
        text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
        if "AdvancedFilter" not in text or "fila_final >= 5" in text:
            if "fila_final >= 5" in text:
                print(f"  advfilter {name} already guarded")
            continue

        def _wrap(m: re.Match) -> str:
            # Skip commented-out blocks (line starts with ')
            indent = m.group("indent")
            body = m.group("body")
            if indent.lstrip().startswith("'") or body.lstrip().startswith("'"):
                return m.group(0)
            # Indent body one level inside If
            body_lines = body.split("\n")
            indented = "\n".join(
                (indent + "    " + line[len(indent) :] if line.startswith(indent) else line)
                for line in body_lines
            )
            return (
                f"{indent}fila_final = .Cells(.Rows.Count, 1).End(xlUp).Row\n"
                f"{indent}If fila_final >= 5 Then\n"
                f"{indented}\n"
                f"{indent}End If"
            )

        text2, n = pat.subn(_wrap, text)
        if n == 0:
            print(f"  advfilter WARN: no replacements in {name}")
            continue
        # Don't wrap already-commented AdvancedFilter lines (pattern shouldn't match ' prefix on fila_final)
        mod.DeleteLines(1, mod.CountOfLines)
        mod.AddFromString(text2)
        print(f"  advfilter guarded {name}: {n} site(s)")


def ensure_component_names(vb) -> set[str]:
    return {vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)}


def ensure_mod_costo(vb) -> None:
    names = ensure_component_names(vb)
    if "ModCosto" not in names:
        print("  adding ModCosto module...")
        comp = vb.VBComponents.Add(1)  # vbext_ct_StdModule
        comp.Name = "ModCosto"
    set_module_code(vb, "ModCosto", MOD_COSTO)


def patch_prod_mod_costo(vb) -> None:
    mod = vb.VBComponents("ProdMod").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    old = (
        "Function CostoPromedio(producto_id As Long) As Double\n"
        "    Dim cant_dispo As Integer, costo_total As Double\n"
        "    cant_dispo = cantidadDisponible(producto_id)\n"
        "    \n"
        '    With Sheets("CARDEX")\n'
        "    If cant_dispo > 0 Then\n"
        '        CostoPromedio = Application.WorksheetFunction.SumIf(.Range("B:B"), producto_id, .Range("D:D")) / cant_dispo\n'
        "    Else\n"
        "        CostoPromedio = 0\n"
        "    End If\n"
        "    End With\n"
        "End Function"
    )
    new = (
        "Function CostoPromedio(producto_id As Long) As Double\n"
        "    ' Delegado a ModCosto (único sitio de verdad v2.1)\n"
        "    CostoPromedio = ModCosto.CostoPromedioUnitario(producto_id)\n"
        "End Function"
    )
    if old in text:
        text2 = text.replace(old, new)
    elif "ModCosto.CostoPromedioUnitario" in text:
        print("  ProdMod already delegated")
        return
    else:
        # Fallback: replace function body loosely
        import re

        text2, n = re.subn(
            r"Function CostoPromedio\(producto_id As Long\) As Double.*?End Function",
            new,
            text,
            count=1,
            flags=re.S,
        )
        if n == 0:
            print("  WARN: ProdMod.CostoPromedio not patched")
            return
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)


def patch_class_producto_costo(vb) -> None:
    mod = vb.VBComponents("ClassProducto").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    old = (
        "Public Property Get CostoPromedio() As Double\n"
        "    With pHoja\n"
        "        If Me.CantDispo > 0 Then\n"
        "            CostoPromedio = _\n"
        '            WorksheetFunction.SumIf(Sheets("CARDEX").Range("B:B"), Me.ItemID, Sheets("CARDEX").Range("D:D")) / Me.CantDispo\n'
        "        Else\n"
        "            CostoPromedio = 0\n"
        "        End If\n"
        "    End With\n"
        "End Property"
    )
    new = (
        "Public Property Get CostoPromedio() As Double\n"
        "    CostoPromedio = ModCosto.CostoPromedioUnitario(Me.ItemID)\n"
        "End Property"
    )
    if "ModCosto.CostoPromedioUnitario(Me.ItemID)" in text:
        print("  ClassProducto already delegated")
        return
    if old not in text:
        import re

        text2, n = re.subn(
            r"Public Property Get CostoPromedio\(\) As Double.*?End Property",
            new,
            text,
            count=1,
            flags=re.S,
        )
        if n == 0:
            print("  WARN: ClassProducto.CostoPromedio not patched")
            return
    else:
        text2 = text.replace(old, new)
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)


def patch_class_kardex_costo(vb) -> None:
    mod = vb.VBComponents("ClassKardex").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    old = ".Cells(fila_final, 4).Value = (Prod.CostoPromedio * Me.cantidad) * -1"
    new = (
        ".Cells(fila_final, 4).Value = "
        "(ModCosto.CostoUnitarioSalida(Me.ProductoId) * Me.cantidad) * -1"
    )
    if new not in text.replace("\r\n", "\n"):
        if old not in text:
            print("  WARN: ClassKardex salida costo pattern not found")
        else:
            text = text.replace(old, new, 1)
            print("  ClassKardex uses ModCosto")
    else:
        print("  ClassKardex already uses ModCosto")

    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text)


def patch_frm_cardex_stock_guard(vb) -> None:
    """Hard stop before writing salida/dev-entrada that would go negative."""
    mod = vb.VBComponents("FrmCardex").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    if "ModCosto.PuedeRegistrarSalida" in text:
        print("  FrmCardex stock guard already present")
        return
    needle = (
        "    'insertamos un nuevo registro en el kardex\n"
        "    Dim Kardex As New ClassKardex"
    )
    insert = (
        "    ' Integridad FREE: no permitir salidas / dev. entrada con stock negativo\n"
        "    If CLng(Me.cbxTipoRegistro.Column(1)) = 1 Or CLng(Me.cbxTipoRegistro.Column(1)) = 2 Then\n"
        "        If Not ModCosto.PuedeRegistrarSalida(Prod.ItemID, CDbl(Me.txtCantidad.Value)) Then\n"
        '            MsgBox "Stock insuficiente para «" & Prod.Nombre & "»." & vbCrLf & _\n'
        '                "Disponible: " & ModCosto.StockDisponible(Prod.ItemID) & _\n'
        '                " · Solicitado: " & Me.txtCantidad.Value & vbCrLf & _\n'
        '                "No se registró el movimiento.", vbExclamation, "ADMIX FREE"\n'
        "            Exit Sub\n"
        "        End If\n"
        "    End If\n"
        "\n"
        "    'insertamos un nuevo registro en el kardex\n"
        "    Dim Kardex As New ClassKardex"
    )
    if needle not in text:
        print("  WARN: FrmCardex stock guard needle not found")
        return
    text2 = text.replace(needle, insert, 1)
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)
    print("  FrmCardex stock guard added")


def patch_class_producto_eliminar(vb) -> None:
    """Refuse delete when the product already has kardex rows."""
    mod = vb.VBComponents("ClassProducto").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n")
    if "totalKardexs > 0" in text and "No se puede eliminar" in text:
        print("  ClassProducto.eliminar already guarded")
        return
    old = (
        "Public Function eliminar() As Boolean\n"
        "    Dim fila As Long\n"
        "    \n"
        "    On Error GoTo error\n"
        "    With pHoja\n"
        "        fila = .Range(\"A:A\").Find(What:=pItemID, lookAt:=xlWhole).Row\n"
        "        .Range(\"A\" & fila).EntireRow.Delete\n"
        "    End With\n"
        "    \n"
        "    eliminar = True\n"
        "    Exit Function\n"
        "error:\n"
        "    eliminar = False\n"
        '    MsgBox "Error al eliminar!", vbCritical, "Error"\n'
        "End Function"
    )
    new = (
        "Public Function eliminar() As Boolean\n"
        "    Dim fila As Long\n"
        "    \n"
        "    On Error GoTo error\n"
        "    If Me.totalKardexs > 0 Then\n"
        '        MsgBox "No se puede eliminar: el producto tiene movimientos en el kardex." & vbCrLf & _\n'
        '            "Anula con un documento de salida / devolución en lugar de borrar el maestro.", _\n'
        '            vbExclamation, "ADMIX FREE"\n'
        "        eliminar = False\n"
        "        Exit Function\n"
        "    End If\n"
        "    With pHoja\n"
        "        fila = .Range(\"A:A\").Find(What:=pItemID, lookAt:=xlWhole).Row\n"
        "        .Range(\"A\" & fila).EntireRow.Delete\n"
        "    End With\n"
        "    \n"
        "    eliminar = True\n"
        "    Exit Function\n"
        "error:\n"
        "    eliminar = False\n"
        '    MsgBox "Error al eliminar!", vbCritical, "Error"\n'
        "End Function"
    )
    if old not in text:
        print("  WARN: ClassProducto.eliminar pattern not found")
        return
    text2 = text.replace(old, new, 1)
    n = mod.CountOfLines
    if n > 0:
        mod.DeleteLines(1, n)
    mod.AddFromString(text2)
    print("  ClassProducto.eliminar guarded")


def patch_hoja7_pro_messages(vb) -> None:
    """Keep existing ActiveX handlers; only update PRO MsgBox text or append missing stubs.

    Full rewrite of Hoja7 historically broke Object.Name ↔ *_Click binding. Append-only
    for missing CommandButton1/3/5 is safe when those OLE names already exist on ADMIX.
    """
    mod = vb.VBComponents("Hoja7").CodeModule
    text = mod.Lines(1, mod.CountOfLines).replace("\r\n", "\n") if mod.CountOfLines else ""
    reps = {
        'MsgBox "Cuentas por cobrar: función PRO / curso completo.", vbInformation, "ADMIX"':
        'MsgBox "Cuentas por cobrar: función ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"',
        'MsgBox "Cuentas por pagar: función PRO / curso completo.", vbInformation, "ADMIX"':
        'MsgBox "Cuentas por pagar: función ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"',
        'MsgBox "Configuración avanzada / PRO: ver curso Contabilizalo.", vbInformation, "ADMIX"':
        'MsgBox "Configuración avanzada: ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"',
    }
    text2 = text
    n_rep = 0
    for a, b in reps.items():
        if a in text2:
            text2 = text2.replace(a, b)
            n_rep += 1

    stubs = []
    if "CommandButton1_Click" not in text2:
        stubs.append(
            "\nPrivate Sub CommandButton1_Click()\n"
            '    MsgBox "Cuentas por cobrar: función ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"\n'
            "    Call MEDIADORES.esVersionPRO\n"
            "End Sub\n"
        )
    if "CommandButton3_Click" not in text2:
        stubs.append(
            "\nPrivate Sub CommandButton3_Click()\n"
            '    MsgBox "Configuración avanzada: ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"\n'
            "    Call MEDIADORES.esVersionPRO\n"
            "End Sub\n"
        )
    if "CommandButton5_Click" not in text2:
        stubs.append(
            "\nPrivate Sub CommandButton5_Click()\n"
            '    MsgBox "Cuentas por pagar: función ADMIX PRO (de pago).", vbInformation, "ADMIX FREE"\n'
            "    Call MEDIADORES.esVersionPRO\n"
            "End Sub\n"
        )
    if stubs:
        text2 = text2.rstrip() + "\n" + "".join(stubs)

    if n_rep == 0 and not stubs:
        print("  Hoja7 PRO stubs already present")
        return

    if mod.CountOfLines > 0:
        mod.DeleteLines(1, mod.CountOfLines)
    mod.AddFromString(text2)
    print(f"  Hoja7 PRO messages/stubs patched (text={n_rep}, appended={len(stubs)})")


HOJA8_INFORME = r'''Attribute VB_Name = "Hoja8"
Option Explicit

Private Function InformePivot() As PivotTable
    On Error Resume Next
    Set InformePivot = Me.PivotTables("cont_td_listado_kardex")
    On Error GoTo 0
End Function

Private Sub btnBuscarFecha_Click()
    Dim pt As PivotTable
    Dim pf As PivotField
    Dim f0 As String, f1 As String

    Set pt = InformePivot()
    If pt Is Nothing Then
        MsgBox "No se encontró la tabla dinámica del informe.", vbExclamation, "ADMIX FREE"
        Exit Sub
    End If

    f0 = Trim$(CStr(Me.txtFechaInicial.Value & ""))
    f1 = Trim$(CStr(Me.txtFechaFinal.Value & ""))
    If Not IsDate(f0) Or Not IsDate(f1) Then
        MsgBox "Las fechas no son válidas (usa dd/mm/aaaa).", vbCritical, "ADMIX FREE"
        Exit Sub
    End If
    If CDate(f0) > CDate(f1) Then
        MsgBox "La fecha inicial no puede ser mayor a la fecha final.", vbCritical, "ADMIX FREE"
        Exit Sub
    End If

    On Error Resume Next
    Set pf = pt.PivotFields("FECHA DOCUMENTO")
    Do While pf.PivotFilters.Count > 0
        pf.PivotFilters(1).Delete
    Loop
    Err.Clear
    ' xlDateBetween = 35
    pf.PivotFilters.Add2 Type:=35, Value1:=CDate(f0), Value2:=CDate(f1), WholeDayFilter:=True
    If Err.Number <> 0 Then
        Err.Clear
        pf.PivotFilters.Add Type:=35, Value1:=CLng(CDate(f0)), Value2:=CLng(CDate(f1))
    End If
    On Error GoTo 0
End Sub

Private Sub btnLimpiar_Click()
    On Error Resume Next
    Me.txtFechaFinal.Value = vbNullString
    Me.txtFechaInicial.Value = vbNullString
    Call REPORTES.limpiarFiltrosInforme
    On Error GoTo 0
End Sub

Private Sub btnLimpiarTodosLosfiltros_Click()
    On Error Resume Next
    Me.txtFechaFinal.Value = vbNullString
    Me.txtFechaInicial.Value = vbNullString
    Call REPORTES.limpiarFiltrosInforme
    Err.Clear
    On Error GoTo 0
End Sub

Private Sub txtFechaFinal_GotFocus()
    Me.txtFechaFinal.Value = vbNullString
End Sub

Private Sub txtFechaFinal_LostFocus()
    If Me.txtFechaFinal.Value = "" Then Exit Sub
    If Not IsDate(Me.txtFechaFinal.Value) Then
        MsgBox "Fecha no válida!", vbCritical, "ADMIX FREE"
        Me.txtFechaFinal.Value = ""
        Exit Sub
    End If
    Me.txtFechaFinal.Value = Format(Me.txtFechaFinal.Value, "dd/mm/yyyy")
End Sub

Private Sub txtFechaInicial_GotFocus()
    Me.txtFechaInicial.Value = vbNullString
End Sub

Private Sub txtFechaInicial_LostFocus()
    If Me.txtFechaInicial.Value = "" Then Exit Sub
    If Not IsDate(Me.txtFechaInicial.Value) Then
        MsgBox "Fecha no válida!", vbCritical, "ADMIX FREE"
        Me.txtFechaInicial.Value = ""
        Exit Sub
    End If
    Me.txtFechaInicial.Value = Format(Me.txtFechaInicial.Value, "dd/mm/yyyy")
End Sub

Private Sub Worksheet_Activate()
    Application.ScreenUpdating = False
    On Error Resume Next
    If Not MEDIADORES.hojaTieneInfo(HOJA_KARDEX) Then
        Application.ScreenUpdating = True
        ThisWorkbook.Sheets(HOJA_PRINCIPAL).Activate
        MsgBox "No hay información para procesar en la hoja " & HOJA_KARDEX, vbCritical, "ADMIX FREE"
        Exit Sub
    End If

    Call REPORTES.llenarReporteCopia
    Call CONSTANTES.asignacionDeRangos
    Call REPORTES.restaurarLayoutSegmentadores
    Call REPORTES.protegerInformeUI
    Application.ScreenUpdating = True
    On Error GoTo 0
End Sub

Private Sub Worksheet_Deactivate()
    Me.Visible = xlSheetVeryHidden
End Sub
'''


def patch_hoja8_informe(vb) -> None:
    set_module_code(vb, "Hoja8", HOJA8_INFORME)
    print("  Hoja8 informe filters hardened")


def restore_informe_layout(wb) -> None:
    """Fit slicers/ActiveX; hide overlays. Geometry is re-applied on sheet Activate too."""
    try:
        sh = wb.Sheets("CONT_INFORME_GENERAL")
    except Exception as e:
        print("  restore informe skip:", e)
        return

    try:
        sh.Unprotect("admix_ui_lock")
    except Exception:
        pass

    for name in ("Título 1", "Subtítulo 2"):
        try:
            sh.Shapes(name).Visible = 0
            print(f"  hid overlay {name}")
        except Exception:
            pass

    layout = {
        "Años": (20.0, 106.0, 160.0, 84.0, 2),
        "Meses": (20.0, 216.0, 160.0, 110.0, 3),
        "TIPO MOVIMIENTO": (20.0, 352.0, 160.0, 140.0, 1),
        "DOCUMENTO": (204.0, 216.0, 160.0, 130.0, 1),
        "TIPO TERCERO": (204.0, 372.0, 160.0, 120.0, 1),
        "NOMBRE PRODUCTO": (388.0, 80.0, 152.0, 410.0, 1),
        "NOMBRE TERCERO": (564.0, 80.0, 152.0, 274.0, 1),
    }

    try:
        for i in range(1, wb.SlicerCaches.Count + 1):
            sc = wb.SlicerCaches.Item(i)
            try:
                sc.ClearManualFilter()
            except Exception:
                pass
            for j in range(1, sc.Slicers.Count + 1):
                sl = sc.Slicers(j)
                name = str(sl.Name)
                if name not in layout:
                    src = str(getattr(sc, "SourceName", "") or "")
                    for key in layout:
                        if key.lower() in name.lower() or key.lower() in src.lower():
                            name = key
                            break
                if name not in layout:
                    print(f"  slicer layout skip {sl.Name!r}")
                    continue
                L, T, W, H, cols = layout[name]
                try:
                    sl.Left = L
                    sl.Top = T
                    sl.Width = W
                    sl.Height = H
                    try:
                        sl.NumberOfColumns = cols
                    except Exception:
                        pass
                    print(f"  slicer {sl.Name}: {L},{T} {W}x{H}")
                except Exception as e:
                    print(f"  slicer place fail {sl.Name}:", e)
    except Exception as e:
        print("  slicer restore warn:", e)

    ole_layout = {
        "btnLimpiarTodosLosfiltros": (18.0, 74.0, 164.0, 28.0, "Limpiar Filtros"),
        "txtFechaInicial": (210.0, 100.0, 74.0, 22.0, None),
        "txtFechaFinal": (292.0, 100.0, 74.0, 22.0, None),
        "btnBuscarFecha": (208.0, 132.0, 80.0, 30.0, "Buscar"),
        "btnLimpiar": (292.0, 132.0, 80.0, 30.0, "Limpiar"),
    }
    for name, (L, T, W, H, cap) in ole_layout.items():
        try:
            ole = sh.OLEObjects(name)
            ole.Left = L
            ole.Top = T
            ole.Width = W
            ole.Height = H
            if cap:
                try:
                    ole.Object.Caption = cap
                except Exception:
                    pass
            print(f"  ole {name}: {L},{T} {W}x{H}")
        except Exception as e:
            print(f"  ole place fail {name}:", e)

    try:
        wb.Application.Run("REPORTES.llenarReporteCopia")
    except Exception as e:
        print("  llenarReporteCopia warn:", e)
    try:
        wb.Application.Run("REPORTES.protegerInformeUI")
    except Exception as e:
        print("  protegerInformeUI warn:", e)
    print("  informe layout restored")


def ensure_metodos_costo_sheet(wb) -> None:
    names = [wb.Sheets.Item(i).Name for i in range(1, wb.Sheets.Count + 1)]
    if "METODOS_COSTO" in names:
        sh = wb.Sheets("METODOS_COSTO")
        sh.Cells.Clear()
    else:
        sh = wb.Sheets.Add(None, wb.Sheets(wb.Sheets.Count))
        sh.Name = "METODOS_COSTO"

    NAVY = 0x5B3A0B  # BGR for Excel Color
    # Excel Interior.Color is BGR
    navy = 0x5B3A0B
    sky = 0xF8BD38
    soft = 0xF5F0E8

    try:
        sh.Range("A1:G1").Merge()
    except Exception:
        pass
    sh.Range("A1").Value = (
        f"ADMIX FREE {APP_VERSION} · Métodos de costo de inventarios (Colombia / NIIF Pymes)"
    )
    sh.Range("A1").Font.Bold = True
    sh.Range("A1").Font.Size = 14
    sh.Range("A1").Font.Color = 0xFFFFFF
    sh.Range("A1:G1").Interior.Color = navy

    sh.Range("A2:G2").Merge()
    sh.Range("A2").Value = (
        "ADMIX FREE 2.0.0 — control extracontable de inventarios para pyme. "
        "Motor operativo: promedio ponderado. "
        "No es ERP ni factura electrónica DIAN (sin CUFE). "
        "Recomendado: hasta ~5.000 movimientos; haz respaldo frecuente (Alt+F8 → crearCopiaRespaldo)."
    )
    sh.Range("A2").WrapText = True
    sh.Rows(2).RowHeight = 48

    headers = ["Método", "Enfoque", "Uso en CO / NIIF Pymes", "En ADMIX FREE", "Ejemplo CMV"]
    for col, h in enumerate(headers, 1):
        cell = sh.Cells(4, col)
        cell.Value = h
        cell.Font.Bold = True
        cell.Font.Color = 0xFFFFFF
        cell.Interior.Color = navy

    rows = [
        (
            "Promedio ponderado",
            "Cada compra actualiza el VU del saldo (costo total / unidades).",
            "Muy usado; política consistente de la entidad.",
            "OPERATIVO — calcula salidas y stock valorado",
            "Ver ejemplo numérico abajo",
        ),
        (
            "PEPS (FIFO)",
            "Salidas consumen primero las capas/lotes más antiguas.",
            "Permitido bajo NIIF Pymes si es política.",
            "Concepto — practicar en formato Kardex Contabilizalo",
            "CMV suele diferir del promedio",
        ),
        (
            "Identificación específica",
            "Se asigna el costo real de cada unidad/lote único.",
            "Ítems de alto valor o únicos (p. ej. maquinaria).",
            "Concepto — fuera del alcance de macros FREE",
            "CMV = costo exacto del ítem vendido",
        ),
        (
            "UEPS (LIFO)",
            "Salidas consumen primero las capas más recientes.",
            "No alineado a NIIF; legado PCGA / no recomendado.",
            "No implementado — solo aviso educativo",
            "No usar como política NIIF",
        ),
    ]
    for i, row in enumerate(rows, 5):
        for col, val in enumerate(row, 1):
            sh.Cells(i, col).Value = val
            sh.Cells(i, col).WrapText = True
            if i % 2 == 0:
                sh.Cells(i, col).Interior.Color = soft

    sh.Range("A10").Value = "Ejemplo numérico (mismas compras, una venta)"
    sh.Range("A10").Font.Bold = True
    sh.Range("A11").Value = (
        "Compras: 10 ud × $1.000 + 10 ud × $1.400. Venta: 10 ud. "
        "Promedio: VU = (10.000+14.000)/20 = $1.200 → CMV = $12.000; inventario = $12.000. "
        "PEPS: CMV = 10 × $1.000 = $10.000; inventario = 10 × $1.400 = $14.000."
    )
    sh.Range("A11:G11").Merge()
    sh.Range("A11").WrapText = True
    sh.Rows(11).RowHeight = 48

    sh.Range("A13").Value = "Cómo declarar el método"
    sh.Range("A13").Font.Bold = True
    sh.Range("A14").Value = (
        "En METODOS_COSTO!B19 (nombre METODO_COSTO) elige PROMEDIO, PEPS, ESPECIFICO o UEPS. "
        "Si eliges algo distinto de PROMEDIO, ADMIX avisa una vez y sigue calculando con promedio. "
        f"Kardex PEPS: {KARDEX_URL}"
    )
    sh.Range("A14:G14").Merge()
    sh.Range("A14").WrapText = True
    sh.Rows(14).RowHeight = 48

    sh.Range("A16").Value = "Disclaimer"
    sh.Range("A16").Font.Bold = True
    sh.Range("A17").Value = (
        "Uso extracontable / pedagógico. El asiento de CMV y la factura electrónica con CUFE "
        "se gestionan en el sistema oficial / DIAN. "
        "ADMIX PRO (compras, ventas, CxC/CxP) es de pago: solicítala por WhatsApp desde los botones PRO. "
        f"FREE: {LANDING_FREE_URL}"
    )
    sh.Range("A17:G17").Merge()
    sh.Range("A17").WrapText = True
    sh.Rows(17).RowHeight = 48

    sh.Range("A21").Value = "Respaldo"
    sh.Range("A21").Font.Bold = True
    sh.Range("A22").Value = (
        "Antes de cargas grandes o de cerrar el mes: Archivo → Guardar como, "
        "o ejecuta la macro crearCopiaRespaldo (Alt+F8). "
        "Guarda la copia fuera de la carpeta de trabajo."
    )
    sh.Range("A22:G22").Merge()
    sh.Range("A22").WrapText = True
    sh.Rows(22).RowHeight = 36

    sh.Range("A19").Value = "Método declarado (METODO_COSTO)"
    sh.Range("A19").Font.Bold = True
    sh.Range("B19").Value = "PROMEDIO"
    sh.Range("C19").Value = "Opciones: PROMEDIO | PEPS | ESPECIFICO | UEPS — solo PROMEDIO calcula en macros"
    try:
        dv = sh.Range("B19").Validation
        dv.Delete()
        dv.Add(Type=3, AlertStyle=1, Operator=1, Formula1="PROMEDIO,PEPS,ESPECIFICO,UEPS")
        dv.IgnoreBlank = True
        dv.InCellDropdown = True
    except Exception as e:
        print("  validation warn:", e)
    try:
        wb.Names.Add(Name="METODO_COSTO", RefersTo="=METODOS_COSTO!$B$19")
    except Exception:
        try:
            wb.Names("METODO_COSTO").RefersTo = "=METODOS_COSTO!$B$19"
        except Exception as e:
            print("  name METODO_COSTO warn:", e)

    # Mirror note on hidden config for developers
    try:
        cfg = wb.Sheets("config")
        cfg.Range("G1").Value = "Ver METODOS_COSTO!B19 (nombre METODO_COSTO)"
        cfg.Range("H1").Value = "PROMEDIO"
    except Exception:
        pass

    for col, w in enumerate([22, 42, 36, 42, 28], 1):
        sh.Columns(col).ColumnWidth = w

    # Prefer tab next to ADMIX. win32com: use positional Before/After (keywords drop args → new workbook!)
    try:
        wb.Sheets("METODOS_COSTO").Move(None, wb.Sheets("ADMIX"))
    except Exception as e:
        print("  move METODOS_COSTO warn:", e)

# OLE / Excel BGR colors (Contabilizalo)
CLR_NAVY = 0x5B3A0B  # #0B3A5B
CLR_SKY = 0xF8BD38  # #38BDF8
CLR_SOFT = 0xF0E8E2
CLR_WHITE = 0xFFFFFF
CLR_TEAL = 0x76760F


def ensure_icons() -> None:
    subprocess.check_call([sys.executable, str(GENERATE_ICONS)])


def _bmp(name: str) -> Path:
    return ICONS_DIR / f"{name}.bmp"


def _replace_picture(sh, shape, img: Path) -> None:
    left, top, width, height = float(shape.Left), float(shape.Top), float(shape.Width), float(shape.Height)
    shape.Delete()
    sh.Shapes.AddPicture(str(img), 0, -1, left, top, width, height)



def exit_design_mode(xl) -> None:
    """Reading/writing ActiveX .Object puts Excel in Design Mode; clicks die until exited.

    Must run before Save — Design Mode session state can leave the workbook unusable
    for end users (buttons appear dead; Workbook_Open / clicks never fire).
    """
    # Prefer dedicated bar (EN + localized Excel often still expose this English name).
    for bar_name in ("Exit Design Mode", "Salir del modo diseño"):
        try:
            ctrl = xl.CommandBars(bar_name).Controls(1)
            if int(getattr(ctrl, "State", 0) or 0) == 1:
                ctrl.Execute()
                print("  exited design mode via", bar_name)
            return
        except Exception:
            pass
    try:
        bar = xl.CommandBars("Control Toolbox")
        ctrl = bar.Controls(1)  # "Modo Diseño" / Design Mode, Id 1605
        if int(getattr(ctrl, "State", 0) or 0) == 1:
            ctrl.Execute()
            print("  exited design mode via Control Toolbox")
    except Exception as e:
        print("  exit design mode warn:", e)


def align_activex_names(sh) -> None:
    """DEPRECATED — do not call during build.

    Touching OLEFormat.Object enters Design Mode and historically desynced
    Object.Name (CommandButtonN) from Hoja7 *_Click handlers. Leave pristine
    ActiveX names from v1 alone.
    """
    print("  align_activex_names skipped (preserves click binding)")
    return


def restore_hoja7_click_handlers(wb) -> None:
    """DO NOT USE — rewriting Hoja7 destroys ActiveX click binding."""
    raise RuntimeError("restore_hoja7_click_handlers is disabled; keep original Hoja7")
    code = """Option Explicit

Private Sub btnAbreFrmTerceros_Click()
FrmTerceros.Show 0
End Sub

Private Sub btnAbreFrmTipoDocs_Click()
FrmTipoDoc.Show 0
End Sub

Private Sub btnAbrirFrmCompras_Click()
    FrmGestionCompras.Show
End Sub

Private Sub btnAbrirFrmDocumentos_Click()
    If Not MEDIADORES.hojaTieneInfo(HOJA_DOCUMENTOS) Then
        MsgBox "No hay información para mostrar, ingrese información nueva desde el formulario KARDEX", vbCritical
        Exit Sub
    End If
    FrmDocumentos.btnOption = "btnVer"
    FrmDocumentos.cbxTipoMov.Value = "TODOS"
    FrmDocumentos.Show
End Sub

Private Sub btnAbrirFrmInventarios_Click()
    FrmCardex.Show
End Sub

Private Sub btnAbrirFrmProductos_Click()
    FrmProd.Show 0
End Sub

Private Sub btnAbrirFrmVentas_Click()
    FrmGestionVentas.Show
End Sub

Private Sub btnMostrarFormInformes_Click()
    If Not MEDIADORES.hojaTieneInfo(HOJA_KARDEX) Then
        MsgBox "No hay información para mostrar, ingrese información nueva desde el formulario KARDEX", vbCritical
        Exit Sub
    End If
    Call REPORTES.llenarReporteCopia
    FrmExportarReportes.Show 0
End Sub

Private Sub btnVerInformeInteractivo_Click()
With ThisWorkbook.Sheets("CONT_INFORME_GENERAL")
    .Visible = xlSheetVisible
    .Activate
End With
End Sub

Private Sub CommandButton1_Click()
    MsgBox "Cuentas por cobrar: función PRO / curso completo.", vbInformation, "ADMIX"
    Call MEDIADORES.esVersionPRO
End Sub

Private Sub CommandButton3_Click()
    MsgBox "Configuración avanzada / PRO: ver curso Contabilizalo.", vbInformation, "ADMIX"
    Call MEDIADORES.esVersionPRO
End Sub

Private Sub CommandButton5_Click()
    MsgBox "Cuentas por pagar: función PRO / curso completo.", vbInformation, "ADMIX"
    Call MEDIADORES.esVersionPRO
End Sub
"""
    set_module_code(wb.VBProject, "Hoja7", code)


def _restore_activex_event_names(sh) -> None:
    align_activex_names(sh)


def sync_hoja7_click_handlers(wb) -> None:
    """DO NOT USE — rewriting Hoja7 destroys ActiveX click binding."""
    raise RuntimeError("sync_hoja7_click_handlers is disabled; keep original Hoja7")
    sh = wb.Sheets("ADMIX")
    bodies = {
        "btnAbrirFrmInventarios": "    FrmCardex.Show",
        "btnAbrirFrmCompras": "    FrmGestionCompras.Show",
        "btnAbrirFrmVentas": "    FrmGestionVentas.Show",
        "btnAbrirFrmProductos": "    FrmProd.Show 0",
        "btnMostrarFormInformes": (
            "    If Not MEDIADORES.hojaTieneInfo(HOJA_KARDEX) Then\n"
            '        MsgBox "No hay información para mostrar, ingrese información nueva desde el formulario KARDEX", vbCritical\n'
            "        Exit Sub\n"
            "    End If\n"
            "    Call REPORTES.llenarReporteCopia\n"
            "    FrmExportarReportes.Show 0"
        ),
        "btnVerInformeInteractivo": (
            '    With ThisWorkbook.Sheets("CONT_INFORME_GENERAL")\n'
            "        .Visible = xlSheetVisible\n"
            "        .Activate\n"
            "    End With"
        ),
        "btnAbrirFrmDocumentos": (
            "    If Not MEDIADORES.hojaTieneInfo(HOJA_DOCUMENTOS) Then\n"
            '        MsgBox "No hay información para mostrar, ingrese información nueva desde el formulario KARDEX", vbCritical\n'
            "        Exit Sub\n"
            "    End If\n"
            '    FrmDocumentos.btnOption = "btnVer"\n'
            '    FrmDocumentos.cbxTipoMov.Value = "TODOS"\n'
            "    FrmDocumentos.Show"
        ),
        "btnAbreFrmTerceros": "    FrmTerceros.Show 0",
        "btnAbreFrmTipoDocs": "    FrmTipoDoc.Show 0",
        "CommandButton3": (
            '    MsgBox "Configuración avanzada / PRO: ver curso Contabilizalo.", vbInformation, "ADMIX"\n'
            "    Call MEDIADORES.esVersionPRO"
        ),
        "CommandButton1": (
            '    MsgBox "Cuentas por cobrar: función PRO / curso completo.", vbInformation, "ADMIX"\n'
            "    Call MEDIADORES.esVersionPRO"
        ),
        "CommandButton5": (
            '    MsgBox "Cuentas por pagar: función PRO / curso completo.", vbInformation, "ADMIX"\n'
            "    Call MEDIADORES.esVersionPRO"
        ),
    }

    lines = ["Option Explicit", ""]
    for i in range(1, sh.OLEObjects().Count + 1):
        ole = sh.OLEObjects(i)
        try:
            ole_name = str(ole.Name)
            obj_name = str(ole.Object.Name)
        except Exception as e:
            print("  sync skip ole", i, e)
            continue
        body = bodies.get(ole_name)
        if not body:
            print("  sync no body for", ole_name)
            continue
        print(f"  sync Click {obj_name} <= {ole_name}")
        lines.append(f"Private Sub {obj_name}_Click()")
        lines.extend(body.split("\n"))
        lines.append("End Sub")
        lines.append("")

    set_module_code(wb.VBProject, "Hoja7", "\n".join(lines) + "\n")


def _style_ole_button(btn, *, back, fore, caption, font_size: int, picture_pos: int) -> None:
    try:
        if caption is not None:
            btn.Caption = caption
        btn.BackColor = back
        btn.ForeColor = fore
        btn.Font.Name = "Arial"
        btn.Font.Size = font_size
        btn.Font.Bold = True
        btn.PicturePosition = picture_pos
        btn.TakeFocusOnClick = False
    except Exception as e:
        print("  ole style warn:", e)


def _apply_ole_pictures_via_vba(wb, mapping: dict) -> None:
    """LoadPicture(BMP) — compatible across Excel versions for ActiveX buttons."""
    vb = wb.VBProject
    lines = [
        'Attribute VB_Name = "CONT_TmpDashPics"',
        "Option Explicit",
        "Public Sub Apply()",
        "    On Error Resume Next",
    ]
    for ole_name, path in mapping.items():
        pth = str(path.resolve()).replace('"', '""')
        lines.append(
            f'    Sheets("ADMIX").OLEObjects("{ole_name}").Object.Picture = LoadPicture("{pth}")'
        )
    lines += ["End Sub", ""]
    code = "\n".join(lines)
    names = {vb.VBComponents.Item(i).Name for i in range(1, vb.VBComponents.Count + 1)}
    if "CONT_TmpDashPics" in names:
        vb.VBComponents.Remove(vb.VBComponents("CONT_TmpDashPics"))
    comp = vb.VBComponents.Add(1)
    comp.Name = "CONT_TmpDashPics"
    set_module_code(vb, "CONT_TmpDashPics", code)
    try:
        wb.Application.Run("CONT_TmpDashPics.Apply")
    finally:
        try:
            vb.VBComponents.Remove(vb.VBComponents("CONT_TmpDashPics"))
        except Exception:
            pass


def refresh_dashboard(wb) -> None:
    """Visual polish without touching ActiveX (preserves Click event binding)."""
    ensure_icons()
    sh = wb.Sheets("ADMIX")
    try:
        sh.Unprotect()
    except Exception:
        pass

    rail_bmps = [
        _bmp("rail_help"),
        _bmp("rail_productos"),
        _bmp("rail_terceros"),
        _bmp("rail_tipos"),
        _bmp("rail_entrada"),
        _bmp("rail_salida"),
        _bmp("rail_dev_e"),
        _bmp("rail_dev_s"),
        _bmp("rail_informe"),
        _bmp("rail_docs"),
        _bmp("rail_export"),
    ]
    pics_meta = []
    for i in range(1, sh.Shapes.Count + 1):
        s = sh.Shapes.Item(i)
        if int(s.Type) != 13:
            continue
        pics_meta.append(
            {
                "name": s.Name,
                "left": float(s.Left),
                "top": float(s.Top),
                "width": float(s.Width),
                "height": float(s.Height),
            }
        )

    jobs = []
    rail = sorted([p for p in pics_meta if 18 < p["width"] < 28], key=lambda p: p["top"])
    for meta, bmp in zip(rail, rail_bmps):
        if bmp.exists():
            jobs.append((meta, bmp))
    for meta in [p for p in pics_meta if p["width"] > 80]:
        if _bmp("logo").exists():
            jobs.append((meta, _bmp("logo")))
    for meta in [p for p in pics_meta if p["width"] < 15]:
        if _bmp("rail_dot").exists():
            jobs.append((meta, _bmp("rail_dot")))
    for meta in [p for p in pics_meta if 28 <= p["width"] <= 80]:
        if _bmp("badge_version").exists():
            jobs.append((meta, _bmp("badge_version")))

    done = set()
    for meta, img in jobs:
        if meta["name"] in done:
            continue
        done.add(meta["name"])
        try:
            _replace_picture(sh, sh.Shapes.Item(meta["name"]), img)
        except Exception as e:
            print("  pic skip:", meta["name"], e)

    text_updates = {
        "Cómo desbloquear la herramienta": "Cómo habilitar macros / desbloquear VBA",
        "Cómo habilitar macros / desbloquear VBA": "Cómo habilitar macros / desbloquear VBA",
        "¿Hay nuevas versiones?": f"ADMIX FREE v{APP_VERSION} · Contabilizalo",
        "ADMIX FREE v2.1.0 · Contabilizalo": f"ADMIX FREE v{APP_VERSION} · Contabilizalo",
        "COMO MANEJAR LA HERRAMIENTA": "CÓMO USAR ADMIX",
        "CÓMO MANEJAR LA HERRAMIENTA": "CÓMO USAR ADMIX",
        "INFORMACIÓN GENERAL": f"INFORMACIÓN · v{APP_VERSION}",
        "INFORMACIÓN GENERAL · v2.1": f"INFORMACIÓN · v{APP_VERSION}",
        "INFORMACIÓN GENERAL · v2.1.0": f"INFORMACIÓN · v{APP_VERSION}",
        f"INFORMACIÓN GENERAL · v{APP_VERSION}": f"INFORMACIÓN · v{APP_VERSION}",
        "Leer reporte de inventario": "Ver reporte de inventario",
        "Ver reporte de inventario": "Ver reporte de inventario",
        "Ver curso introducción a inventarios": "Métodos de costo (hoja METODOS_COSTO)",
        "Curso inventarios + hoja METODOS_COSTO": "Métodos de costo (hoja METODOS_COSTO)",
    }
    for i in range(1, sh.Shapes.Count + 1):
        s = sh.Shapes.Item(i)
        if int(s.Type) != 17:
            continue
        try:
            raw = s.TextFrame2.TextRange.Text
        except Exception:
            continue
        key = raw.strip().replace("\r", "").replace("\n", "")
        target = text_updates.get(key)
        if target:
            try:
                s.TextFrame2.TextRange.Text = target
                key = target
            except Exception as e:
                print("  text skip:", key, e)
        try:
            if key.startswith("CÓMO USAR") or key.startswith("INFORMACIÓN"):
                s.Fill.Visible = True
                s.Fill.Solid()
                s.Fill.ForeColor.RGB = CLR_NAVY
                s.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = CLR_WHITE
                s.TextFrame2.TextRange.Font.Bold = True
            elif "Métodos de costo" in key or "METODOS_COSTO" in key:
                s.Fill.Visible = True
                s.Fill.Solid()
                s.Fill.ForeColor.RGB = CLR_SKY
                s.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = CLR_NAVY
                s.TextFrame2.TextRange.Font.Bold = True
            elif key.startswith("Curso") or key.startswith("Aprende") or key.startswith("ADMIX FREE"):
                s.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = CLR_NAVY
        except Exception as e:
            print("  fill skip:", key[:30], e)

    # Pictures above ActiveX steal clicks — send pics back, buttons front.
    msoBringToFront, msoSendToBack = 0, 1
    for i in range(1, sh.Shapes.Count + 1):
        s = sh.Shapes.Item(i)
        if int(s.Type) == 13:
            try:
                s.ZOrder(msoSendToBack)
            except Exception:
                pass
    for i in range(1, sh.Shapes.Count + 1):
        s = sh.Shapes.Item(i)
        if int(s.Type) == 12:
            try:
                s.ZOrder(msoBringToFront)
            except Exception:
                pass
    # Keep logo clear of ActiveX hit-boxes (Inventarios ends ~y=120; docs row ~y=209).
    for i in range(1, sh.Shapes.Count + 1):
        s = sh.Shapes.Item(i)
        if int(s.Type) == 13 and float(s.Width) > 80:
            s.Left, s.Top, s.Width, s.Height = 400, 250, 110, 50
            try:
                s.ZOrder(msoSendToBack)
            except Exception:
                pass


def update_branding(wb) -> None:
    try:
        wb.BuiltinDocumentProperties("Title").Value = f"ADMIX FREE V{APP_VERSION} — Contabilizalo"
        wb.BuiltinDocumentProperties("Subject").Value = (
            "Control de inventarios con macros (kardex, promedio ponderado, métodos Colombia)"
        )
        wb.BuiltinDocumentProperties("Company").Value = "Contabilizalo.com"
        wb.BuiltinDocumentProperties("Keywords").Value = (
            "ADMIX, inventarios, kardex, promedio ponderado, PEPS, excel, macros, Contabilizalo"
        )
        wb.BuiltinDocumentProperties("Comments").Value = (
            f"ADMIX FREE {APP_VERSION} — plantilla de control de inventarios. "
            "Motor de costo: promedio ponderado. Hoja METODOS_COSTO alinea conceptos Colombia. "
            "No es facturación electrónica DIAN."
        )
    except Exception as e:
        print("props warn:", e)


PRISTINE_UNLOCK = ROOT / "tmp" / "admix-v1" / "ADMIX_PRISTINE_UNLOCK.xlsm"
MANGLED_TMP = ROOT / "tmp" / "admix-v1" / "_admix_excel_save_mangled.xlsm"


def build_pristine_unlock() -> Path:
    """DPx-unlock + strip sheetProtection WITHOUT opening in Excel (keeps ActiveX names)."""
    if not SRC_V1.exists():
        raise SystemExit(f"Missing source: {SRC_V1}")

    def mutate(tmpdir: Path) -> None:
        vba_path = tmpdir / "xl" / "vbaProject.bin"
        data = bytearray(vba_path.read_bytes())
        for marker in (b"DPB=", b"CMG=", b"GC="):
            idx = data.find(marker)
            if idx >= 0:
                data[idx + 2] = ord("x")
        vba_path.write_bytes(data)
        strip_sheet_drawing_protection(tmpdir)

    _rewrite_xlsm(SRC_V1, PRISTINE_UNLOCK, mutate)
    # Working copy Excel will open/patch (same bytes as pristine at start).
    shutil.copy2(PRISTINE_UNLOCK, UNLOCKED)
    return PRISTINE_UNLOCK


def _xml_esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def _inline_cell(ref: str, text: str) -> str:
    return (
        f'<c r="{ref}" t="inlineStr"><is><t>{_xml_esc(text)}</t></is></c>'
    )


def build_metodos_sheet_xml() -> bytes:
    """METODOS_COSTO with inlineStr + example (no sharedStrings; Excel-safe merge)."""
    rows_data = [
        (
            1,
            [
                (
                    "A1",
                    f"ADMIX FREE {APP_VERSION} · Métodos de costo (Colombia / NIIF Pymes)",
                )
            ],
        ),
        (
            2,
            [
                (
                    "A2",
                    "ADMIX FREE 2.0.0 — control extracontable para pyme. "
                    "Motor: promedio ponderado. PEPS/específico/UEPS = concepto educativo. "
                    "No es ERP ni factura electrónica DIAN (sin CUFE). "
                    "Hasta ~5.000 movimientos; respaldo: Alt+F8 → crearCopiaRespaldo.",
                )
            ],
        ),
        (
            4,
            [
                ("A4", "Método"),
                ("B4", "Enfoque"),
                ("C4", "Uso en CO / NIIF Pymes"),
                ("D4", "En ADMIX FREE"),
            ],
        ),
        (
            5,
            [
                ("A5", "Promedio ponderado"),
                ("B5", "VU = costo total ÷ unidades del saldo"),
                ("C5", "Muy usado; política de la entidad"),
                ("D5", "OPERATIVO — calcula salidas"),
            ],
        ),
        (
            6,
            [
                ("A6", "PEPS (FIFO)"),
                ("B6", "Sale primero lo más antiguo"),
                ("C6", "Permitido / frecuente"),
                ("D6", "Concepto — formato Kardex Contabilizalo"),
            ],
        ),
        (
            7,
            [
                ("A7", "Identificación específica"),
                ("B7", "Costo por ítem identificable"),
                ("C7", "Cuando hay trazabilidad unitaria"),
                ("D7", "Concepto (fuera de macros FREE)"),
            ],
        ),
        (
            8,
            [
                ("A8", "UEPS (LIFO)"),
                ("B8", "Sale primero lo más reciente"),
                ("C8", "No alineado a NIIF"),
                ("D8", "No implementado"),
            ],
        ),
        (10, [("A10", "Ejemplo numérico rápido (promedio vs PEPS)")]),
        (
            11,
            [
                ("A11", "Movimiento"),
                ("B11", "Cant."),
                ("C11", "Costo unit."),
                ("D11", "Promedio (VU)"),
                ("E11", "PEPS (salida)"),
            ],
        ),
        (
            12,
            [
                ("A12", "Compra 1"),
                ("B12", "10"),
                ("C12", "1000"),
                ("D12", "1000"),
                ("E12", "—"),
            ],
        ),
        (
            13,
            [
                ("A13", "Compra 2"),
                ("B13", "10"),
                ("C13", "1200"),
                ("D13", "1100"),
                ("E13", "—"),
            ],
        ),
        (
            14,
            [
                ("A14", "Salida 8 und."),
                ("B14", "8"),
                ("C14", "—"),
                ("D14", "8×1100 = 8800"),
                ("E14", "8×1000 = 8000"),
            ],
        ),
        (
            16,
            [
                (
                    "A16",
                    "En ADMIX FREE las salidas usan siempre el promedio (ModCosto). "
                    f"Para practicar PEPS descarga el Kardex: {KARDEX_URL}",
                )
            ],
        ),
        (18, [("A18", "Política declarada (nombre METODO_COSTO → celda B19)")]),
        (19, [("A19", "METODO_COSTO"), ("B19", "PROMEDIO")]),
        (
            20,
            [
                (
                    "A20",
                    "Valores válidos: PROMEDIO | PEPS | ESPECIFICO | UEPS. "
                    "Si declares ≠ PROMEDIO, ADMIX avisa una vez y sigue con promedio.",
                )
            ],
        ),
        (
            22,
            [
                (
                    "A22",
                    "ADMIX PRO (compras, ventas, CxC/CxP) es de pago: "
                    "solicítala por WhatsApp desde los botones PRO del panel. "
                    f"FREE gratis: {LANDING_FREE_URL}",
                )
            ],
        ),
        (
            23,
            [
                (
                    "A23",
                    "Respaldo: Archivo → Guardar como, o macro crearCopiaRespaldo. "
                    "Guarda la copia fuera de la carpeta de trabajo.",
                )
            ],
        ),
    ]
    cols = (
        '<cols>'
        '<col min="1" max="1" width="28" customWidth="1"/>'
        '<col min="2" max="2" width="36" customWidth="1"/>'
        '<col min="3" max="3" width="28" customWidth="1"/>'
        '<col min="4" max="4" width="36" customWidth="1"/>'
        '<col min="5" max="5" width="22" customWidth="1"/>'
        "</cols>"
    )
    sheet_rows = []
    for r, cells in rows_data:
        inner = "".join(_inline_cell(ref, txt) for ref, txt in cells)
        ht = ' ht="36" customHeight="1"' if r in (2, 16, 20, 22, 23) else ""
        sheet_rows.append(f'<row r="{r}"{ht}>{inner}</row>')
    xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        '<sheetFormatPr defaultRowHeight="16"/>'
        + cols
        + "<sheetData>"
        + "".join(sheet_rows)
        + "</sheetData></worksheet>"
    )
    return xml.encode("utf-8")


def _panel_text_map() -> dict[str, str]:
    return {
        "Cómo desbloquear la herramienta": "Cómo habilitar macros / desbloquear VBA",
        "Crear productos": "Crear productos",
        "Crear terceros (Clientes - Proveedores)": "Crear terceros (clientes / proveedores)",
        "Crear tipos documentales": "Crear tipos documentales",
        "Registro de entradas": "Registro de entradas",
        "Registro de salidas": "Registro de salidas",
        "Registro de devoluciones en entradas": "Devoluciones en entradas",
        "Registro de devoluciones en salida": "Devoluciones en salidas",
        "Leer reporte de inventario": "Ver reporte de inventario",
        "Modificar documentos": "Modificar documentos",
        "Exportar terceros - kardex - documentos": "Exportar terceros / kardex / documentos",
        "COMO MANEJAR LA HERRAMIENTA": "CÓMO USAR ADMIX",
        "CÓMO MANEJAR LA HERRAMIENTA": "CÓMO USAR ADMIX",
        "INFORMACIÓN GENERAL": f"INFORMACIÓN · v{APP_VERSION}",
        "¿Hay nuevas versiones?": f"ADMIX FREE v{APP_VERSION} · Contabilizalo",
        "Curso de Excel VBA + Macros": "Curso Excel VBA + macros",
        "Aprende a crear esta plantilla desde cero": "Aprende a crear esta plantilla desde cero",
        "Ver curso introducción a inventarios": "Métodos de costo (hoja METODOS_COSTO)",
    }


def _rewrite_drawing_texts(drawing_xml: str) -> str:
    import re

    mapping = _panel_text_map()

    def repl(m: re.Match) -> str:
        old = m.group(1)
        new = mapping.get(old, old)
        return f"<a:t>{_xml_esc(new)}</a:t>"

    return re.sub(r"<a:t>([^<]*)</a:t>", repl, drawing_xml)


def _tint_header_fills(drawing_xml: str) -> str:
    """Swap scheme fills on known header text boxes for Contabilizalo navy/sky."""
    import re

    navy_fill = '<a:solidFill><a:srgbClr val="0B3A5B"/></a:solidFill>'
    sky_fill = '<a:solidFill><a:srgbClr val="38BDF8"/></a:solidFill>'
    markers = {
        "CÓMO USAR ADMIX": navy_fill,
        "COMO MANEJAR LA HERRAMIENTA": navy_fill,  # pre-rename safety
        f"INFORMACIÓN · v{APP_VERSION}": navy_fill,
        "INFORMACIÓN GENERAL": navy_fill,
        "Métodos de costo (hoja METODOS_COSTO)": sky_fill,
        "Ver curso introducción a inventarios": sky_fill,
        f"ADMIX FREE v{APP_VERSION} · Contabilizalo": sky_fill,
        "¿Hay nuevas versiones?": sky_fill,
    }
    for needle, fill in markers.items():
        i = drawing_xml.find(f"<a:t>{needle}</a:t>")
        if i < 0:
            continue
        start = drawing_xml.rfind("<xdr:twoCellAnchor", 0, i)
        end = drawing_xml.find("</xdr:twoCellAnchor>", i)
        if start < 0 or end < 0:
            continue
        anchor = drawing_xml[start:end]
        anchor2, n = re.subn(
            r"<a:solidFill><a:schemeClr[^<]*(?:<[^<]+>)?</a:schemeClr></a:solidFill>",
            fill,
            anchor,
            count=1,
        )
        if n == 0:
            anchor2, n = re.subn(
                r"<a:solidFill>.*?</a:solidFill>",
                fill,
                anchor,
                count=1,
                flags=re.S,
            )
        if n:
            drawing_xml = drawing_xml[:start] + anchor2 + drawing_xml[end:]
    return drawing_xml


def _set_pic_embed_by_name(drawing_xml: str, pic_name: str, rid: str) -> str:
    import re

    pattern = re.compile(
        rf'(<xdr:pic>\s*<xdr:nvPicPr>\s*<xdr:cNvPr[^>]*name="{re.escape(pic_name)}".*?'
        rf'r:embed=")rId\d+(")',
        re.S,
    )
    return pattern.sub(rf"\1{rid}\2", drawing_xml, count=1)


def _png_bytes(icon_stem: str) -> bytes:
    path = ICONS_DIR / f"{icon_stem}.png"
    if not path.exists():
        raise FileNotFoundError(path)
    return path.read_bytes()


def _badge_png_with_version() -> bytes:
    """Overwrite badge text with current APP_VERSION."""
    from PIL import Image, ImageDraw, ImageFont

    ensure_icons()
    w, h = 160, 28
    navy, sky = (11, 58, 91), (56, 189, 248)
    im = Image.new("RGB", (w, h), navy)
    d = ImageDraw.Draw(im)
    try:
        font = ImageFont.truetype("arialbd.ttf", 12)
    except OSError:
        font = ImageFont.load_default()
    d.text((10, 7), f"FREE  v{APP_VERSION}", fill=sky, font=font)
    import io

    buf = io.BytesIO()
    im.save(buf, format="PNG")
    return buf.getvalue()


def polish_admix_panel_zip(xlsm_path: Path) -> None:
    """Panel chrome polish (ZIP-only). Icons: keep original v1 media (user preference).

    Safe hyperlink target updates on drawing1.xml.rels + badge de versión en sharedStrings.
    """
    tmp_out = xlsm_path.with_suffix(".polish.tmp.xlsm")
    if tmp_out.exists():
        tmp_out.unlink()

    with zipfile.ZipFile(xlsm_path, "r") as zin, zipfile.ZipFile(tmp_out, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            name = info.filename
            data = zin.read(name)
            if name == "xl/drawings/_rels/drawing1.xml.rels":
                rels = data.decode("utf-8")
                wa = _xml_esc(VERSION_PRO_URL)
                landing = _xml_esc(LANDING_FREE_URL)
                # Botón PRO / «nuevas versiones» → WhatsApp
                for old in (
                    "https://contabilizalo.com/apps/plantilla-excel-inventarios-pro",
                ):
                    rels = rels.replace(old, wa)
                # Enlaces FREE legacy (YouTube / artículos) → landing /admix
                for old in (
                    "https://contabilizalo.com/plantilla-admix-inventarios-excel-gratis",
                    "https://contabilizalo.com/descarga-gratis-plantilla-excel-avanzada-control-inventario",
                ):
                    rels = rels.replace(old, landing)
                data = rels.encode("utf-8")
            elif name == "xl/sharedStrings.xml":
                ss = data.decode("utf-8")
                # Badge del panel ADMIX (shared string #75 en el linaje v1)
                badge = f"FREE VERSIÓN {APP_VERSION}"
                for old in (
                    "FREE VERSIÓN 1.0.0",
                    "FREE VERSION 1.0.0",
                    "FREE VERSIÓN 2.1.0",
                    "FREE VERSION 2.1.0",
                    f"FREE VERSION {APP_VERSION}",
                ):
                    ss = ss.replace(old, badge)
                data = ss.encode("utf-8")
            zout.writestr(info, data)

    tmp_out.replace(xlsm_path)
    print("  panel icons: original v1 (no media swap)")


def polish_informe_zip(xlsm_path: Path) -> None:
    """Hide blank title overlays on CONT_INFORME_GENERAL without opening Excel."""
    import re

    tmp_out = xlsm_path.with_suffix(".informe-polish.tmp.xlsm")
    if tmp_out.exists():
        tmp_out.unlink()

    changed = 0
    with zipfile.ZipFile(xlsm_path, "r") as zin, zipfile.ZipFile(tmp_out, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            if info.filename == "xl/drawings/drawing2.xml":
                text = data.decode("utf-8")

                def hide_named(m: re.Match) -> str:
                    nonlocal changed
                    tag = m.group(0)
                    if 'hidden="1"' in tag:
                        return tag
                    changed += 1
                    return tag[:-1] + ' hidden="1">'

                text2 = re.sub(
                    r'<xdr:cNvPr\b[^>]*\bname="Título 1"[^>]*>',
                    hide_named,
                    text,
                    count=1,
                )
                text2 = re.sub(
                    r'<xdr:cNvPr\b[^>]*\bname="Subtítulo 2"[^>]*>',
                    hide_named,
                    text2,
                    count=1,
                )
                data = text2.encode("utf-8")
            zout.writestr(info, data)

    tmp_out.replace(xlsm_path)
    print(f"  informe overlays hidden via ZIP ({changed})")


def publish_preserving_activex(pristine: Path, mangled_saved: Path) -> None:
    """Excel Save rewrites ActiveX persistence and renames Object.Name → CommandButtonN,
    which disconnects Hoja7 btn*_Click handlers. Publish by keeping pristine ActiveX/VML
    and injecting only the patched vbaProject.bin (+ a self-contained METODOS sheet).
    """
    OUT_XLSM.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(mangled_saved) as zm:
        patched_vba = zm.read("xl/vbaProject.bin")

    if OUT_XLSM.exists():
        try:
            OUT_XLSM.unlink()
        except PermissionError:
            pass

    with zipfile.ZipFile(pristine) as zp, zipfile.ZipFile(OUT_XLSM, "w", zipfile.ZIP_DEFLATED) as zo:
        for info in zp.infolist():
            data = zp.read(info.filename)
            if info.filename == "xl/vbaProject.bin":
                data = patched_vba
            elif info.filename == "xl/workbook.xml":
                wb_xml = data.decode("utf-8")
                if 'name="METODOS_COSTO"' not in wb_xml:
                    wb_xml = wb_xml.replace(
                        "</sheets>",
                        '<sheet name="METODOS_COSTO" sheetId="10" r:id="rId22"/></sheets>',
                        1,
                    )
                if 'name="METODO_COSTO"' not in wb_xml:
                    wb_xml = wb_xml.replace(
                        "</definedNames>",
                        '<definedName name="METODO_COSTO">METODOS_COSTO!$B$19</definedName></definedNames>',
                        1,
                    )
                data = wb_xml.encode("utf-8")
            elif info.filename == "xl/_rels/workbook.xml.rels":
                rels = data.decode("utf-8")
                if 'Id="rId22"' not in rels:
                    rels = rels.replace(
                        "</Relationships>",
                        '<Relationship Id="rId22" '
                        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" '
                        'Target="worksheets/sheet9.xml"/></Relationships>',
                        1,
                    )
                data = rels.encode("utf-8")
            elif info.filename == "[Content_Types].xml":
                ct = data.decode("utf-8")
                if "/xl/worksheets/sheet9.xml" not in ct:
                    ct = ct.replace(
                        "</Types>",
                        '<Override PartName="/xl/worksheets/sheet9.xml" '
                        'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
                        "</Types>",
                        1,
                    )
                data = ct.encode("utf-8")
            zo.writestr(info, data)
        zo.writestr("xl/worksheets/sheet9.xml", build_metodos_sheet_xml())

    print("saved xlsm (ActiveX-preserved)", OUT_XLSM, OUT_XLSM.stat().st_size)
    print("polishing ADMIX panel via ZIP (no Excel ActiveX rewrite)...")
    polish_admix_panel_zip(OUT_XLSM)
    print("polishing informe overlays via ZIP...")
    polish_informe_zip(OUT_XLSM)
    print("locking VBA project (macros OK, código oculto)...")
    lock_xlsm_file(OUT_XLSM, vba_password())

    if OUT_ZIP.exists():
        OUT_ZIP.unlink()
    with zipfile.ZipFile(OUT_ZIP, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.write(OUT_XLSM, "ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm")
        if PDF_INSTRUCTIVO.exists():
            zf.write(PDF_INSTRUCTIVO, PDF_INSTRUCTIVO.name)
        if PDF_TALLER.exists():
            zf.write(PDF_TALLER, PDF_TALLER.name)
        readme = (
            f"ADMIX FREE V{APP_VERSION} — Contabilizalo.com\n"
            "=====================================\n"
            "1. Extrae este ZIP.\n"
            "2. Abre ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm en Excel (Windows).\n"
            "3. Habilita macros (Habilitar contenido).\n"
            "4. Primeros 15 min: productos → terceros → entrada → salida → Exportar / Informe.\n"
            "5. Hoja METODOS_COSTO: motor = promedio ponderado; PEPS/UEPS = concepto.\n"
            "6. Respaldo: Alt+F8 → crearCopiaRespaldo (o Archivo → Guardar como).\n"
            "7. Botones PRO (compras/ventas/CxC/CxP): lista de espera en "
            f"{LANDING_FREE_URL}#lista-pro\n"
            f"8. Guía web: {LANDING_FREE_URL}\n"
            "\n"
            "El proyecto VBA está protegido: puedes usar la plantilla; el código no es editable.\n"
            "\n"
            "Aviso: control extracontable de inventarios. "
            "No es ERP ni facturación electrónica con CUFE.\n"
        )
        zf.writestr("LEEME_ADMIX_V2.txt", readme)
    print("saved zip", OUT_ZIP, OUT_ZIP.stat().st_size)


def verify_activex_names(path: Path) -> None:
    xl = get_excel()
    wb = find_or_open(xl, path)
    sh = wb.Sheets("ADMIX")
    bad = []
    for i in range(1, sh.OLEObjects().Count + 1):
        o = sh.OLEObjects(i)
        try:
            obj = o.Object.Name
        except Exception as e:
            bad.append((o.Name, f"ERR {e}"))
            continue
        if o.Name != obj:
            bad.append((o.Name, obj))
        else:
            print(f"  OK {o.Name}")
    names = {wb.VBProject.VBComponents.Item(i).Name for i in range(1, wb.VBProject.VBComponents.Count + 1)}
    print("ModCosto", "ModCosto" in names)
    print("METODOS_COSTO", "METODOS_COSTO" in [wb.Sheets(i).Name for i in range(1, wb.Sheets.Count + 1)])
    try:
        wb.Application.Run("CONSTANTES.inicializar")
        print("inicializar OK")
    except Exception as e:
        print("inicializar FAIL", e)
    wb.Close(False)
    xl.Quit()
    if bad:
        raise SystemExit(f"ActiveX name mismatches (clicks will be dead): {bad}")


def main() -> None:
    """
    Critical publish rule (v2.1.3+):
    Excel Save/SaveCopyAs rewrites xl/activeX/*.bin and assigns Object.Name=CommandButtonN.
    Hoja7 still has btnAbrirFrmInventarios_Click → clicks do nothing.
    Never ship the workbook Excel saved; inject patched VBA into the pristine package.
    """
    pristine = build_pristine_unlock()
    print("pristine", pristine)
    xl = get_excel()
    wb = find_or_open(xl, UNLOCKED)
    print("workbook", wb.Name, "protection check...")
    vb = wb.VBProject
    if vb.Protection != 0:
        raise SystemExit(
            "VBProject still protected. Open ADMIX_UNLOCKED.xlsm, dismiss dialogs, "
            "ensure Trust access to VBA project object model is enabled."
        )
    print("components", vb.VBComponents.Count)

    print("patching MEDIADORES...")
    set_module_code(vb, "MEDIADORES", MEDIADORES)
    print("patching CONSTANTES...")
    set_module_code(vb, "CONSTANTES", CONSTANTES)
    print("ensuring ModCosto...")
    ensure_mod_costo(vb)
    print("patching FrmBuscarProductos...")
    patch_frm_buscar_productos(vb)
    print("patching FrmBuscarTerceros...")
    patch_frm_buscar_terceros(vb)
    print("patching Varios...")
    patch_varios(vb)
    print("patching ModDocumentos...")
    patch_mod_documentos(vb)
    print("guarding AdvancedFilter (empty sheets / header-only)...")
    patch_advanced_filter_guards(vb)
    print("patching REPORTES (export + informe)...")
    patch_reportes(vb)
    print("patching FrmProd / ClassTercero compat...")
    patch_frm_prod_compat(vb)
    patch_class_tercero_next_id(vb)
    print("delegating ProdMod / ClassProducto / ClassKardex → ModCosto...")
    patch_prod_mod_costo(vb)
    patch_class_producto_costo(vb)
    patch_class_kardex_costo(vb)
    print("integrity guards (stock / delete / PRO messages)...")
    patch_frm_cardex_stock_guard(vb)
    patch_class_producto_eliminar(vb)
    patch_hoja7_pro_messages(vb)
    print("hardening informe interactivo (Hoja8 + layout)...")
    patch_hoja8_informe(vb)
    restore_informe_layout(wb)

    # METODOS_COSTO is injected as inlineStr XML at publish time (Excel-created sheet
    # uses sharedStrings and breaks the package when merged into pristine).
    # Do NOT refresh_dashboard: shape edits make Excel rewrite ActiveX on Save.
    print("branding (document props only)...")
    update_branding(wb)

    hoja7_n = vb.VBComponents("Hoja7").CodeModule.CountOfLines
    tw_n = vb.VBComponents("ThisWorkbook").CodeModule.CountOfLines
    print(f"  Hoja7 lines={hoja7_n} ThisWorkbook lines={tw_n}")
    if hoja7_n < 40:
        raise SystemExit(f"Hoja7 looks wiped ({hoja7_n} lines) — abort publish")

    if MANGLED_TMP.exists():
        try:
            MANGLED_TMP.unlink()
        except PermissionError:
            pass
    print("Excel SaveCopyAs (ActiveX will be mangled in temp — expected)...")
    wb.SaveCopyAs(str(MANGLED_TMP.resolve()))
    wb.Close(False)
    try:
        xl.Quit()
    except Exception:
        pass

    print("publishing ActiveX-preserved package...")
    publish_preserving_activex(pristine, MANGLED_TMP)
    print("verifying Object.Name == Shape.Name on published file...")
    time.sleep(1.5)
    verify_activex_names(OUT_XLSM)
    print(f"OK ADMIX v{APP_VERSION}")


if __name__ == "__main__":
    main()
