# -*- coding: utf-8 -*-
"""Certificado de retención en la fuente (otros conceptos) — ConTabilizalo_CERTIFICADO_RETENCION_V2.xlsx

Basado en el .docx histórico Contabilizalo + requisitos art. 381 ET (conceptos distintos
a relación laboral). No sustituye Formulario 220 (ingresos y retenciones laborales) ni
el canal/software oficial cuando aplique.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_CERTIFICADO_RETENCION_V2.xlsx"
YEAR = datetime.now().year
AG = YEAR - 1  # año gravable típico del certificado expedido en YEAR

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
GREEN, GREEN_BG, AMBER, AMBER_TXT = ("047857", "ECFDF5", "FEF3C7", "92400E")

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


def pct(cell) -> None:
    cell.number_format = "0.00%"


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
    r.title = "Certificado"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.5, right=0.5, top=0.4, bottom=0.4)

    for col, w in zip("ABCDEFGH", [2.5, 22, 16, 12, 12, 14, 14, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Certificado de retención en la fuente  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:E2")
    r["B2"] = "CERTIFICADO DE RETENCIÓN EN LA FUENTE"
    r["B2"].font = font(16, True, NAVY)
    r["F2"] = "Año gravable"
    r["F2"].font = font(8, True, MUTED)
    r["G2"] = AG
    r["G2"].border = thin
    r["G2"].fill = fill(SOFT)
    r["G2"].font = font(14, True, SKY)

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Modelo de apoyo (art. 381 ET — conceptos distintos a relación laboral). "
        "Para pagos laborales usa el certificado de ingresos y retenciones (Formulario 220 DIAN). "
        "No reemplaza software/canal oficial ni la declaración de retenciones. "
        "Valida plazos del calendario tributario del año de expedición."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 48

    bar(r, 5, "B", "G", "AGENTE RETENEDOR (quien practicó la retención)", SKY)
    for row, lab, val in [
        (6, "Razón social / nombre", "Tu Empresa S.A.S."),
        (7, "NIT", "900.000.000-0"),
        (8, "Dirección", "Calle 100 # 10-20"),
        (9, "Ciudad (donde se consignó)", "Bogotá D.C."),
    ]:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:G{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)

    bar(r, 11, "B", "G", "SUJETO PASIVO (a quien le retuvieron)", NAVY)
    for row, lab, val in [
        (12, "Nombre / razón social", "Proveedor Ejemplo Ltda"),
        (13, "NIT / C.C.", "800.111.222-3"),
        (14, "Dirección", "Cra 15 # 80-10"),
        (15, "Ciudad", "Medellín"),
    ]:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:G{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)

    bar(r, 17, "B", "G", "DETALLE DE RETENCIONES (celdas grises = editar)", SKY)
    for col, h in [("B", "Concepto"), ("C", "Base"), ("E", "Tarifa"), ("F", "Valor retenido")]:
        r[f"{col}18"] = h
        r[f"{col}18"].font = font(8, True, WHITE)
        r[f"{col}18"].fill = fill(SKY)
        r[f"{col}18"].border = thin
    r.merge_cells("C18:D18")
    r.merge_cells("F18:G18")

    samples = [
        (19, "Servicios generales", 5_000_000, 0.04),
        (20, "Honorarios", 2_000_000, 0.10),  # ejemplo del .docx clásico; editar tarifa vigente
        (21, "", None, None),
        (22, "", None, None),
        (23, "", None, None),
        (24, "", None, None),
    ]
    for row, concepto, base, tarifa in samples:
        r.merge_cells(f"C{row}:D{row}")
        r.merge_cells(f"F{row}:G{row}")
        for col in "BCEFG":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        r[f"B{row}"] = concepto
        if base is not None:
            r[f"C{row}"] = base
            r[f"E{row}"] = tarifa
        money(r[f"C{row}"])
        pct(r[f"E{row}"])
        r[f"F{row}"] = f'=IF(OR(C{row}="",E{row}=""),"",C{row}*E{row})'
        money(r[f"F{row}"])
        r[f"F{row}"].fill = fill(GREEN_BG)

    r["B25"] = "TOTALES"
    r["B25"].font = font(10, True, WHITE)
    r["B25"].fill = fill(NAVY)
    r.merge_cells("C25:D25")
    r["C25"] = "=SUM(C19:C24)"
    money(r["C25"])
    r["C25"].font = font(11, True, WHITE)
    r["C25"].fill = fill(NAVY)
    r["C25"].border = thin
    r.merge_cells("F25:G25")
    r["F25"] = "=SUM(F19:F24)"
    money(r["F25"])
    r["F25"].font = font(12, True, WHITE)
    r["F25"].fill = fill(NAVY)
    r["F25"].border = thin

    r.merge_cells("B27:G28")
    r["B27"] = (
        "Los valores retenidos fueron declarados y consignados oportunamente a la "
        "Dirección de Impuestos y Aduanas Nacionales (texto del formato clásico; "
        "confirma que sea cierto en tu caso)."
    )
    r["B27"].font = font(9, False, MUTED, True)
    r["B27"].alignment = Alignment(wrap_text=True, vertical="top")
    r["B27"].fill = fill(SOFT)

    r["B30"] = "Fecha de expedición"
    r["B30"].font = font(8, True, MUTED)
    r.merge_cells("C30:D30")
    r["C30"] = f"{YEAR}-03-15"
    r["C30"].number_format = "YYYY-MM-DD"
    r["C30"].border = thin
    r["C30"].fill = fill(SOFT)

    bar(r, 32, "B", "G", "FIRMA", SKY)
    r["B33"] = "Representante legal / pagador / agente retenedor"
    r["B33"].font = font(8, True, MUTED)
    r.merge_cells("B34:D34")
    r["B34"].border = thin
    r["E33"] = "Nombre y cargo"
    r["E33"].font = font(8, True, MUTED)
    r.merge_cells("E34:G34")
    r["E34"] = ""
    r["E34"].border = thin
    r["E34"].fill = fill(SOFT)
    r.row_dimensions[34].height = 28

    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar el certificado de retención v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Qué es",
            "Certificado anual (o por solicitud) de retenciones por conceptos distintos "
            "a salarios (art. 381 ET): agente retenedor, retenido, concepto, base y valor.",
        ),
        (
            7,
            "2. Qué NO es",
            "No es el Formulario 220 (ingresos y retenciones laborales). "
            "No sustituye la declaración de retenciones ni el calendario DIAN.",
        ),
        (
            11,
            "3. Pasos",
            "1) Año gravable. 2) Datos del retenedor y del retenido. "
            "3) Líneas de concepto/base/tarifa. 4) Firma. 5) Entrega al beneficiario.",
        ),
        (
            15,
            "4. Relacionados",
            "Carta/certificación del independiente (art. 329) en /descargas para clasificar "
            "retención a contratistas. Más formatos: contabilizalo.com/descargas",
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
