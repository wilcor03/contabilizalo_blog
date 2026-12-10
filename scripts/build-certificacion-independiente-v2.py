# -*- coding: utf-8 -*-
"""Certificación trabajador independiente (retención) — ConTabilizalo_CERTIFICACION_INDEPENDIENTE_V2.xlsx

El .doc histórico es la misma familia que «carta-retencion»: certificación del independiente
para efectos de retención (art. 329 ET / Dec. 1070 y 3032 de 2013). No es una certificación
laboral de vínculo empleado-empleador.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_CERTIFICACION_INDEPENDIENTE_V2.xlsx"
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
AMBER, AMBER_TXT, GREEN, GREEN_BG = ("FEF3C7", "92400E", "047857", "ECFDF5")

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
    r.title = "Certificacion"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.55, right=0.55, top=0.4, bottom=0.4)

    for col, w in zip("ABCDEF", [2.5, 18, 18, 16, 16, 2.5]):
        r.column_dimensions[col].width = w

    bar(
        r,
        1,
        "B",
        "E",
        f"ConTabilizalo.com  ·  Certificación trabajador independiente  ·  v2.0 · {YEAR}",
    )
    r.merge_cells("B2:E2")
    r["B2"] = "CERTIFICACIÓN (INDEPENDIENTE)"
    r["B2"].font = font(16, True, NAVY)

    r.merge_cells("B3:E3")
    r["B3"] = (
        "Plantilla basada en el .doc histórico Contabilizalo. "
        "El declarante certifica hechos para retención en la fuente (categoría art. 329 ET). "
        "NO reemplaza una certificación laboral de contrato de trabajo. "
        "Referencias del texto clásico: Dec. 1070/2013 y 3032/2013 — valida vigencia y topes."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 52

    # Encabezado carta
    r["B5"] = "Ciudad"
    r["B5"].font = font(8, True, MUTED)
    r.merge_cells("C5:C5")
    r["C5"] = "Bogotá D.C."
    r["C5"].border = thin
    r["C5"].fill = fill(SOFT)
    r["D5"] = "Fecha"
    r["D5"].font = font(8, True, MUTED)
    r["E5"] = f"{YEAR}-01-15"
    r["E5"].number_format = "YYYY-MM-DD"
    r["E5"].border = thin
    r["E5"].fill = fill(SOFT)

    r["B6"] = "Señores (empresa)"
    r["B6"].font = font(8, True, MUTED)
    r.merge_cells("C6:E6")
    r["C6"] = "Empresa XXXXXX"
    r["C6"].border = thin
    r["C6"].fill = fill(SOFT)

    bar(r, 8, "B", "E", "DATOS DEL DECLARANTE", SKY)
    for row, lab, val in [
        (9, "Nombre completo", "Nombre del contratista"),
        (10, "C.C.", "00.000.000"),
        (11, "Actividad / profesión", "Servicios técnicos"),
        (12, "Año gravable que certifica", AG_ANT),
    ]:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:E{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"{'C'}{row}"].fill = fill(SOFT)

    r["B13"] = "Tope ingresos (editar)"
    r["B13"].font = font(8, True, MUTED)
    r.merge_cells("C13:D13")
    r["C13"] = 0
    money(r["C13"])
    r["C13"].border = thin
    r["C13"].fill = fill(SOFT)
    r["E13"] = "Actualizar según DIAN"
    r["E13"].font = font(7, False, MUTED, True)

    r.merge_cells("B15:E16")
    r["B15"] = (
        '=CONCATENATE("Yo, ",C9,", identificado(a) con cédula No. ",C10,'
        '", residente colombiano(a), en condición de trabajador(a) independiente, '
        'me permito certificar que:")'
    )
    r["B15"].font = font(10)
    r["B15"].alignment = Alignment(wrap_text=True, vertical="top")

    # Cláusulas con Sí/No embebido en texto
    bar(r, 18, "B", "E", "CLÁUSULAS (Sí = se afirma el enunciado; No = se niega, como el (NO) clásico)", NAVY)
    clauses = [
        "Ingresos del año anterior: NO ≥ 80% por servicios personales / por cuenta de un contratante.",
        "Ingresos del año anterior: NO ≥ 80% por profesión liberal/servicios técnicos sin insumos especializados.",
        "NO obligado a declarar renta por el año gravable inmediatamente anterior.",
        "Ingresos totales del año anterior NO superaron el tope indicado en esta hoja.",
        "NO desarrolló actividades art. 340 ET (o no > 20% de ingresos brutos).",
        "NO prestó servicios técnicos con materiales/maquinaria > 25% de esos ingresos.",
    ]
    dv = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    r.add_data_validation(dv)
    for i, text in enumerate(clauses):
        row = 19 + i
        r[f"B{row}"] = f"{i+1}."
        r[f"B{row}"].border = thin
        r.merge_cells(f"C{row}:D{row}")
        r[f"C{row}"] = text
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)
        r[f"C{row}"].alignment = Alignment(wrap_text=True, vertical="center")
        r[f"E{row}"] = "No"
        r[f"E{row}"].border = thin
        r[f"E{row}"].fill = fill(GREEN_BG)
        r[f"E{row}"].font = font(11, True, GREEN)
        r[f"E{row}"].alignment = Alignment(horizontal="center")
        dv.add(r[f"E{row}"])
        r.row_dimensions[row].height = 36

    r.merge_cells("B26:E27")
    r["B26"] = (
        "NOTA: esta certificación se usa para identificar si la persona pertenece a la "
        "categoría de empleado según el art. 329 del E.T. y practicar retención con las "
        "tablas de los arts. 383, 392 o 384. No es prueba de contrato laboral."
    )
    r["B26"].font = font(8, False, MUTED, True)
    r["B26"].fill = fill(SOFT)
    r["B26"].alignment = Alignment(wrap_text=True, vertical="top")

    r["B29"] = "Cordialmente,"
    r["B31"] = "Firma del declarante"
    r["B31"].font = font(8, True, MUTED)
    r.merge_cells("B32:C32")
    r["B32"].border = thin
    r.row_dimensions[32].height = 28
    r["D31"] = "Nombre / C.C."
    r["D31"].font = font(8, True, MUTED)
    r.merge_cells("D32:E32")
    r["D32"] = '=C9&" / "&C10'
    r["D32"].border = thin
    r["D32"].fill = fill(SOFT)

    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar la certificación independiente v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Alcance",
            "Documento del independiente hacia la empresa contratante, para retención. "
            "El título del catálogo dice «laboral/independiente», pero el Word clásico es tributario.",
        ),
        (
            7,
            "2. Diferencia con «carta-retencion»",
            "Misma familia de contenido. Aquí: una sola hoja imprimible. "
            "Allí: checklist + carta generada. Usa una u otra; no duplicques firmas contradictorias.",
        ),
        (
            11,
            "3. Relacionados",
            "Certificado de retención art. 381 y carta-retencion en contabilizalo.com/descargas.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb._sheets = [r, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
