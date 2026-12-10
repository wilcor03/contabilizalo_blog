# -*- coding: utf-8 -*-
"""Documento equivalente (pedagógico) — ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx

Basado en el formato histórico Contabilizalo (Dec. 522/2003 / regímenes antiguos).
NO es el documento soporte electrónico DIAN vigente para muchas compras.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx"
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


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def money(cell) -> None:
    cell.number_format = '"$"#,##0'


def pct(cell) -> None:
    cell.number_format = "0%"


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
    r.title = "Documento"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "landscape"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.35, right=0.35, top=0.3, bottom=0.3)

    widths = {
        "A": 2.5,
        "B": 28,
        "C": 14,
        "D": 12,
        "E": 14,
        "F": 12,
        "G": 14,
        "H": 14,
        "I": 2.5,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(
        r,
        1,
        "B",
        "H",
        f"ConTabilizalo.com  ·  Documento equivalente (plantilla pedagógica)  ·  v2.0 · {YEAR}",
    )
    r.merge_cells("B2:E2")
    r["B2"] = "DOCUMENTO EQUIVALENTE"
    r["B2"].font = font(18, True, NAVY)
    r["F2"] = "No."
    r["F2"].font = font(9, True, MUTED)
    r.merge_cells("G2:H2")
    r["G2"] = '=Empresa!C6&TEXT(Empresa!C7,"0000")'
    r["G2"].font = font(14, True, SKY)
    r["G2"].fill = fill(SKY_SOFT)
    r["G2"].border = thin
    r["G2"].alignment = Alignment(horizontal="center")

    r.merge_cells("B3:H3")
    r["B3"] = (
        "AVISO IMPORTANTE: esta plantilla retoma el esquema pedagógico del formato histórico "
        "(adquirente elabora documento al comprar a persona natural / casos del antiguo Dec. 522/2003). "
        "Hoy, en muchos casos, la DIAN exige DOCUMENTO SOPORTE electrónico (distinto de este Excel). "
        "No genera CUFE ni reemplaza obligaciones electrónicas. Confirma tu caso en la DIAN / con tu contador."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 52

    # Adquirente
    bar(r, 5, "B", "H", "ADQUIRENTE (quien compra — elabora el documento)", SKY)
    r["B6"] = "Razón social"
    r["B6"].font = font(8, True, MUTED)
    r.merge_cells("C6:E6")
    r["C6"] = "=Empresa!C3"
    r["C6"].border = thin
    r["C6"].fill = fill(SOFT)
    r["F6"] = "NIT"
    r["F6"].font = font(8, True, MUTED)
    r.merge_cells("G6:H6")
    r["G6"] = "=Empresa!C4"
    r["G6"].border = thin
    r["G6"].fill = fill(SOFT)

    r["B7"] = "Ciudad"
    r["B7"].font = font(8, True, MUTED)
    r.merge_cells("C7:E7")
    r["C7"] = "=Empresa!C5"
    r["C7"].border = thin
    r["C7"].fill = fill(SOFT)
    r["F7"] = "Fecha operación"
    r["F7"].font = font(8, True, MUTED)
    r.merge_cells("G7:H7")
    r["G7"] = f"{YEAR}-03-10"
    r["G7"].number_format = "YYYY-MM-DD"
    r["G7"].border = thin
    r["G7"].fill = fill(SOFT)

    # Proveedor / beneficiario del pago
    bar(r, 9, "B", "H", "BENEFICIARIO DEL PAGO (persona natural que vendió)", NAVY)
    r["B10"] = "Nombre / apellidos"
    r["B10"].font = font(8, True, MUTED)
    r.merge_cells("C10:E10")
    r["C10"] = "Felipe López"
    r["C10"].border = thin
    r["C10"].fill = fill(SOFT)
    r["F10"] = "C.C. / NIT"
    r["F10"].font = font(8, True, MUTED)
    r.merge_cells("G10:H10")
    r["G10"] = "12.355.206"
    r["G10"].border = thin
    r["G10"].fill = fill(SOFT)

    r["B11"] = "Ciudad / dirección"
    r["B11"].font = font(8, True, MUTED)
    r.merge_cells("C11:E11")
    r["C11"] = "Bogotá D.C."
    r["C11"].border = thin
    r["C11"].fill = fill(SOFT)
    r["F11"] = "Teléfono"
    r["F11"].font = font(8, True, MUTED)
    r.merge_cells("G11:H11")
    r["G11"] = ""
    r["G11"].border = thin
    r["G11"].fill = fill(SOFT)

    # Detalle — mismas columnas lógicas que v1
    bar(r, 13, "B", "H", "DETALLE (valor cobrado + IVA teórico / asumido — editable)", SKY)
    headers = [
        ("B14", "Concepto / producto o servicio"),
        ("C14", "Valor bruto"),
        ("D14", "% IVA"),
        ("E14", "IVA teórico"),
        ("F14", "% ReteIVA"),
        ("G14", "IVA asumido"),
        ("H14", "Total línea"),
    ]
    for coord, text in headers:
        r[coord] = text
        r[coord].font = font(7, True, WHITE)
        r[coord].fill = fill(SKY)
        r[coord].border = thin
        r[coord].alignment = Alignment(wrap_text=True, horizontal="center", vertical="center")
    r.row_dimensions[14].height = 32

    # Sample line matching pedagogical example
    first, last = 15, 21
    samples = [
        (15, "Servicio de mantenimiento menor", 200_000, 0.19, 0.15),
        (16, "", None, 0.19, 0.15),
    ]
    for row in range(first, last + 1):
        for col in "BCDEFGH":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        money(r[f"C{row}"])
        pct(r[f"D{row}"])
        money(r[f"E{row}"])
        pct(r[f"F{row}"])
        money(r[f"G{row}"])
        money(r[f"H{row}"])
        # IVA teórico = valor * %IVA (igual v1 H=F*G)
        r[f"E{row}"] = f'=IF(C{row}="","",C{row}*D{row})'
        # IVA asumido = IVA teórico * %reteIVA (igual v1 J=I*H)
        r[f"G{row}"] = f'=IF(E{row}="","",E{row}*F{row})'
        r[f"H{row}"] = f'=IF(C{row}="","",C{row})'
        r[f"E{row}"].fill = fill(SKY_SOFT)
        r[f"G{row}"].fill = fill(SKY_SOFT)
        r[f"H{row}"].fill = fill(GREEN_BG)

    for row, concepto, bruto, iva, rete in samples:
        if concepto:
            r[f"B{row}"] = concepto
            r[f"C{row}"] = bruto
            r[f"D{row}"] = iva
            r[f"F{row}"] = rete

    # Defaults % on empty rows for convenience
    for row in range(first, last + 1):
        if r[f"D{row}"].value is None:
            r[f"D{row}"] = 0.19
        if r[f"F{row}"].value is None:
            r[f"F{row}"] = 0.15

    tot = last + 1
    r[f"B{tot}"] = "TOTALES"
    r[f"B{tot}"].font = font(10, True, WHITE)
    r[f"B{tot}"].fill = fill(NAVY)
    r[f"C{tot}"] = f"=SUM(C{first}:C{last})"
    r[f"E{tot}"] = f"=SUM(E{first}:E{last})"
    r[f"G{tot}"] = f"=SUM(G{first}:G{last})"
    r[f"H{tot}"] = f"=SUM(H{first}:H{last})"
    for col in "CEGH":
        money(r[f"{col}{tot}"])
        r[f"{col}{tot}"].font = font(11, True, WHITE)
        r[f"{col}{tot}"].fill = fill(NAVY)
        r[f"{col}{tot}"].border = thin

    r.merge_cells(f"B{tot + 2}:H{tot + 2}")
    r[f"B{tot + 2}"] = (
        "El «IVA teórico» y el «IVA asumido» son campos del esquema pedagógico histórico. "
        "% IVA y % ReteIVA son editables por línea. Valida tasas y si tu operación exige "
        "documento soporte electrónico ante la DIAN."
    )
    r[f"B{tot + 2}"].font = font(8, False, MUTED, True)
    r[f"B{tot + 2}"].alignment = Alignment(wrap_text=True)
    r.row_dimensions[tot + 2].height = 36

    bar(r, tot + 4, "B", "H", "FIRMAS", SKY)
    r[f"B{tot + 5}"] = "Elaboró (adquirente)"
    r[f"B{tot + 5}"].font = font(8, True, MUTED)
    r.merge_cells(f"B{tot + 6}:C{tot + 6}")
    r[f"B{tot + 6}"].border = thin
    r[f"E{tot + 5}"] = "Beneficiario / proveedor"
    r[f"E{tot + 5}"].font = font(8, True, MUTED)
    r.merge_cells(f"E{tot + 6}:H{tot + 6}")
    r[f"E{tot + 6}"].border = thin
    r.row_dimensions[tot + 6].height = 28

    # Empresa
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 34
    emp.column_dimensions["C"].width = 28
    bar(emp, 1, "B", "C", f"Datos del adquirente · {YEAR}")
    for row, lab, val in [
        (3, "Razón social (adquirente)", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "Prefijo documento", "DE-"),
        (7, "Próximo consecutivo", 1),
        (8, "% IVA por defecto", 0.19),
        (9, "% ReteIVA por defecto (pedagógico)", 0.15),
    ]:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)
    pct(emp["C8"])
    pct(emp["C9"])

    emp.merge_cells("B11:C14")
    emp["B11"] = (
        "Referencia histórica: requisitos tipo Dec. 522/2003 art. 3 "
        "(adquirente, beneficiario, consecutivo, fecha, concepto, valor, discriminación del impuesto). "
        "No confundir con documento soporte DIAN electrónico."
    )
    emp["B11"].font = font(8, False, MUTED, True)
    emp["B11"].alignment = Alignment(wrap_text=True, vertical="top")

    # Guia breve
    g = wb.create_sheet("Guia")
    g.sheet_view.showGridLines = False
    for col, w in zip("ABCD", [3, 28, 28, 36]):
        g.column_dimensions[col].width = w
    bar(g, 1, "B", "D", "Guía rápida (basada en la hoja pedagógica v1 Contabilizalo)")
    g["B3"] = "Vendedor"
    g["C3"] = "Comprador"
    g["D3"] = "¿Documento equivalente?"
    for col in "BCD":
        g[f"{col}3"].font = font(8, True, WHITE)
        g[f"{col}3"].fill = fill(SKY)
        g[f"{col}3"].border = thin

    rows_g = [
        (
            "Persona natural no comerciante / no obligado a facturar (esquema histórico)",
            "Responsable de IVA (adquirente)",
            "Plantilla pedagógica: el adquirente elabora el documento. Hoy verifica si aplica documento soporte electrónico DIAN.",
        ),
        (
            "Obligado a facturar electrónicamente",
            "Cualquiera",
            "No uses este Excel como sustituto: debe emitir factura electrónica.",
        ),
        (
            "Cualquiera",
            "Compra que exija documento soporte DIAN",
            "Usa el sistema electrónico de documento soporte; este archivo no lo genera.",
        ),
    ]
    for i, (v, c, d) in enumerate(rows_g):
        row = 4 + i
        g[f"B{row}"] = v
        g[f"C{row}"] = c
        g[f"D{row}"] = d
        for col in "BCD":
            g[f"{col}{row}"].border = thin
            g[f"{col}{row}"].alignment = Alignment(wrap_text=True, vertical="top")
            g[f"{col}{row}"].fill = fill(SOFT)
        g.row_dimensions[row].height = 48

    # Instrucciones
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar el documento equivalente v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Qué es esta plantilla",
            "Apoyo pedagógico / interno inspirado en el formato clásico Contabilizalo: "
            "el adquirente registra la compra a una persona natural y calcula IVA teórico/asumido.",
        ),
        (
            7,
            "2. Qué NO es",
            "No es factura electrónica. No es documento soporte electrónico DIAN. "
            "No genera CUFE ni cumple por sí solo obligaciones de facturación electrónica.",
        ),
        (
            11,
            "3. Pasos",
            "1) Empresa: datos del adquirente y consecutivo. "
            "2) Documento: beneficiario del pago y líneas. "
            "3) Revisa totales y firmas. "
            "4) Confirma con tu contador si tu caso exige trámite electrónico DIAN.",
        ),
        (
            15,
            "4. Relacionados",
            "Factura de venta pedagógica y notas crédito/débito contables en contabilizalo.com/descargas.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb._sheets = [r, emp, g, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
