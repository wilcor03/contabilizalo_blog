# -*- coding: utf-8 -*-
"""Documento soporte DIAN — apoyo en Excel.

Hojas:
- Registro: compras a no obligados, IVA, semana y control de CUDS.
- Fisico: plantilla imprimible solo para generación física (art. 1.5.2.6.1).
- NotaAjuste: nota de ajuste física (parágrafo 3 del mismo artículo).
- Semana: agrupa compras del mismo vendedor en la misma semana.
- Empresa: datos del adquirente y de la numeración autorizada.
- Instrucciones: uso y límites.

No genera XML, no calcula CUDS y no transmite a la DIAN.
"""
from __future__ import annotations

import json
from datetime import date, datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx"
POSTS = ROOT / "public" / "data" / "posts.json"

SLUG = "formato-documento-soporte-dian-excel"
POST_ID = "post-documento-soporte-dian-excel"
FILE_URL = "/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx"
GUIDE_URL = "/documento-soporte-dian"

NAVY, SKY, SKY_SOFT, SLATE, MUTED, LINE, WHITE, SOFT = (
    "0F2744",
    "0369A1",
    "E0F2FE",
    "334155",
    "64748B",
    "CBD5E1",
    "FFFFFF",
    "F8FAFC",
)
AMBER, AMBER_TXT, GREEN_BG = "FEF3C7", "92400E", "ECFDF5"

thin = Border(
    left=Side(style="thin", color=LINE),
    right=Side(style="thin", color=LINE),
    top=Side(style="thin", color=LINE),
    bottom=Side(style="thin", color=LINE),
)

REG_FIRST = 10
REG_LAST = 59


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def money(cell) -> None:
    cell.number_format = '"$"#,##0'


def bar(ws, row, a, b, text, bg=NAVY) -> None:
    ws.merge_cells(f"{a}{row}:{b}{row}")
    cell = ws[f"{a}{row}"]
    cell.value = text
    cell.font = font(10, True, WHITE)
    cell.fill = fill(bg)
    cell.alignment = Alignment(vertical="center", indent=1, wrap_text=True)


def note(ws, row, a, b, text, height=48) -> None:
    ws.merge_cells(f"{a}{row}:{b}{row}")
    cell = ws[f"{a}{row}"]
    cell.value = text
    cell.font = font(8, False, AMBER_TXT, True)
    cell.fill = fill(AMBER)
    cell.alignment = Alignment(wrap_text=True, vertical="center", indent=1)
    ws.row_dimensions[row].height = height


def label(ws, addr, text) -> None:
    ws[addr] = text
    ws[addr].font = font(8, True, MUTED)
    ws[addr].alignment = Alignment(vertical="center", wrap_text=True)


def input_cell(ws, addr, value=None, fmt=None) -> None:
    cell = ws[addr]
    if value is not None:
        cell.value = value
    cell.font = font(10)
    cell.fill = fill(SOFT)
    cell.border = thin
    cell.alignment = Alignment(vertical="center", wrap_text=True)
    if fmt:
        cell.number_format = fmt


def build_listas(wb: Workbook) -> None:
    ws = wb.active
    ws.title = "Listas"
    ws["A1"] = "Por operación"
    ws["A2"] = "Acumulado semanal"
    ws["A3"] = "Físico"
    ws["B1"] = "Pendiente"
    ws["B2"] = "Transmitido"
    ws["B3"] = "Validado"
    ws["B4"] = "Físico generado"
    ws["B5"] = "No aplica"
    ws["C1"] = 0
    ws["C2"] = 0.05
    ws["C3"] = 0.19
    for row in range(1, 4):
        ws[f"C{row}"].number_format = "0%"
    ws.sheet_state = "hidden"


