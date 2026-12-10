# -*- coding: utf-8 -*-
"""Tarjeta kardex de inventarios — ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx"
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

CONCEPTOS = (
    "Inventario inicial,Compra,Venta,Devolución en venta,Devolución en compra,Ajuste entrada,Ajuste salida"
)


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def money(cell) -> None:
    cell.number_format = '"$"#,##0.00'


def qty(cell) -> None:
    cell.number_format = "#,##0.00"


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def header_cell(ws, coord, text, bg=SKY):
    c = ws[coord]
    c.value = text
    c.font = font(7, True, WHITE)
    c.fill = fill(bg)
    c.border = thin
    c.alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")


def build_promedio(wb: Workbook) -> None:
    r = wb.active
    r.title = "Kardex_Promedio"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "landscape"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.35, right=0.35, top=0.3, bottom=0.3)

    widths = {
        "A": 2.5,
        "B": 4,
        "C": 11,
        "D": 16,
        "E": 11,
        "F": 9,
        "G": 11,
        "H": 12,
        "I": 9,
        "J": 11,
        "K": 12,
        "L": 9,
        "M": 11,
        "N": 12,
        "O": 2.5,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(
        r,
        1,
        "B",
        "N",
        f"ConTabilizalo.com  ·  Kardex de inventarios (promedio ponderado)  ·  v2.0 · {YEAR}",
    )
    r.merge_cells("B2:H2")
    r["B2"] = "TARJETA KARDEX"
    r["B2"].font = font(18, True, NAVY)
    r["I2"] = "Método"
    r["I2"].font = font(9, True, MUTED)
    r.merge_cells("J2:N2")
    r["J2"] = "Promedio ponderado"
    r["J2"].font = font(11, True, GREEN)
    r["J2"].fill = fill(GREEN_BG)
    r["J2"].border = thin

    r.merge_cells("B3:N3")
    r["B3"] = (
        "Una tarjeta por producto. Costo de salida = costo unitario del saldo anterior. "
        "Entradas: digita cantidad y valor unitario. Salidas: digita solo cantidad "
        "(el VU se toma del saldo). No es software de inventarios ni reemplaza NIIF/política contable."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 38

    # Cabecera producto
    bar(r, 5, "B", "N", "PRODUCTO Y EMPRESA (celdas grises = editar)", SKY)
    fields = [
        (6, "B", "Empresa", "C", "F", "=Parametros!C3"),
        (6, "G", "NIT", "H", "I", "=Parametros!C4"),
        (6, "J", "Responsable", "K", "N", "Almacén"),
        (7, "B", "Producto", "C", "F", "Resma papel carta"),
        (7, "G", "Código", "H", "I", "INV-001"),
        (7, "J", "Unidad", "K", "N", "Unidad"),
        (8, "B", "Cant. mínima", "C", "D", 20),
        (8, "E", "Cant. máxima", "F", "G", 200),
        (8, "H", "Ubicación", "I", "N", "Bodega 1"),
    ]
    for row, la, lab, va, ve, val in fields:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)

    # Encabezados movimientos
    bar(r, 10, "B", "N", "MOVIMIENTOS", NAVY)
    r.row_dimensions[11].height = 18
    r.row_dimensions[12].height = 28

    # Grupo headers
    for a, b, text, bg in [
        ("F", "H", "ENTRADAS", GREEN),
        ("I", "K", "SALIDAS", ROSE),
        ("L", "N", "SALDOS", SKY),
    ]:
        r.merge_cells(f"{a}11:{b}11")
        r[f"{a}11"] = text
        r[f"{a}11"].font = font(8, True, WHITE)
        r[f"{a}11"].fill = fill(bg)
        r[f"{a}11"].alignment = Alignment(horizontal="center")

    headers = [
        ("B12", "#"),
        ("C12", "Fecha"),
        ("D12", "Concepto"),
        ("E12", "Doc / factura"),
        ("F12", "Cant."),
        ("G12", "Vr. unit."),
        ("H12", "Vr. total"),
        ("I12", "Cant."),
        ("J12", "Vr. unit."),
        ("K12", "Vr. total"),
        ("L12", "Cant."),
        ("M12", "Vr. unit."),
        ("N12", "Vr. total"),
    ]
    for coord, text in headers:
        header_cell(r, coord, text)

    dv = DataValidation(type="list", formula1=f'"{CONCEPTOS}"', allow_blank=True)
    r.add_data_validation(dv)

    # Sample movements (promedio)
    # Row 13: inventario inicial 100 @ 2500
    # Row 14: compra 50 @ 2800
    # Row 15: venta 40 (cost from saldo)
    # Row 16: compra 30 @ 3000
    # Row 17: venta 25
    samples = [
        (13, f"{YEAR}-01-05", "Inventario inicial", "II-001", 100, 2500, None),
        (14, f"{YEAR}-01-12", "Compra", "FC-104", 50, 2800, None),
        (15, f"{YEAR}-01-20", "Venta", "FV-220", None, None, 40),
        (16, f"{YEAR}-02-03", "Compra", "FC-118", 30, 3000, None),
        (17, f"{YEAR}-02-15", "Venta", "FV-241", None, None, 25),
    ]

    first, last = 13, 37
    for row in range(first, last + 1):
        r[f"B{row}"] = row - first + 1
        r[f"B{row}"].font = font(8, False, MUTED)
        r[f"B{row}"].border = thin
        r[f"B{row}"].alignment = Alignment(horizontal="center")

        for col in "CDEFGHIJKLMN":
            r[f"{col}{row}"].border = thin

        r[f"C{row}"].number_format = "YYYY-MM-DD"
        r[f"C{row}"].fill = fill(SOFT)
        r[f"D{row}"].fill = fill(SOFT)
        r[f"E{row}"].fill = fill(SOFT)
        r[f"F{row}"].fill = fill(SOFT)
        r[f"G{row}"].fill = fill(SOFT)
        r[f"I{row}"].fill = fill(SOFT)
        # J salida VU auto — not soft edit for promedio (formula)
        qty(r[f"F{row}"])
        money(r[f"G{row}"])
        money(r[f"H{row}"])
        qty(r[f"I{row}"])
        money(r[f"J{row}"])
        money(r[f"K{row}"])
        qty(r[f"L{row}"])
        money(r[f"M{row}"])
        money(r[f"N{row}"])

        # Totales entrada/salida
        r[f"H{row}"] = f'=IF(F{row}="","",F{row}*G{row})'
        # Salida VU = saldo unitario anterior (promedio)
        if row == first:
            r[f"J{row}"] = f'=IF(I{row}="","",IF(G{row}="",0,G{row}))'
        else:
            r[f"J{row}"] = f'=IF(I{row}="","",M{row-1})'
        r[f"K{row}"] = f'=IF(I{row}="","",I{row}*J{row})'

        # Saldos
        if row == first:
            r[f"L{row}"] = f'=IF(AND(F{row}="",I{row}=""),"",N(F{row})-N(I{row}))'
            r[f"N{row}"] = f'=IF(AND(F{row}="",I{row}=""),"",N(H{row})-N(K{row}))'
        else:
            r[f"L{row}"] = (
                f'=IF(AND(F{row}="",I{row}="",D{row}=""),"",'
                f'N(L{row-1})+N(F{row})-N(I{row}))'
            )
            r[f"N{row}"] = (
                f'=IF(AND(F{row}="",I{row}="",D{row}=""),"",'
                f'N(N{row-1})+N(H{row})-N(K{row}))'
            )
        r[f"M{row}"] = f'=IF(OR(L{row}="",L{row}=0),"",N{row}/L{row})'
        r[f"L{row}"].fill = fill(SKY_SOFT)
        r[f"M{row}"].fill = fill(SKY_SOFT)
        r[f"N{row}"].fill = fill(SKY_SOFT)

        dv.add(r[f"D{row}"])

    for row, fecha, concepto, doc, ent_c, ent_vu, sal_c in samples:
        r[f"C{row}"] = fecha
        r[f"D{row}"] = concepto
        r[f"E{row}"] = doc
        if ent_c is not None:
            r[f"F{row}"] = ent_c
            r[f"G{row}"] = ent_vu
        if sal_c is not None:
            r[f"I{row}"] = sal_c

    # Totales
    tot = last + 2
    r[f"B{tot}"] = "TOTALES (entradas / salidas)"
    r[f"B{tot}"].font = font(10, True, WHITE)
    r[f"B{tot}"].fill = fill(NAVY)
    r.merge_cells(f"B{tot}:E{tot}")
    r[f"F{tot}"] = f"=SUM(F{first}:F{last})"
    r[f"H{tot}"] = f"=SUM(H{first}:H{last})"
    r[f"I{tot}"] = f"=SUM(I{first}:I{last})"
    r[f"K{tot}"] = f"=SUM(K{first}:K{last})"
    for col in ("F", "H", "I", "K"):
        r[f"{col}{tot}"].font = font(10, True, WHITE)
        r[f"{col}{tot}"].fill = fill(NAVY)
        r[f"{col}{tot}"].border = thin
    qty(r[f"F{tot}"])
    money(r[f"H{tot}"])
    qty(r[f"I{tot}"])
    money(r[f"K{tot}"])

    r.merge_cells(f"L{tot}:M{tot}")
    r[f"L{tot}"] = "Saldo final →"
    r[f"L{tot}"].font = font(10, True, WHITE)
    r[f"L{tot}"].fill = fill(GREEN)
    r[f"L{tot}"].alignment = Alignment(horizontal="right")
    # last non-empty saldo: use last sample row for display hint; formula looks up last L/N with data
    r[f"N{tot}"] = f'=LOOKUP(2,1/(L{first}:L{last}<>""),N{first}:N{last})'
    money(r[f"N{tot}"])
    r[f"N{tot}"].font = font(11, True, WHITE)
    r[f"N{tot}"].fill = fill(GREEN)
    r[f"N{tot}"].border = thin

    alert = tot + 2
    r.merge_cells(f"B{alert}:N{alert}")
    r[f"B{alert}"] = (
        f'=IF(AND(ISNUMBER(LOOKUP(2,1/(L{first}:L{last}<>""),L{first}:L{last})),ISNUMBER(C8),'
        f'LOOKUP(2,1/(L{first}:L{last}<>""),L{first}:L{last})<C8),'
        '"Saldo en unidades por debajo del mínimo configurado.",'
        '"Tip: duplica esta hoja por cada producto. Para PEPS usa la hoja Kardex_PEPS.")'
    )
    r[f"B{alert}"].font = font(8, False, MUTED, True)


def build_peps(wb: Workbook) -> None:
    r = wb.create_sheet("Kardex_PEPS")
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "landscape"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1

    widths = {
        "A": 2.5,
        "B": 4,
        "C": 11,
        "D": 16,
        "E": 10,
        "F": 9,
        "G": 11,
        "H": 12,
        "I": 9,
        "J": 11,
        "K": 12,
        "L": 9,
        "M": 11,
        "N": 12,
        "O": 3,
        "P": 12,
        "Q": 9,
        "R": 11,
        "S": 12,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "N", f"ConTabilizalo.com  ·  Kardex PEPS (primeras entradas, primeras salidas)  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:H2")
    r["B2"] = "TARJETA KARDEX · PEPS"
    r["B2"].font = font(16, True, NAVY)
    r.merge_cells("I2:N2")
    r["I2"] = "Método: PEPS / FIFO"
    r["I2"].font = font(11, True, ROSE)
    r["I2"].fill = fill(ROSE_BG)

    r.merge_cells("B3:N3")
    r["B3"] = (
        "En PEPS la salida se valora con el costo de la capa (lote) más antigua con saldo. "
        "Registra capas a la derecha; en cada venta indica el Vr. unit. de la capa que consumes. "
        "Si una venta cruza varias capas, divide en dos renglones."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 40

    bar(r, 5, "B", "N", "PRODUCTO", SKY)
    for row, la, lab, va, ve, val in [
        (6, "B", "Producto", "C", "F", "Resma papel carta"),
        (6, "G", "Código", "H", "I", "INV-001"),
        (6, "J", "Unidad", "K", "N", "Unidad"),
    ]:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)

    bar(r, 8, "B", "N", "MOVIMIENTOS (en salidas escribe el VU de la capa PEPS)", NAVY)
    r.row_dimensions[9].height = 18
    r.row_dimensions[10].height = 28
    for a, b, text, bg in [
        ("F", "H", "ENTRADAS", GREEN),
        ("I", "K", "SALIDAS", ROSE),
        ("L", "N", "SALDOS", SKY),
    ]:
        r.merge_cells(f"{a}9:{b}9")
        r[f"{a}9"] = text
        r[f"{a}9"].font = font(8, True, WHITE)
        r[f"{a}9"].fill = fill(bg)
        r[f"{a}9"].alignment = Alignment(horizontal="center")

    for coord, text in [
        ("B10", "#"),
        ("C10", "Fecha"),
        ("D10", "Concepto"),
        ("E10", "Doc"),
        ("F10", "Cant."),
        ("G10", "Vr. unit."),
        ("H10", "Vr. total"),
        ("I10", "Cant."),
        ("J10", "Vr. unit."),
        ("K10", "Vr. total"),
        ("L10", "Cant."),
        ("M10", "Vr. unit."),
        ("N10", "Vr. total"),
    ]:
        header_cell(r, coord, text)

    dv = DataValidation(type="list", formula1=f'"{CONCEPTOS}"', allow_blank=True)
    r.add_data_validation(dv)

    # Samples PEPS:
    # 1) II 100 @ 2500
    # 2) Compra 50 @ 2800
    # 3) Venta 40 @ 2500 (from first layer)
    # 4) Venta 70: 60@2500 + 10@2800 → two rows
    samples = [
        (11, f"{YEAR}-01-05", "Inventario inicial", "II-001", 100, 2500, None, None),
        (12, f"{YEAR}-01-12", "Compra", "FC-104", 50, 2800, None, None),
        (13, f"{YEAR}-01-20", "Venta", "FV-220", None, None, 40, 2500),
        (14, f"{YEAR}-02-10", "Venta", "FV-255a", None, None, 60, 2500),
        (15, f"{YEAR}-02-10", "Venta", "FV-255b", None, None, 10, 2800),
    ]

    first, last = 11, 30
    for row in range(first, last + 1):
        r[f"B{row}"] = row - first + 1
        r[f"B{row}"].font = font(8, False, MUTED)
        r[f"B{row}"].border = thin
        for col in "CDEFGHIJKLMN":
            r[f"{col}{row}"].border = thin
        r[f"C{row}"].number_format = "YYYY-MM-DD"
        r[f"C{row}"].fill = fill(SOFT)
        r[f"D{row}"].fill = fill(SOFT)
        r[f"E{row}"].fill = fill(SOFT)
        r[f"F{row}"].fill = fill(SOFT)
        r[f"G{row}"].fill = fill(SOFT)
        r[f"I{row}"].fill = fill(SOFT)
        r[f"J{row}"].fill = fill(SOFT)  # manual VU in PEPS
        qty(r[f"F{row}"])
        money(r[f"G{row}"])
        money(r[f"H{row}"])
        qty(r[f"I{row}"])
        money(r[f"J{row}"])
        money(r[f"K{row}"])
        qty(r[f"L{row}"])
        money(r[f"M{row}"])
        money(r[f"N{row}"])

        r[f"H{row}"] = f'=IF(F{row}="","",F{row}*G{row})'
        r[f"K{row}"] = f'=IF(OR(I{row}="",J{row}=""),"",I{row}*J{row})'
        if row == first:
            r[f"L{row}"] = f'=IF(AND(F{row}="",I{row}=""),"",N(F{row})-N(I{row}))'
            r[f"N{row}"] = f'=IF(AND(F{row}="",I{row}=""),"",N(H{row})-N(K{row}))'
        else:
            r[f"L{row}"] = (
                f'=IF(AND(F{row}="",I{row}="",D{row}=""),"",'
                f'N(L{row-1})+N(F{row})-N(I{row}))'
            )
            r[f"N{row}"] = (
                f'=IF(AND(F{row}="",I{row}="",D{row}=""),"",'
                f'N(N{row-1})+N(H{row})-N(K{row}))'
            )
        r[f"M{row}"] = f'=IF(OR(L{row}="",L{row}=0),"",N{row}/L{row})'
        r[f"L{row}"].fill = fill(SKY_SOFT)
        r[f"M{row}"].fill = fill(SKY_SOFT)
        r[f"N{row}"].fill = fill(SKY_SOFT)
        dv.add(r[f"D{row}"])

    for row, fecha, concepto, doc, ent_c, ent_vu, sal_c, sal_vu in samples:
        r[f"C{row}"] = fecha
        r[f"D{row}"] = concepto
        r[f"E{row}"] = doc
        if ent_c is not None:
            r[f"F{row}"] = ent_c
            r[f"G{row}"] = ent_vu
        if sal_c is not None:
            r[f"I{row}"] = sal_c
            r[f"J{row}"] = sal_vu

    # Capas panel
    bar(r, 5, "P", "S", "CAPAS / LOTES (control PEPS)", ROSE)
    r["P6"] = "Fecha capa"
    r["Q6"] = "Cant. rest."
    r["R6"] = "Vr. unit."
    r["S6"] = "Valor"
    for col in "PQRS":
        header_cell(r, f"{col}6", r[f"{col}6"].value, ROSE)

    capas = [
        (7, f"{YEAR}-01-05", 0, 2500),  # after sales: 100-40-60=0
        (8, f"{YEAR}-01-12", 40, 2800),  # 50-10=40
    ]
    for row in range(7, 16):
        for col in "PQRS":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        r[f"P{row}"].number_format = "YYYY-MM-DD"
        qty(r[f"Q{row}"])
        money(r[f"R{row}"])
        r[f"S{row}"] = f'=IF(OR(Q{row}="",R{row}=""),"",Q{row}*R{row})'
        money(r[f"S{row}"])

    for row, fecha, cant, vu in capas:
        r[f"P{row}"] = fecha
        r[f"Q{row}"] = cant
        r[f"R{row}"] = vu

    r["P17"] = "Saldo capas (uds)"
    r["P17"].font = font(8, True, MUTED)
    r["Q17"] = "=SUM(Q7:Q15)"
    qty(r["Q17"])
    r["Q17"].fill = fill(GREEN_BG)
    r["Q17"].border = thin
    r["R17"] = "Valor capas"
    r["R17"].font = font(8, True, MUTED)
    r["S17"] = "=SUM(S7:S15)"
    money(r["S17"])
    r["S17"].fill = fill(GREEN_BG)
    r["S17"].border = thin

    r.merge_cells("P19:S21")
    r["P19"] = (
        "Actualiza «Cant. rest.» de cada capa al vender. "
        "La capa más antigua con cantidad > 0 define el VU de la siguiente salida. "
        "El saldo del kardex (L/N) debe cuadrar con Q17/S17."
    )
    r["P19"].font = font(8, False, MUTED, True)
    r["P19"].alignment = Alignment(wrap_text=True, vertical="top")


def build_parametros(wb: Workbook) -> None:
    p = wb.create_sheet("Parametros")
    p.sheet_view.showGridLines = False
    p.column_dimensions["A"].width = 3
    p.column_dimensions["B"].width = 34
    p.column_dimensions["C"].width = 28
    bar(p, 1, "B", "C", f"Parámetros kardex · {YEAR}")
    rows = [
        (3, "Razón social / empresa", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "Política de inventario", "Promedio ponderado"),
        (7, "Moneda", "COP"),
    ]
    for row, lab, val in rows:
        p[f"B{row}"] = lab
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
    dv = DataValidation(
        type="list",
        formula1='"Promedio ponderado,PEPS"',
        allow_blank=False,
    )
    p.add_data_validation(dv)
    dv.add(p["C6"])

    p.merge_cells("B9:C12")
    p["B9"] = (
        "Elige el método según tu política contable (NIIF para Pymes / PCGA aplicables). "
        "Sé consistente: no mezcles PEPS y promedio en el mismo producto. "
        "Esta plantilla es de control interno (extracontable de apoyo); "
        "el asiento de costo de ventas va en tu libro diario / software."
    )
    p["B9"].font = font(8, False, MUTED, True)
    p["B9"].alignment = Alignment(wrap_text=True, vertical="top")


def build_instrucciones(wb: Workbook) -> None:
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 12]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar el kardex v2.0 · Contabilizalo {YEAR}")

    blocks = [
        (
            3,
            "1. Qué es el kardex",
            "Documento de control de existencias por producto: entradas, salidas y saldo "
            "en unidades y en valor. Sirve para saber qué hay en bodega y a qué costo.",
        ),
        (
            7,
            "2. Promedio ponderado (hoja Kardex_Promedio)",
            "Cada compra actualiza el costo unitario del saldo. "
            "Al vender, el VU de salida = VU del saldo anterior (automático). "
            "Digita cantidad y VU solo en entradas; en salidas solo la cantidad.",
        ),
        (
            11,
            "3. PEPS (hoja Kardex_PEPS)",
            "Las primeras unidades que entran son las primeras que salen. "
            "Mantén el panel de capas: al vender, usa el VU de la capa más antigua "
            "con saldo. Si la venta supera una capa, parte el movimiento en dos renglones.",
        ),
        (
            15,
            "4. Conceptos",
            "Inventario inicial y Compra = entradas. Venta = salida. "
            "Devolución en venta = entra mercancía. Devolución en compra = sale. "
            "Ajustes: diferencias de inventario físico.",
        ),
        (
            19,
            "5. Límites",
            "No gestiona múltiples bodegas, series ni integración DIAN. "
            "Para un sistema más completo revisa también ADMIX en /descargas. "
            "Más formatos: https://contabilizalo.com/descargas",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")


def build() -> None:
    wb = Workbook()
    build_promedio(wb)
    build_peps(wb)
    build_parametros(wb)
    build_instrucciones(wb)
    # Order sheets
    order = ["Kardex_Promedio", "Kardex_PEPS", "Parametros", "Instrucciones"]
    wb._sheets = [wb[name] for name in order]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
