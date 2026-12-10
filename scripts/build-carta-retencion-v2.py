# -*- coding: utf-8 -*-
"""Carta/checklist retención (contratista art. 329 ET) — ConTabilizalo_CARTA_RETENCION_V2.xlsx

El .doc histórico NO es un resumen de retención de nómina a empleados: es la carta del
trabajador independiente para definir si aplica categoría «empleado» (art. 329 ET) y
así la tabla 383 / 392 / 384. Esta v2 respeta ese contenido con checklist Sí/No.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_CARTA_RETENCION_V2.xlsx"
YEAR = datetime.now().year
AG_ANT = YEAR - 1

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
GREEN, GREEN_BG, AMBER, AMBER_TXT, ROSE, ROSE_BG = (
    "047857",
    "ECFDF5",
    "FEF3C7",
    "92400E",
    "BE123C",
    "FFF1F2",
)

thin = Border(
    left=Side(style="thin", color=LINE),
    right=Side(style="thin", color=LINE),
    top=Side(style="thin", color=LINE),
    bottom=Side(style="thin", color=LINE),
)


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def money(cell) -> None:
    cell.number_format = '"$"#,##0'


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def build() -> None:
    wb = Workbook()
    r = wb.active
    r.title = "Checklist"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.35, bottom=0.35)

    for col, w in zip("ABCDEFG", [2.5, 8, 52, 10, 14, 14, 2.5]):
        r.column_dimensions[col].width = w

    bar(
        r,
        1,
        "B",
        "F",
        f"ConTabilizalo.com  ·  Carta retención / clasificación art. 329 ET  ·  v2.0 · {YEAR}",
    )
    r.merge_cells("B2:F2")
    r["B2"] = "CHECKLIST DEL CONTRATISTA (para retención)"
    r["B2"].font = font(16, True, NAVY)

    r.merge_cells("B3:F3")
    r["B3"] = (
        "Basado en el Word histórico Contabilizalo. Sirve para que el independiente declare "
        "hechos relevantes a fin de identificar si pertenece a la categoría de «empleado» "
        "(art. 329 ET) y aplicar tablas 383, 392 o 384. "
        "NO es el certificado de retención ni el Formulario 220. "
        "Referencias históricas del texto: Dec. 1070/2013 y 3032/2013 — valida norma vigente."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 56

    bar(r, 5, "B", "F", "DATOS", SKY)
    fields = [
        (6, "Ciudad", "Bogotá D.C."),
        (7, "Fecha", f"{YEAR}-01-15"),
        (8, "Empresa destinataria", "Empresa XXXXXX"),
        (9, "Nombre del declarante", "Nombre del contratista"),
        (10, "C.C.", "00.000.000"),
        (11, "Profesión / actividad", "Contador público"),
        (12, "Año gravable a declarar (anterior)", AG_ANT),
    ]
    for row, lab, val in fields:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:F{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)
    r["C7"].number_format = "YYYY-MM-DD"

    r["B13"] = "Tope ingresos año anterior (editar; no inventar)"
    r["B13"].font = font(8, True, MUTED)
    r.merge_cells("C13:D13")
    r["C13"] = 0
    money(r["C13"])
    r["C13"].border = thin
    r["C13"].fill = fill(SOFT)
    r.merge_cells("E13:F13")
    r["E13"] = "Pon el tope DIAN/UVT del año que corresponda"
    r["E13"].font = font(7, False, MUTED, True)

    bar(r, 15, "B", "F", "AFIRMACIONES (elige Sí / No — como el (NO) del Word clásico)", NAVY)
    r["B16"] = "#"
    r["C16"] = "Afirmación"
    r["D16"] = "Respuesta"
    for col in "BCD":
        r[f"{col}16"].font = font(8, True, WHITE)
        r[f"{col}16"].fill = fill(SKY)
        r[f"{col}16"].border = thin

    affirmations = [
        (
            "Mis ingresos del año gravable inmediatamente anterior NO provienen ≥ 80% "
            "de servicios personales o actividad económica por cuenta y riesgo de un empleador/contratante."
        ),
        (
            "Mis ingresos del año anterior NO provienen ≥ 80% de profesión liberal o servicios "
            "técnicos sin materiales/insumos/maquinaria especializada."
        ),
        (
            "NO estoy obligado a presentar declaración de renta por el año gravable inmediatamente anterior."
        ),
        (
            "Mis ingresos totales del año gravable inmediatamente anterior NO superaron el tope indicado arriba."
        ),
        (
            "Durante el año gravable de referencia NO desarrollé actividades del art. 340 ET "
            "(o, si las desarrollé, NO me generaron más del 20% de ingresos brutos)."
        ),
        (
            "Durante el año anterior NO presté servicios técnicos con materiales/maquinaria "
            "especializada cuyo costo representó más del 25% de esos ingresos."
        ),
    ]

    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    r.add_data_validation(dv)

    for i, text in enumerate(affirmations):
        row = 17 + i
        r[f"B{row}"] = i + 1
        r[f"B{row}"].border = thin
        r[f"B{row}"].alignment = Alignment(horizontal="center")
        r.merge_cells(f"C{row}:C{row}")
        # widen merge for text - actually C only is wide
        r[f"C{row}"] = text
        r[f"C{row}"].border = thin
        r[f"C{row}"].alignment = Alignment(wrap_text=True, vertical="center")
        r[f"C{row}"].fill = fill(SOFT)
        r.row_dimensions[row].height = 42
        r[f"D{row}"] = "No"
        r[f"D{row}"].border = thin
        r[f"D{row}"].fill = fill(GREEN_BG)
        r[f"D{row}"].font = font(11, True, GREEN)
        r[f"D{row}"].alignment = Alignment(horizontal="center")
        dv.add(r[f"D{row}"])

    r.merge_cells("B24:F25")
    r["B24"] = (
        "NOTA (del formato clásico): esta carta ayuda a identificar si la persona pertenece "
        "a la categoría de empleado según el art. 329 del E.T. y, de acuerdo con ello, "
        "practicar retención con las tablas de los arts. 383, 392 o 384. "
        "Confirma con tu contador la norma y topes del año."
    )
    r["B24"].font = font(8, False, MUTED, True)
    r["B24"].alignment = Alignment(wrap_text=True, vertical="top")
    r["B24"].fill = fill(SOFT)

    bar(r, 27, "B", "F", "FIRMA DEL DECLARANTE", SKY)
    r["B28"] = "Nombre"
    r.merge_cells("C28:D28")
    r["C28"] = "=C9"
    r["C28"].border = thin
    r["E28"] = "C.C."
    r["F28"] = "=C10"
    r["F28"].border = thin
    r["B29"] = "Firma"
    r.merge_cells("C29:F29")
    r["C29"].border = thin
    r.row_dimensions[29].height = 28

    # Carta preview sheet - short printable
    c = wb.create_sheet("Carta")
    c.sheet_view.showGridLines = False
    for col, w in zip("ABCD", [3, 72, 12, 3]):
        c.column_dimensions[col].width = w
    bar(c, 1, "B", "B", f"Carta para retención · v2.0 · {YEAR}")
    c.merge_cells("B3:B3")
    c["B3"] = '=Checklist!C6&", "&TEXT(Checklist!C7,"YYYY-MM-DD")&"."'
    c["B3"].font = font(10)
    c["B5"] = "Señores"
    c["B6"] = "=Checklist!C8"
    c["B6"].font = font(11, True)
    c["B7"] = "La ciudad."
    c.merge_cells("B9:B12")
    c["B9"] = (
        '=CONCATENATE("Yo, ",Checklist!C9,", identificado(a) con cédula de ciudadanía No. ",'
        'Checklist!C10,", residente colombiano(a), en mi condición de trabajador(a) independiente, '
        'me permito certificar lo siguiente respecto del año gravable ",Checklist!C12,":")'
    )
    c["B9"].alignment = Alignment(wrap_text=True, vertical="top")
    c["B9"].font = font(10)
    c.row_dimensions[9].height = 60

    for i in range(6):
        row = 14 + i
        c[f"B{row}"] = (
            f'=CONCATENATE({i+1},". [",Checklist!D{17+i},"] ",Checklist!C{17+i})'
        )
        c[f"B{row}"].alignment = Alignment(wrap_text=True, vertical="top")
        c[f"B{row}"].font = font(9)
        c.row_dimensions[row].height = 36

    c["B21"] = "Cordialmente,"
    c["B23"] = "=Checklist!C9"
    c["B23"].font = font(11, True)
    c["B24"] = '=CONCATENATE("C.C. ",Checklist!C10)'
    c.merge_cells("B26:B27")
    c["B26"] = (
        "Modelo de apoyo Contabilizalo. Adjunta soportes si el contratante los exige. "
        "Valida topes y artículos del ET vigentes."
    )
    c["B26"].font = font(8, False, MUTED, True)
    c["B26"].alignment = Alignment(wrap_text=True)

    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar la carta de retención v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Qué es realmente este archivo",
            "El Word clásico (y esta Excel) es la certificación del independiente para "
            "clasificar retención (art. 329 ET), no un listado de retenciones de nómina.",
        ),
        (
            7,
            "2. Pasos",
            "1) Completa Checklist. 2) Responde Sí/No. 3) Actualiza el tope de ingresos del año. "
            "4) Imprime la hoja Carta. 5) Firma el declarante.",
        ),
        (
            11,
            "3. Relacionados",
            "Certificado de retención (art. 381) y certificación independiente (misma familia) "
            "en contabilizalo.com/descargas.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb._sheets = [r, c, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
