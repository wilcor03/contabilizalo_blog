# -*- coding: utf-8 -*-
"""Recibo de caja menor (desembolso fondo fijo) — ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx"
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


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def build() -> None:
    wb = Workbook()

    # ── Recibo imprimible ──
    r = wb.active
    r.title = "Recibo"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.5, right=0.5, top=0.4, bottom=0.4)

    for col, w in zip("ABCDEFGH", [2.5, 14, 16, 14, 12, 12, 12, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Recibo de caja menor  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:D2")
    r["B2"] = "RECIBO DE CAJA MENOR"
    r["B2"].font = font(18, True, NAVY)
    r["E2"] = "No."
    r["E2"].font = font(9, True, MUTED)
    r.merge_cells("F2:G2")
    r["F2"] = '=Empresa!C6&TEXT(Empresa!C7,"0000")'
    r["F2"].font = font(14, True, SKY)
    r["F2"].fill = fill(SKY_SOFT)
    r["F2"].border = thin
    r["F2"].alignment = Alignment(horizontal="center")

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Soporte de desembolso del fondo fijo de caja menor. "
        "Adjunta factura, tiquete o documento equivalente. "
        "No es recibo de caja de ingresos ni factura de venta."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 36

    bar(r, 5, "B", "G", "DATOS DEL DESEMBOLSO (celdas grises = editar)", SKY)
    r["B6"] = "Empresa"
    r["B6"].font = font(8, True, MUTED)
    r.merge_cells("C6:D6")
    r["C6"] = "=Empresa!C3"
    r["C6"].border = thin
    r["C6"].fill = fill(SOFT)
    r["E6"] = "Ciudad"
    r["E6"].font = font(8, True, MUTED)
    r.merge_cells("F6:G6")
    r["F6"] = "=Empresa!C5"
    r["F6"].border = thin
    r["F6"].fill = fill(SOFT)

    r["B7"] = "Fecha"
    r["B7"].font = font(8, True, MUTED)
    r.merge_cells("C7:D7")
    r["C7"] = f"{YEAR}-03-12"
    r["C7"].number_format = "YYYY-MM-DD"
    r["C7"].border = thin
    r["C7"].fill = fill(SOFT)
    r["E7"] = "Valor $"
    r["E7"].font = font(8, True, MUTED)
    r.merge_cells("F7:G7")
    r["F7"] = 45000
    money(r["F7"])
    r["F7"].border = thin
    r["F7"].fill = fill(SOFT)
    r["F7"].font = font(14, True, NAVY)

    r["B8"] = "Pagado a"
    r["B8"].font = font(8, True, MUTED)
    r.merge_cells("C8:G8")
    r["C8"] = "Tiendita S.A.S."
    r["C8"].border = thin
    r["C8"].fill = fill(SOFT)

    r["B9"] = "NIT / C.C."
    r["B9"].font = font(8, True, MUTED)
    r.merge_cells("C9:D9")
    r["C9"] = "860.333.255-0"
    r["C9"].border = thin
    r["C9"].fill = fill(SOFT)
    r["E9"] = "Tipo soporte"
    r["E9"].font = font(8, True, MUTED)
    r.merge_cells("F9:G9")
    r["F9"] = "Factura"
    r["F9"].border = thin
    r["F9"].fill = fill(SOFT)

    r["B10"] = "No. soporte"
    r["B10"].font = font(8, True, MUTED)
    r.merge_cells("C10:D10")
    r["C10"] = "8520"
    r["C10"].border = thin
    r["C10"].fill = fill(SOFT)
    r["E10"] = "Cuenta / código"
    r["E10"].font = font(8, True, MUTED)
    r.merge_cells("F10:G10")
    r["F10"] = "5195 Gastos menores"
    r["F10"].border = thin
    r["F10"].fill = fill(SOFT)

    bar(r, 12, "B", "G", "CONCEPTO", NAVY)
    r.merge_cells("B13:G14")
    r["B13"] = "Compra de elementos de aseo para la oficina"
    r["B13"].border = thin
    r["B13"].fill = fill(SOFT)
    r["B13"].alignment = Alignment(wrap_text=True, vertical="top")

    r["B16"] = "Valor en letras (escribir a mano o digitar)"
    r["B16"].font = font(8, True, MUTED)
    r.merge_cells("B17:G17")
    r["B17"] = "Cuarenta y cinco mil pesos m/cte"
    r["B17"].border = thin
    r["B17"].fill = fill(SOFT)

    bar(r, 19, "B", "G", "FIRMAS", SKY)
    r["B20"] = "Recibido / beneficiario"
    r["B20"].font = font(8, True, MUTED)
    r.merge_cells("B21:C21")
    r["B21"] = ""
    r["B21"].border = thin
    r["D20"] = "Aprobado"
    r["D20"].font = font(8, True, MUTED)
    r.merge_cells("D21:E21")
    r["D21"] = ""
    r["D21"].border = thin
    r["F20"] = "Caja menor"
    r["F20"].font = font(8, True, MUTED)
    r.merge_cells("F21:G21")
    r["F21"] = ""
    r["F21"].border = thin
    r.row_dimensions[21].height = 28

    r.merge_cells("B23:G23")
    r["B23"] = (
        "Conserva este recibo con el soporte original. "
        "Al reembolsar el fondo, inclúyelo en el arqueo / solicitud de reembolso."
    )
    r["B23"].font = font(8, False, MUTED, True)

    # ── Registro ──
    reg = wb.create_sheet("Registro")
    reg.sheet_view.showGridLines = False
    for col, w in zip("ABCDEFGHI", [3, 12, 11, 22, 16, 14, 12, 12, 14]):
        reg.column_dimensions[col].width = w
    bar(reg, 1, "B", "I", f"Registro de recibos de caja menor · {YEAR}")
    headers = [
        ("B3", "No."),
        ("C3", "Fecha"),
        ("D3", "Pagado a"),
        ("E3", "Concepto"),
        ("F3", "Soporte"),
        ("G3", "Valor"),
        ("H3", "Cuenta"),
        ("I3", "Estado"),
    ]
    for coord, text in headers:
        reg[coord] = text
        reg[coord].font = font(8, True, WHITE)
        reg[coord].fill = fill(SKY)
        reg[coord].border = thin

    samples = [
        ("CM-0001", f"{YEAR}-03-05", "Tiendita S.A.S.", "Elementos de aseo", "Fac. 8520", 45000, "5195", "Definitivo"),
        ("CM-0002", f"{YEAR}-03-06", "El Supermercado", "Cafetería", "Fac. 663", 70760, "5195", "Definitivo"),
        ("CM-0003", f"{YEAR}-03-08", "Jairo Rincón", "Taxi diligencia", "Recibo", 12000, "5195", "Provisional"),
    ]
    for i, row_data in enumerate(samples):
        row = 4 + i
        for col, val in zip("BCDEFGHI", row_data):
            reg[f"{col}{row}"] = val
            reg[f"{col}{row}"].border = thin
            reg[f"{col}{row}"].fill = fill(SOFT)
        money(reg[f"G{row}"])
        reg[f"C{row}"].number_format = "YYYY-MM-DD"

    for row in range(7, 25):
        for col in "BCDEFGHI":
            reg[f"{col}{row}"].border = thin
            reg[f"{col}{row}"].fill = fill(SOFT)
        money(reg[f"G{row}"])
        reg[f"C{row}"].number_format = "YYYY-MM-DD"

    reg["B26"] = "Total registrado"
    reg["B26"].font = font(10, True, WHITE)
    reg["B26"].fill = fill(NAVY)
    reg.merge_cells("B26:F26")
    reg["G26"] = "=SUM(G4:G24)"
    money(reg["G26"])
    reg["G26"].font = font(11, True, WHITE)
    reg["G26"].fill = fill(NAVY)
    reg["G26"].border = thin

    # ── Empresa ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 32
    emp.column_dimensions["C"].width = 28
    bar(emp, 1, "B", "C", f"Empresa / fondo de caja menor · {YEAR}")
    rows = [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "Prefijo recibos", "CM-"),
        (7, "Próximo consecutivo", 4),
        (8, "Monto fondo fijo", 400000),
        (9, "Responsable caja menor", "Susana Pérez"),
    ]
    for row, lab, val in rows:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)
    money(emp["C8"])
    emp["C7"].font = font(11, True, NAVY)
    emp["C8"].font = font(11, True, NAVY)

    emp.merge_cells("B11:C13")
    emp["B11"] = (
        "Caja menor = fondo fijo para gastos menores. "
        "Cada desembolso debe tener soporte. "
        "Al reponer el fondo usa el formato de arqueo / reembolso en /descargas."
    )
    emp["B11"].font = font(8, False, MUTED, True)
    emp["B11"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 22, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar el recibo de caja menor v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Para qué sirve",
            "Documentar un pago hecho con dinero de la caja menor cuando necesitas "
            "detalle del desembolso o un soporte transitorio mientras llega la factura/tiquete.",
        ),
        (
            7,
            "2. Pasos",
            "1) Empresa: fondo, prefijo y consecutivo. "
            "2) Recibo: beneficiario, valor, concepto y soporte. "
            "3) Firma recibido + aprobado + cajero. "
            "4) Anota el movimiento en Registro.",
        ),
        (
            11,
            "3. No confundir",
            "Recibo de caja / ingreso = dinero que ENTRA a la empresa. "
            "Recibo de caja menor = dinero que SALE del fondo fijo. "
            "Tampoco reemplaza la factura electrónica cuando la operación la exige.",
        ),
        (
            15,
            "4. Relacionados",
            "Arqueo de caja menor y arqueo/reembolso en contabilizalo.com/descargas. "
            "Adjunta este recibo al paquete de reembolso.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb._sheets = [r, reg, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