def build_empresa(wb: Workbook) -> None:
    ws = wb.create_sheet("Empresa")
    ws.sheet_view.showGridLines = False
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 1
    for col, width in {"A": 3, "B": 34, "C": 42, "D": 28}.items():
        ws.column_dimensions[col].width = width

    bar(ws, 1, "B", "D", "ConTabilizalo.com  ·  Datos del adquirente  ·  v1.0")
    ws.merge_cells("B2:D2")
    ws["B2"] = "EMPRESA O PERSONA QUE COMPRA"
    ws["B2"].font = font(16, True, NAVY)
    note(
        ws,
        3,
        "B",
        "D",
        "Estos datos alimentan la plantilla física y la nota de ajuste. "
        "La numeración la autoriza la DIAN: pídela antes de la operación, "
        "también si el documento se genera en físico.",
        36,
    )

    fields = [
        (5, "Razón social o nombre", "Tu empresa o tu nombre"),
        (6, "NIT", "900.000.000-1"),
        (7, "Dirección", "Dirección"),
        (8, "Ciudad", "Ciudad"),
        (9, "Teléfono", "Teléfono"),
        (11, "Número de resolución o autorización", "Resolución DIAN"),
        (12, "Prefijo", ""),
        (13, "Numeración desde", 1),
        (14, "Numeración hasta", 1000),
        (15, "Vigencia desde", date(2026, 1, 1)),
        (16, "Vigencia hasta", date(2027, 12, 31)),
    ]
    bar(ws, 4, "B", "C", "ADQUIRENTE", SKY)
    for row, lab, val in fields:
        if row == 11:
            bar(ws, 10, "B", "C", "NUMERACIÓN AUTORIZADA DEL DOCUMENTO SOPORTE", SKY)
        label(ws, f"B{row}", lab)
        fmt = "YYYY-MM-DD" if row in (15, 16) else None
        input_cell(ws, f"C{row}", val, fmt)
        ws.row_dimensions[row].height = 20

    ws.merge_cells("B18:D20")
    ws["B18"] = (
        "Anotación: el consecutivo que uses en el documento tiene que estar dentro "
        "del rango y de la vigencia autorizados. Este libro no solicita la numeración "
        "ni consulta el servicio de la DIAN."
    )
    ws["B18"].font = font(9, False, SLATE)
    ws["B18"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[18].height = 22
    ws.oddHeader.left.text = "Contabilizalo.com"
    ws.print_title_rows = "1:2"
    ws.page_setup.orientation = "portrait"
    ws.page_margins = PageMargins(left=0.5, right=0.5, top=0.6, bottom=0.5)
    ws.sheet_properties.pageSetUpPr.fitToPage = True


def build_registro(wb: Workbook) -> None:
    ws = wb.create_sheet("Registro", 0)
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.page_setup.paperSize = ws.PAPERSIZE_TABLOID
    ws.page_margins = PageMargins(left=0.35, right=0.35, top=0.5, bottom=0.4)
    ws.freeze_panes = "A10"
    ws.auto_filter.ref = f"A9:O{REG_LAST}"
    ws.print_title_rows = "1:9"
    ws.page_setup.horizontalCentered = True

    widths = {
        "A": 13,
        "B": 24,
        "C": 16,
        "D": 28,
        "E": 15,
        "F": 11,
        "G": 13,
        "H": 14,
        "I": 13,
        "J": 12,
        "K": 18,
        "L": 16,
        "M": 22,
        "N": 16,
        "O": 28,
        "P": 8,
    }
    for col, width in widths.items():
        ws.column_dimensions[col].width = width
    ws.column_dimensions["P"].hidden = True
    ws["P9"] = 0

    bar(ws, 1, "A", "O", "ConTabilizalo.com  ·  Registro de compras a no obligados a facturar  ·  v1.0")
    ws.merge_cells("A2:O2")
    ws["A2"] = "REGISTRO PARA ARMAR EL DOCUMENTO SOPORTE"
    ws["A2"].font = font(16, True, NAVY)
    ws.row_dimensions[2].height = 24
    note(
        ws,
        3,
        "A",
        "O",
        "Anotación: este registro no es el documento soporte electrónico. Si eres facturador electrónico, "
        "el documento válido se genera en el formato de la DIAN, se transmite y queda con CUDS. "
        "Usa esta hoja para reunir los datos el día de la compra y para anotar el consecutivo y el CUDS después de la validación. "
        "La fecha del documento debe ser la fecha de la operación. Revisión normativa: 2026-12-22. "
        "Resolución DIAN 000227 de 2025, arts. 1.5.2.2.1 a 1.5.2.2.3.",
        42,
    )

    ws.merge_cells("A5:B5")
    label(ws, "A5", "Adquirente")
    ws.merge_cells("C5:F5")
    ws["C5"] = '=Empresa!C5&"  ·  NIT "&Empresa!C6'
    ws["C5"].font = font(10, True, NAVY)
    ws.merge_cells("A6:B6")
    label(ws, "A6", "Numeración autorizada")
    ws.merge_cells("C6:H6")
    ws["C6"] = (
        '=Empresa!C11&"  ·  prefijo "&Empresa!C12&"  ·  del "&Empresa!C13&" al "&Empresa!C14'
        '&"  ·  vigencia "&TEXT(Empresa!C15,"YYYY-MM-DD")&" a "&TEXT(Empresa!C16,"YYYY-MM-DD")'
    )
    ws["C6"].font = font(9, False, SLATE)

    ws.merge_cells("J5:K5")
    label(ws, "J5", "Compras registradas")
    ws["L5"] = f'=COUNTA(B{REG_FIRST}:B{REG_LAST})'
    ws["L5"].font = font(12, True, NAVY)
    ws.merge_cells("J6:K6")
    label(ws, "J6", "Total del registro")
    ws["L6"] = f"=SUM(H{REG_FIRST}:H{REG_LAST})"
    money(ws["L6"])
    ws["L6"].font = font(12, True, NAVY)

    headers = [
        "Fecha operación",
        "Vendedor o prestador",
        "NIT o identificación",
        "Descripción del bien o servicio",
        "Valor sin IVA",
        "Tarifa IVA",
        "IVA",
        "Total",
        "Semana desde",
        "Compras esa semana",
        "Cómo se genera",
        "Número documento",
        "CUDS o soporte físico",
        "Estado",
        "Nota",
    ]
    for idx, text in enumerate(headers, 1):
        cell = ws.cell(9, idx, text)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = thin
    ws.row_dimensions[9].height = 32

    examples = [
        (date(2026, 12, 15), "María Pérez", "1.234.567.890", "Servicio de aseo del local", 150000, 0, "Por operación", "EJEMPLO — borrar"),
        (date(2026, 12, 17), "María Pérez", "1.234.567.890", "Insumos de aseo", 80000, 0, "Acumulado semanal", "EJEMPLO — mismo vendedor, misma semana"),
        (date(2026, 12, 18), "Carlos Ruiz", "987654321", "Transporte de mercancía", 200000, 0, "Por operación", "EJEMPLO — borrar"),
    ]

    for offset in range(REG_LAST - REG_FIRST + 1):
        row = REG_FIRST + offset
        ws.row_dimensions[row].height = 20
        for col in range(1, 16):
            cell = ws.cell(row, col, None)
            cell.border = thin
            cell.font = font(9)
            cell.alignment = Alignment(vertical="center", wrap_text=True)
        ws.cell(row, 1).number_format = "YYYY-MM-DD"
        money(ws.cell(row, 5))
        ws.cell(row, 6).number_format = "0%"
        money(ws.cell(row, 7))
        money(ws.cell(row, 8))
        ws.cell(row, 9).number_format = "YYYY-MM-DD"
        ws.cell(row, 7).value = f'=IF(OR(E{row}="",F{row}=""),"",E{row}*F{row})'
        ws.cell(row, 8).value = f'=IF(E{row}="","",E{row}+N(G{row}))'
        ws.cell(row, 9).value = f'=IF(A{row}="","",A{row}-WEEKDAY(A{row},2)+1)'
        ws.cell(row, 10).value = (
            f'=IF(OR(B{row}="",I{row}=""),"",COUNTIFS($B${REG_FIRST}:$B${REG_LAST},B{row},$I${REG_FIRST}:$I${REG_LAST},I{row}))'
        )
        prev = row - 1
        ws.cell(row, 16).value = (
            f'=IF(OR(B{row}="",I{row}=""),"",IF(COUNTIFS($B${REG_FIRST}:B{row},B{row},$I${REG_FIRST}:I{row},I{row})=1,'
            f'MAX($P$9:P{prev})+1,""))'
        )
        ws.cell(row, 7).fill = fill(GREEN_BG)
        ws.cell(row, 8).fill = fill(GREEN_BG)
        ws.cell(row, 9).fill = fill(GREEN_BG)
        ws.cell(row, 10).fill = fill(GREEN_BG)

        if offset < len(examples):
            fecha, nombre, nit, desc, valor, tarifa, modo, nota_ej = examples[offset]
            ws.cell(row, 1).value = fecha
            ws.cell(row, 2).value = nombre
            ws.cell(row, 3).value = nit
            ws.cell(row, 4).value = desc
            ws.cell(row, 5).value = valor
            ws.cell(row, 6).value = tarifa
            ws.cell(row, 11).value = modo
            ws.cell(row, 14).value = "Pendiente"
            ws.cell(row, 15).value = nota_ej
            for col in (1, 2, 3, 4, 5, 6, 11, 14, 15):
                ws.cell(row, col).fill = fill(SKY_SOFT)

    dv_modo = DataValidation(type="list", formula1="=Listas!$A$1:$A$3", allow_blank=True)
    dv_iva = DataValidation(type="list", formula1="=Listas!$C$1:$C$3", allow_blank=True)
    dv_estado = DataValidation(type="list", formula1="=Listas!$B$1:$B$5", allow_blank=True)
    dv_modo.add(f"K{REG_FIRST}:K{REG_LAST}")
    dv_iva.add(f"F{REG_FIRST}:F{REG_LAST}")
    dv_estado.add(f"N{REG_FIRST}:N{REG_LAST}")
    ws.add_data_validation(dv_modo)
    ws.add_data_validation(dv_iva)
    ws.add_data_validation(dv_estado)

    foot = REG_LAST + 2
    ws.merge_cells(f"A{foot}:O{foot}")
    ws[f"A{foot}"] = (
        "Semana de control: lunes a domingo. La norma permite acumular operaciones de la misma semana con el mismo proveedor; "
        "no define aquí el día de inicio. Confirma el corte con tu software o con la DIAN si tu operación lo necesita. "
        "Si «Compras esa semana» es mayor que 1, revisa si esas filas pueden ir en un solo documento acumulado. "
        "Tarifa IVA: usa 0% cuando la operación no lleva IVA discriminado. No residente sin RUT: en identificación pon el número del país de origen."
    )
    ws[f"A{foot}"].font = font(8, False, MUTED, True)
    ws[f"A{foot}"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[foot].height = 36


def build_semana(wb: Workbook) -> None:
    ws = wb.create_sheet("Semana")
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.freeze_panes = "A8"
    for col, width in {"A": 14, "B": 28, "C": 18, "D": 14, "E": 16, "F": 16, "G": 42}.items():
        ws.column_dimensions[col].width = width

    bar(ws, 1, "A", "G", "ConTabilizalo.com  ·  Compras acumulables por semana y proveedor  ·  v1.0")
    ws.merge_cells("A2:G2")
    ws["A2"] = "RESUMEN SEMANAL"
    ws["A2"].font = font(16, True, NAVY)
    note(
        ws,
        3,
        "A",
        "G",
        "Anotación: el facturador electrónico puede generar un documento por cada operación o uno por las compras "
        "acumuladas de la semana con el mismo proveedor (Resolución 000227 de 2025, art. 1.5.2.2.1). "
        "Esta hoja solo agrupa el registro. No crea el documento ni lo transmite. "
        "La semana de control va de lunes a domingo.",
        40,
    )

    headers = [
        "Semana desde",
        "Vendedor",
        "Identificación",
        "Compras",
        "IVA",
        "Total",
        "Qué revisar",
    ]
    for idx, text in enumerate(headers, 1):
        cell = ws.cell(7, idx, text)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = thin

    for offset in range(REG_LAST - REG_FIRST + 1):
        row = 8 + offset
        n = offset + 1
        match = f'MATCH({n},Registro!$P${REG_FIRST}:$P${REG_LAST},0)'
        ws.cell(row, 1).value = (
            f'=IFERROR(INDEX(Registro!$I${REG_FIRST}:$I${REG_LAST},{match}),"")'
        )
        ws.cell(row, 1).number_format = "YYYY-MM-DD"
        ws.cell(row, 2).value = (
            f'=IF(A{row}="","",INDEX(Registro!$B${REG_FIRST}:$B${REG_LAST},{match}))'
        )
        ws.cell(row, 3).value = (
            f'=IF(A{row}="","",INDEX(Registro!$C${REG_FIRST}:$C${REG_LAST},{match}))'
        )
        ws.cell(row, 4).value = (
            f'=IF(A{row}="","",COUNTIFS(Registro!$B${REG_FIRST}:$B${REG_LAST},B{row},'
            f'Registro!$I${REG_FIRST}:$I${REG_LAST},A{row}))'
        )
        ws.cell(row, 5).value = (
            f'=IF(A{row}="","",SUMIFS(Registro!$G${REG_FIRST}:$G${REG_LAST},Registro!$B${REG_FIRST}:$B${REG_LAST},B{row},'
            f'Registro!$I${REG_FIRST}:$I${REG_LAST},A{row}))'
        )
        ws.cell(row, 6).value = (
            f'=IF(A{row}="","",SUMIFS(Registro!$H${REG_FIRST}:$H${REG_LAST},Registro!$B${REG_FIRST}:$B${REG_LAST},B{row},'
            f'Registro!$I${REG_FIRST}:$I${REG_LAST},A{row}))'
        )
        ws.cell(row, 7).value = (
            f'=IF(A{row}="","",IF(D{row}>1,"Hay varias compras: puedes evaluar un documento acumulado de esa semana.",'
            f'"Una sola compra: documento por esa operación."))'
        )
        for col in range(1, 8):
            ws.cell(row, col).font = font(9)
            ws.cell(row, col).border = thin
            ws.cell(row, col).alignment = Alignment(vertical="center", wrap_text=True)
        money(ws.cell(row, 5))
        money(ws.cell(row, 6))
        ws.row_dimensions[row].height = 20


def _party_block(ws, start_row: int) -> None:
    bar(ws, start_row, "B", "G", "ADQUIRENTE (QUIEN GENERA EL DOCUMENTO)", SKY)
    label(ws, f"B{start_row + 1}", "Nombre o razón social")
    ws.merge_cells(f"C{start_row + 1}:E{start_row + 1}")
    ws[f"C{start_row + 1}"] = "=Empresa!C5"
    label(ws, f"F{start_row + 1}", "NIT")
    ws[f"G{start_row + 1}"] = "=Empresa!C6"
    label(ws, f"B{start_row + 2}", "Dirección")
    ws.merge_cells(f"C{start_row + 2}:E{start_row + 2}")
    ws[f"C{start_row + 2}"] = '=Empresa!C7&" · "&Empresa!C8'
    label(ws, f"F{start_row + 2}", "Teléfono")
    ws[f"G{start_row + 2}"] = "=Empresa!C9"
    for addr in (f"C{start_row + 1}", f"G{start_row + 1}", f"C{start_row + 2}", f"G{start_row + 2}"):
        ws[addr].font = font(10)
        ws[addr].border = thin
        ws[addr].fill = fill(GREEN_BG)


def build_fisico(wb: Workbook) -> None:
    ws = wb.create_sheet("Fisico")
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "portrait"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 1
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_margins = PageMargins(left=0.45, right=0.45, top=0.5, bottom=0.45)
    ws.print_options.horizontalCentered = True
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.horizontalCentered = True
    for col, width in {"A": 3, "B": 22, "C": 16, "D": 14, "E": 14, "F": 16, "G": 16}.items():
        ws.column_dimensions[col].width = width

    bar(ws, 1, "B", "G", "ConTabilizalo.com  ·  Plantilla física  ·  v1.0")
    ws.merge_cells("B2:G2")
    ws["B2"] = "DOCUMENTO SOPORTE EN ADQUISICIONES EFECTUADAS A NO OBLIGADOS A FACTURAR"
    ws["B2"].font = font(12, True, NAVY)
    ws["B2"].alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 32
    note(
        ws,
        3,
        "B",
        "G",
        "Anotación de uso: imprime esta hoja solo si quien compra NO está obligado a generar y transmitir el documento soporte electrónico. "
        "Resolución DIAN 000227 de 2025, parágrafo del art. 1.5.2.2.2 y art. 1.5.2.6.1. "
        "Si eres facturador electrónico, contribuyente de renta o responsable de IVA obligado a transmitir, este impreso no reemplaza el documento electrónico, el formato técnico ni el CUDS. "
        "La fecha del documento es la fecha de la operación. La numeración debe estar autorizada por la DIAN antes de la compra. "
        "Conserva el original por si la DIAN lo pide. Esto no es factura de venta ni documento equivalente.",
        58,
    )

    label(ws, "B5", "Número")
    input_cell(ws, "C5", "")
    label(ws, "D5", "Prefijo")
    ws["E5"] = "=Empresa!C12"
    ws["E5"].border = thin
    ws["E5"].fill = fill(GREEN_BG)
    label(ws, "F5", "Fecha de la operación")
    input_cell(ws, "G5", None, "YYYY-MM-DD")

    label(ws, "B6", "Autorización")
    ws.merge_cells("C6:E6")
    ws["C6"] = '=Empresa!C11&" · rango "&Empresa!C13&" a "&Empresa!C14'
    ws["C6"].font = font(9)
    ws["C6"].border = thin
    ws["C6"].fill = fill(GREEN_BG)
    label(ws, "F6", "Vigencia")
    ws["G6"] = '=TEXT(Empresa!C15,"YYYY-MM-DD")&" a "&TEXT(Empresa!C16,"YYYY-MM-DD")'
    ws["G6"].font = font(8)
    ws["G6"].border = thin
    ws["G6"].fill = fill(GREEN_BG)
    ws["G6"].alignment = Alignment(wrap_text=True, vertical="center")

    _party_block(ws, 8)

    bar(ws, 11, "B", "G", "VENDEDOR O PRESTADOR NO OBLIGADO A FACTURAR", NAVY)
    label(ws, "B12", "Nombre o razón social")
    ws.merge_cells("C12:E12")
    input_cell(ws, "C12", "")
    ws["D12"].border = thin
    ws["E12"].border = thin
    label(ws, "F12", "NIT o identificación")
    input_cell(ws, "G12", "")
    label(ws, "B13", "País, si no reside en Colombia")
    ws.merge_cells("C13:G13")
    input_cell(ws, "C13", "")
    for col in ("D", "E", "F", "G"):
        ws[f"{col}13"].border = thin

    bar(ws, 15, "B", "G", "BIEN O SERVICIO", SKY)
    headers = [("B", "Descripción específica"), ("E", "Valor sin IVA"), ("F", "Tarifa IVA"), ("G", "Total")]
    for col, text in headers:
        cell = ws[f"{col}16"]
        cell.value = text
        cell.font = font(8, True, WHITE)
        cell.fill = fill(NAVY)
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = thin
    ws.merge_cells("B16:D16")
    ws["C16"].border = thin
    ws["C16"].fill = fill(NAVY)
    ws["D16"].border = thin
    ws["D16"].fill = fill(NAVY)

    for i, row in enumerate(range(17, 23)):
        ws.merge_cells(f"B{row}:D{row}")
        input_cell(ws, f"B{row}", "Servicio de ejemplo — reemplazar" if i == 0 else "")
        ws[f"C{row}"].border = thin
        ws[f"D{row}"].border = thin
        input_cell(ws, f"E{row}", 150000 if i == 0 else None)
        money(ws[f"E{row}"])
        input_cell(ws, f"F{row}", 0 if i == 0 else None, "0%")
        ws[f"G{row}"] = f'=IF(E{row}="","",E{row}*(1+N(F{row})))'
        ws[f"G{row}"].font = font(10)
        ws[f"G{row}"].border = thin
        ws[f"G{row}"].fill = fill(GREEN_BG)
        money(ws[f"G{row}"])
        ws.row_dimensions[row].height = 20

    label(ws, "E23", "IVA")
    ws["G23"] = '=IF(SUM(G17:G22)=0,"",SUM(G17:G22)-SUM(E17:E22))'
    money(ws["G23"])
    ws["G23"].font = font(10, True, NAVY)
    ws["G23"].fill = fill(GREEN_BG)
    ws["G23"].border = thin
    label(ws, "E24", "Valor total")
    ws["G24"] = '=IF(SUM(G17:G22)=0,"",SUM(G17:G22))'
    money(ws["G24"])
    ws["G24"].font = font(12, True, NAVY)
    ws["G24"].fill = fill(GREEN_BG)
    ws["G24"].border = thin

    ws.merge_cells("B26:G26")
    ws["B26"] = (
        "El IVA se discrimina cuando la operación lo causa. Si el vendedor no es responsable de IVA, deja la tarifa en 0%."
    )
    ws["B26"].font = font(8, False, MUTED, True)

    ws.merge_cells("B28:D28")
    ws["B28"] = "Firma de quien genera el documento"
    ws["B28"].font = font(8, True, MUTED)
    ws.merge_cells("E28:G28")
    ws["E28"] = "Firma o constancia del vendedor (opcional)"
    ws["E28"].font = font(8, True, MUTED)
    ws.merge_cells("B29:D30")
    ws["B29"].border = thin
    ws.merge_cells("E29:G30")
    ws["E29"].border = thin
    ws.row_dimensions[29].height = 22
    ws.row_dimensions[30].height = 22

    ws.merge_cells("B32:G33")
    ws["B32"] = (
        "Requisitos cubiertos por esta plantilla física: denominación, fecha de la operación, nombre y NIT de las dos partes, "
        "número con rango y vigencia autorizados, descripción específica, valor total e IVA cuando corresponda. "
        "Art. 1.5.2.6.1 de la Resolución 000227 de 2025 y art. 1.6.1.4.12 del Decreto 1625 de 2016. Revisión: 2026-12-22."
    )
    ws["B32"].font = font(8, False, SLATE)
    ws["B32"].alignment = Alignment(wrap_text=True, vertical="top")

    dv_iva = DataValidation(type="list", formula1="=Listas!$C$1:$C$3", allow_blank=True)
    dv_iva.add("F17:F22")
    ws.add_data_validation(dv_iva)
    ws.print_area = "A1:G33"
    ws.oddFooter.center.text = "Plantilla física de apoyo · Contabilizalo.com · No es documento soporte electrónico"


def build_nota(wb: Workbook) -> None:
    ws = wb.create_sheet("NotaAjuste")
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "portrait"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 1
    ws.page_setup.paperSize = ws.PAPERSIZE_LETTER
    ws.page_margins = PageMargins(left=0.45, right=0.45, top=0.5, bottom=0.45)
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    for col, width in {"A": 3, "B": 24, "C": 16, "D": 14, "E": 16, "F": 16, "G": 16}.items():
        ws.column_dimensions[col].width = width

    bar(ws, 1, "B", "G", "ConTabilizalo.com  ·  Nota de ajuste física  ·  v1.0")
    ws.merge_cells("B2:G2")
    ws["B2"] = "NOTA DE AJUSTE DEL DOCUMENTO SOPORTE EN ADQUISICIONES EFECTUADAS A NO OBLIGADOS A FACTURAR"
    ws["B2"].font = font(12, True, NAVY)
    ws["B2"].alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 32
    note(
        ws,
        3,
        "B",
        "G",
        "Anotación: esta nota física sirve para modificar o anular un documento soporte que se generó en físico "
        "(Resolución 000227 de 2025, art. 1.5.2.6.1, parágrafo 3). "
        "Si el documento original fue electrónico, la nota de ajuste también es electrónica y se transmite a la DIAN. "
        "El consecutivo de esta nota es interno de quien la genera.",
        48,
    )

    label(ws, "B5", "Número interno de la nota")
    input_cell(ws, "C5", "")
    label(ws, "D5", "Fecha de la nota")
    ws.merge_cells("E5:F5")
    input_cell(ws, "E5", None, "YYYY-MM-DD")
    ws["F5"].border = thin

    label(ws, "B6", "Número del documento soporte")
    input_cell(ws, "C6", "")
    label(ws, "D6", "Fecha de ese documento")
    ws.merge_cells("E6:F6")
    input_cell(ws, "E6", None, "YYYY-MM-DD")
    ws["F6"].border = thin

    label(ws, "B7", "Motivo")
    ws.merge_cells("C7:G7")
    input_cell(ws, "C7", "Anulación o corrección")
    for col in ("D", "E", "F", "G"):
        ws[f"{col}7"].border = thin

    _party_block(ws, 9)

    bar(ws, 12, "B", "G", "VENDEDOR O PRESTADOR", NAVY)
    label(ws, "B13", "Nombre o razón social")
    ws.merge_cells("C13:E13")
    input_cell(ws, "C13", "")
    ws["D13"].border = thin
    ws["E13"].border = thin
    label(ws, "F13", "NIT o identificación")
    input_cell(ws, "G13", "")

    bar(ws, 15, "B", "G", "DESCRIPCIÓN Y VALORES AJUSTADOS", SKY)
    label(ws, "B16", "Descripción específica")
    ws.merge_cells("B17:G18")
    input_cell(ws, "B17", "")
    for col in ("C", "D", "E", "F", "G"):
        ws[f"{col}17"].border = thin
        ws[f"{col}18"].border = thin
    ws["B18"].border = thin

    label(ws, "B20", "Valor sin IVA")
    input_cell(ws, "C20", None)
    money(ws["C20"])
    label(ws, "D20", "Tarifa IVA")
    input_cell(ws, "E20", 0, "0%")
    label(ws, "F20", "IVA")
    ws["G20"] = '=IF(C20="","",C20*N(E20))'
    money(ws["G20"])
    ws["G20"].border = thin
    ws["G20"].fill = fill(GREEN_BG)
    label(ws, "F21", "Valor total")
    ws["G21"] = '=IF(C20="","",C20+N(G20))'
    money(ws["G21"])
    ws["G21"].font = font(12, True, NAVY)
    ws["G21"].border = thin
    ws["G21"].fill = fill(GREEN_BG)

    ws.merge_cells("B23:D23")
    ws["B23"] = "Firma de quien genera la nota"
    ws["B23"].font = font(8, True, MUTED)
    ws.merge_cells("B24:D25")
    ws["B24"].border = thin

    ws.merge_cells("B27:G28")
    ws["B27"] = (
        "Contenido mínimo de la nota física: denominación, número interno, fecha, número y fecha del documento soporte ajustado, "
        "nombre y NIT de las dos partes, descripción, valor total e IVA cuando corresponda. Revisión: 2026-12-22."
    )
    ws["B27"].font = font(8, False, SLATE)
    ws["B27"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.print_area = "A1:G28"


def build_instrucciones(wb: Workbook) -> None:
    ws = wb.create_sheet("Instrucciones")
    ws.sheet_view.showGridLines = False
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.column_dimensions["A"].width = 3
    ws.column_dimensions["B"].width = 108
    bar(ws, 1, "B", "B", "ConTabilizalo.com  ·  Instrucciones y anotaciones  ·  v1.0")
    ws["B2"] = "CÓMO USAR ESTE LIBRO"
    ws["B2"].font = font(16, True, NAVY)

    lines = [
        "1. Completa la hoja Empresa con tus datos y con la numeración que te autorizó la DIAN para documento soporte.",
        "2. En Registro anota cada compra el mismo día de la operación: vendedor, identificación, descripción, valor e IVA.",
        "3. Borra las tres filas de ejemplo antes de usar el archivo con datos reales.",
        "4. Si eres facturador electrónico, lleva esos datos a tu software o al servicio gratuito de la DIAN. Cuando la DIAN valide, copia el número y el CUDS en el registro.",
        "5. Puedes hacer un documento por operación o uno semanal con el mismo proveedor. La hoja Semana te muestra esas agrupaciones. El corte de lunes a domingo es un control interno de esta plantilla.",
        "6. Imprime la hoja Fisico solo si generas el documento soporte en físico, es decir, si no estás obligado a transmitirlo. Firma y conserva el papel.",
        "7. Si ese documento físico hay que corregirlo o anularlo, usa la hoja NotaAjuste y archívala junto con el original.",
        "",
        "Anotaciones",
        "• Este Excel no es el documento soporte electrónico, no usa el anexo técnico, no firma digitalmente y no transmite a la DIAN.",
        "• El facturador electrónico obligado genera el documento en electrónico. La representación gráfica de ese documento lleva CUDS y código QR; esta plantilla no los produce.",
        "• Quien no está obligado a facturar y compra a otro no obligado genera el documento en físico y lo deja a disposición de la DIAN. También puede generarlo de forma voluntaria en el servicio gratuito.",
        "• Pide la autorización de numeración antes de las operaciones, tanto en físico como en electrónico.",
        "• La fecha del documento debe coincidir con la fecha de la operación.",
        "• Si el vendedor está obligado a facturar, pide la factura. Este formato no reemplaza esa factura.",
        "• El formato de documento equivalente de Contabilizalo es otra plantilla, de práctica contable. No es este documento soporte.",
        "• No residente sin RUT: la identificación válida es la del país de origen.",
        "• Conserva documentos y notas según los plazos de conservación tributaria.",
        "",
        "Fuentes revisadas el 2026-12-22",
        "• Resolución DIAN 000227 de 2025, artículos 1.5.2.2.1, 1.5.2.2.2, 1.5.2.2.3 y 1.5.2.6.1.",
        "• Decreto 1625 de 2016, artículo 1.6.1.4.12.",
        "• Estatuto Tributario, artículos 771-2 y 632.",
        "",
        "Guía: https://contabilizalo.com/documento-soporte-dian",
        "Descargas: https://contabilizalo.com/descargas",
    ]
    row = 4
    for text in lines:
        ws.merge_cells(start_row=row, start_column=2, end_row=row, end_column=2)
        ws.cell(row, 2, text)
        bold = text in ("Anotaciones", "Fuentes revisadas el 2026-12-22")
        ws.cell(row, 2).font = font(11, bold, NAVY if bold else SLATE)
        ws.cell(row, 2).alignment = Alignment(wrap_text=True, vertical="center")
        ws.row_dimensions[row].height = 32 if text else 10
        row += 1
    ws.page_setup.orientation = "portrait"
    ws.page_margins = PageMargins(left=0.5, right=0.5, top=0.6, bottom=0.5)
    ws.sheet_properties.pageSetUpPr.fitToPage = True


def build_workbook() -> Workbook:
    wb = Workbook()
    build_listas(wb)
    build_registro(wb)
    build_fisico(wb)
    build_nota(wb)
    build_semana(wb)
    build_empresa(wb)
    build_instrucciones(wb)
    # Orden de uso
    order = ["Registro", "Semana", "Fisico", "NotaAjuste", "Empresa", "Instrucciones", "Listas"]
    for idx, name in enumerate(order):
        wb.move_sheet(name, offset=idx - wb.sheetnames.index(name))
    wb.active = wb["Registro"]
    return wb


def upsert_post() -> None:
    posts: list = json.loads(POSTS.read_text(encoding="utf-8"))
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    title = "Formato documento soporte DIAN en Excel"
    body = f"""
<p><strong>Respuesta rápida:</strong> este Excel sirve para registrar compras a personas no obligadas a facturar y, si generas el documento soporte en físico, para imprimirlo con los datos que pide la norma. No transmite a la DIAN y no genera el CUDS.</p>
<p>La explicación de cuándo aplica está en la guía <a href="{GUIDE_URL}">documento soporte DIAN</a>. El archivo se descarga en este artículo y en <a href="/descargas">/descargas</a>.</p>
<p><em>Actualizado para 2026. Revisión normativa: 22 de diciembre de 2026.</em></p>
<h2>Qué trae el archivo</h2>
<ul>
<li><strong>Registro:</strong> fecha de la operación, vendedor, identificación, descripción, valor, IVA, semana, número del documento y CUDS.</li>
<li><strong>Semana:</strong> junta las compras del mismo vendedor entre lunes y domingo, por si vas a hacer un documento acumulado.</li>
<li><strong>Físico:</strong> plantilla imprimible con la denominación y los requisitos del documento soporte físico.</li>
<li><strong>Nota de ajuste:</strong> para corregir o anular un documento que se generó en físico.</li>
<li><strong>Empresa:</strong> datos del adquirente y de la numeración autorizada.</li>
</ul>
<h2>Quién puede imprimir la plantilla física</h2>
<p>La Resolución DIAN 000227 de 2025 pide documento electrónico y transmisión cuando el adquirente es facturador electrónico, contribuyente de renta o responsable de IVA, y necesita soportar costos, deducciones o IVA descontable. En ese caso el Excel es un papel de trabajo: el documento válido es el que valida la DIAN.</p>
<p>Quien no está obligado a facturar y compra a otro no obligado genera el documento soporte en físico y lo conserva. Para ese caso la hoja <strong>Físico</strong> deja listos la denominación, la fecha, los datos de las dos partes, la numeración, la descripción y el valor con IVA cuando corresponda.</p>
<h2>Cómo usarlo</h2>
<ol>
<li>Pide a la DIAN la numeración del documento soporte antes de la compra.</li>
<li>Completa la hoja Empresa.</li>
<li>Registra la compra el mismo día. La fecha del documento es la fecha de la operación.</li>
<li>Si transmites, genera el documento en tu software o en el servicio gratuito de la DIAN y anota el CUDS.</li>
<li>Si generas en físico, imprime la hoja Fisico, fírmala y archívala.</li>
<li>Borra las filas de ejemplo antes de cargar datos reales.</li>
</ol>
<h2>Anotaciones</h2>
<ul>
<li>El archivo no reemplaza el anexo técnico, la firma ni la validación de la DIAN.</li>
<li>Si el vendedor debe facturar, el soporte es la factura.</li>
<li>El <a href="/formato-documento-equivalente-factura-excel">formato de documento equivalente</a> es otra plantilla. No es documento soporte.</li>
<li>La semana de lunes a domingo es un control de esta plantilla para revisar acumulados. La norma permite el acumulado semanal con el mismo proveedor.</li>
<li>Fuentes: Resolución DIAN 000227 de 2025, artículos 1.5.2.2.1, 1.5.2.2.2, 1.5.2.2.3 y 1.5.2.6.1; Decreto 1625 de 2016, artículo 1.6.1.4.12.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Puedo enviar este Excel a la DIAN?</h3>
<p>No. El facturador electrónico transmite el documento en el formato electrónico. El Excel ayuda a preparar y controlar la información.</p>
<h3>¿La plantilla física sirve si soy facturador electrónico?</h3>
<p>No como documento soporte. Puedes usarla solo como borrador interno. El soporte válido es el documento electrónico validado, con su CUDS.</p>
<h3>¿Puedo juntar varias compras?</h3>
<p>Sí, si eres facturador electrónico y las compras son de la misma semana y del mismo proveedor. La hoja Semana te muestra esos grupos.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>Pulsa <strong>Descargar</strong> en este artículo o entra a <a href="/descargas">/descargas</a>.</p>
<h2>Descarga</h2>
<p>Guarda el archivo como <code>ConTabilizalo_DOCUMENTO_SOPORTE_…</code>.</p>
""".strip()

    entry = {
        "_id": POST_ID,
        "_type": "post",
        "legacyId": 9102,
        "title": title,
        "slug": {"_type": "slug", "current": SLUG},
        "status": "publish",
        "publishedAt": now,
        "_updatedAt": now,
        "seoTitle": "Formato documento soporte DIAN en Excel",
        "seoDescription": (
            "Descarga el formato Excel de documento soporte DIAN: registro de compras a no obligados "
            "y plantilla física. No transmite a la DIAN ni genera el CUDS."
        ),
        "seoKeywords": [
            "formato documento soporte dian excel",
            "documento soporte dian excel",
            "plantilla documento soporte no obligados a facturar",
            "documento soporte fisico excel",
        ],
        "category": {
            "_id": "category-descargas",
            "title": "Descargas",
            "slug": {"_type": "slug", "current": "descargas"},
        },
        "author": {"_id": "author-1", "name": "wilmer c"},
        "featuredImage": {
            "_type": "image",
            "url": "/media/images/covers/cover-formato-documento-soporte-dian-excel-2d0689bbc7.jpg",
            "alt": "Formato documento soporte DIAN en Excel",
            "width": 1200,
            "height": 630,
        },
        "bodyHtml": body,
        "videos": [],
        "downloadableFiles": [
            {
                "_key": f"{POST_ID}-dl0",
                "_type": "downloadableFile",
                "title": "Formato documento soporte DIAN en Excel",
                "fileUrl": FILE_URL,
                "fileType": "excel",
                "downloads": 0,
            }
        ],
        "relatedPosts": [],
    }

    idx = next(
        (
            i
            for i, post in enumerate(posts)
            if post.get("_id") == POST_ID or (post.get("slug") or {}).get("current") == SLUG
        ),
        None,
    )
    if idx is None:
        posts.append(entry)
        print("post inserted", SLUG)
    else:
        posts[idx] = {**posts[idx], **entry}
        print("post updated", SLUG)

    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb = build_workbook()
    wb.save(OUT)
    print("wrote", OUT)
    upsert_post()


if __name__ == "__main__":
    main()
