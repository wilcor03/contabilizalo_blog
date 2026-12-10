# -*- coding: utf-8 -*-
"""Arqueo de caja menor (conteo + cuadre) — ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx"
YEAR = datetime.now().year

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

# Denominaciones vigentes Colombia (uso práctico)
BILLETES = [100_000, 50_000, 20_000, 10_000, 5_000, 2_000]
MONEDAS = [1_000, 500, 200, 100, 50]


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
    r.title = "Arqueo"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.35, bottom=0.35)

    for col, w in zip("ABCDEFGH", [2.5, 22, 12, 14, 14, 14, 14, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Arqueo de caja menor  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:D2")
    r["B2"] = "ARQUEO DE CAJA MENOR"
    r["B2"].font = font(18, True, NAVY)
    r["E2"] = "No."
    r["E2"].font = font(9, True, MUTED)
    r.merge_cells("F2:G2")
    r["F2"] = "001"
    r["F2"].border = thin
    r["F2"].fill = fill(SOFT)
    r["F2"].font = font(12, True, SKY)

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Conteo de efectivo vs fondo fijo. "
        "Documenta sobrante o faltante. "
        "Para listar gastos y solicitar reposición usa el formato de arqueo y reembolso."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 36

    bar(r, 5, "B", "G", "CABECERA (celdas grises = editar)", SKY)
    fields = [
        (6, "B", "Empresa / sede", "C", "D", "Bogotá D.C."),
        (6, "E", "Fecha", "F", "G", f"{YEAR}-03-15"),
        (7, "B", "Responsable caja", "C", "D", "Susana Pérez"),
        (7, "E", "Quién arquea", "F", "G", "Auditoría interna"),
        (8, "B", "Monto fondo fijo", "C", "D", 400_000),
    ]
    for row, la, lab, va, ve, val in fields:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)
    r["F6"].number_format = "YYYY-MM-DD"
    money(r["C8"])
    r["C8"].font = font(12, True, NAVY)

    # Billetes
    bar(r, 10, "B", "D", "BILLETES", GREEN)
    r["B11"] = "Denominación"
    r["C11"] = "Cantidad"
    r["D11"] = "Subtotal"
    for col in "BCD":
        r[f"{col}11"].font = font(8, True, WHITE)
        r[f"{col}11"].fill = fill(SKY)
        r[f"{col}11"].border = thin

    # Sample counts matching spirit of v1 (~35k bills)
    bill_qty = {100_000: 0, 50_000: 0, 20_000: 0, 10_000: 2, 5_000: 2, 2_000: 2}
    for i, den in enumerate(BILLETES):
        row = 12 + i
        r[f"B{row}"] = den
        money(r[f"B{row}"])
        r[f"B{row}"].border = thin
        r[f"C{row}"] = bill_qty.get(den, 0)
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)
        r[f"D{row}"] = f"=B{row}*C{row}"
        money(r[f"D{row}"])
        r[f"D{row}"].border = thin
    r["B18"] = "Subtotal billetes"
    r["B18"].font = font(9, True, MUTED)
    r["D18"] = "=SUM(D12:D17)"
    money(r["D18"])
    r["D18"].fill = fill(GREEN_BG)
    r["D18"].border = thin
    r["D18"].font = font(10, True, GREEN)

    # Monedas
    bar(r, 10, "E", "G", "MONEDAS", SKY)
    r["E11"] = "Denominación"
    r["F11"] = "Cantidad"
    r["G11"] = "Subtotal"
    for col in "EFG":
        r[f"{col}11"].font = font(8, True, WHITE)
        r[f"{col}11"].fill = fill(SKY)
        r[f"{col}11"].border = thin

    coin_qty = {1_000: 1, 500: 0, 200: 2, 100: 1, 50: 3}
    for i, den in enumerate(MONEDAS):
        row = 12 + i
        r[f"E{row}"] = den
        money(r[f"E{row}"])
        r[f"E{row}"].border = thin
        r[f"F{row}"] = coin_qty.get(den, 0)
        r[f"F{row}"].border = thin
        r[f"F{row}"].fill = fill(SOFT)
        r[f"G{row}"] = f"=E{row}*F{row}"
        money(r[f"G{row}"])
        r[f"G{row}"].border = thin
    r["E17"] = "Subtotal monedas"
    r["E17"].font = font(9, True, MUTED)
    r.merge_cells("E17:F17")
    r["G17"] = "=SUM(G12:G16)"
    money(r["G17"])
    r["G17"].fill = fill(GREEN_BG)
    r["G17"].border = thin
    r["G17"].font = font(10, True, GREEN)

    # Cuadre
    bar(r, 20, "B", "G", "CUADRE DEL FONDO", NAVY)
    r["B21"] = "1. Total efectivo contado"
    r["B21"].font = font(9)
    r.merge_cells("E21:G21")
    r["E21"] = "=D18+G17"
    money(r["E21"])
    r["E21"].border = thin
    r["E21"].font = font(11, True, NAVY)
    r["E21"].fill = fill(SKY_SOFT)

    r["B22"] = "2. Total recibos definitivos (soportes)"
    r["B22"].font = font(9)
    r.merge_cells("E22:G22")
    r["E22"] = 364_320  # editable summary; detail lives in reembolso format
    money(r["E22"])
    r["E22"].border = thin
    r["E22"].fill = fill(SOFT)

    r["B23"] = "3. Total recibos provisionales"
    r["B23"].font = font(9)
    r.merge_cells("E23:G23")
    r["E23"] = 0
    money(r["E23"])
    r["E23"].border = thin
    r["E23"].fill = fill(SOFT)

    r["B24"] = "4. Ajuste al peso (opcional)"
    r["B24"].font = font(9)
    r.merge_cells("E24:G24")
    r["E24"] = 30
    money(r["E24"])
    r["E24"].border = thin
    r["E24"].fill = fill(SOFT)

    r["B25"] = "5. Total caja (1+2+3+4)"
    r["B25"].font = font(10, True)
    r.merge_cells("E25:G25")
    r["E25"] = "=E21+E22+E23+E24"
    money(r["E25"])
    r["E25"].border = thin
    r["E25"].font = font(12, True, WHITE)
    r["E25"].fill = fill(NAVY)

    r["B26"] = "6. Diferencia vs fondo (5 − fondo)"
    r["B26"].font = font(10, True)
    r.merge_cells("E26:G26")
    r["E26"] = "=E25-C8"
    money(r["E26"])
    r["E26"].border = thin
    r["E26"].font = font(12, True, ROSE)
    r["E26"].fill = fill(ROSE_BG)

    r.merge_cells("B27:G27")
    r["B27"] = (
        '=IF(E26=0,"Cuadre OK: total caja = fondo fijo.",'
        'IF(E26>0,"Sobrante: investiga o registra según política.",'
        '"Faltante: investiga o registra según política."))'
    )
    r["B27"].font = font(9, True, AMBER_TXT)
    r["B27"].fill = fill(AMBER)

    r.merge_cells("B29:G29")
    r["B29"] = (
        "Los totales de recibos (filas 2 y 3) se digitan aquí como resumen. "
        "El detalle con IVA y beneficiarios está en el formato de arqueo y reembolso."
    )
    r["B29"].font = font(8, False, MUTED, True)
    r["B29"].alignment = Alignment(wrap_text=True)
    r.row_dimensions[29].height = 30

    bar(r, 31, "B", "G", "FIRMAS", SKY)
    r["B32"] = "Responsable caja menor"
    r["B32"].font = font(8, True, MUTED)
    r.merge_cells("B33:C33")
    r["B33"] = ""
    r["B33"].border = thin
    r["D32"] = "Quién realizó el arqueo"
    r["D32"].font = font(8, True, MUTED)
    r.merge_cells("D33:E33")
    r["D33"] = ""
    r["D33"].border = thin
    r["F32"] = "Vo.Bo."
    r["F32"].font = font(8, True, MUTED)
    r.merge_cells("F33:G33")
    r["F33"] = ""
    r["F33"].border = thin
    r.row_dimensions[33].height = 28

    r["B35"] = "Observaciones"
    r["B35"].font = font(8, True, MUTED)
    r.merge_cells("B36:G37")
    r["B36"] = ""
    r["B36"].border = thin
    r["B36"].fill = fill(SOFT)

    # Instrucciones
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 22, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo hacer el arqueo de caja menor v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Qué es",
            "Verificar que el efectivo contado + soportes de gasto (definitivos y provisionales) "
            "suman el monto del fondo fijo. La diferencia es sobrante o faltante.",
        ),
        (
            7,
            "2. Pasos",
            "1) Indica fondo, sede y responsables. "
            "2) Cuenta billetes y monedas. "
            "3) Resume totales de recibos (detalle en formato reembolso). "
            "4) Revisa diferencia y firma.",
        ),
        (
            11,
            "3. Fórmulas",
            "Efectivo = billetes + monedas. "
            "Total caja = efectivo + recibos definitivos + provisionales + ajuste. "
            "Diferencia = total caja − fondo fijo (ideal = 0).",
        ),
        (
            15,
            "4. Relacionados",
            "Recibo de caja menor (cada desembolso) y arqueo/reembolso "
            "(lista de gastos + total a reintegrar) en contabilizalo.com/descargas.",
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
