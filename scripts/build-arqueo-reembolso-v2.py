# -*- coding: utf-8 -*-
"""Arqueo y reembolso de caja menor — ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx"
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


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def header_row(ws, row, cols_texts, bg=SKY):
    for col, text in cols_texts:
        c = ws[f"{col}{row}"]
        c.value = text
        c.font = font(7, True, WHITE)
        c.fill = fill(bg)
        c.border = thin
        c.alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 28


def build() -> None:
    wb = Workbook()
    r = wb.active
    r.title = "Reembolso"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "landscape"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.35, right=0.35, top=0.3, bottom=0.3)

    widths = {
        "A": 2.2,
        "B": 11,
        "C": 22,
        "D": 18,
        "E": 14,
        "F": 11,
        "G": 10,
        "H": 12,
        "I": 12,
        "J": 12,
        "K": 2.2,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(
        r,
        1,
        "B",
        "J",
        f"ConTabilizalo.com  ·  Arqueo y reembolso de caja menor  ·  v2.0 · {YEAR}",
    )
    r.merge_cells("B2:F2")
    r["B2"] = "SOLICITUD DE REEMBOLSO / REINTEGRO"
    r["B2"].font = font(16, True, NAVY)
    r["G2"] = "No."
    r["G2"].font = font(9, True, MUTED)
    r.merge_cells("H2:J2")
    r["H2"] = "001"
    r["H2"].border = thin
    r["H2"].fill = fill(SOFT)
    r["H2"].font = font(12, True, SKY)

    r.merge_cells("B3:J3")
    r["B3"] = (
        "Lista los gastos del periodo (recibos definitivos y provisionales) para reponer el fondo fijo. "
        "Adjunta facturas/tiquetes. El conteo de billetes está en el formato de arqueo de caja menor. "
        "Basado en el arqueo clásico Contabilizalo (v1 idéntico para ambas descargas históricas)."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 42

    bar(r, 5, "B", "J", "CABECERA", SKY)
    for la, lab, va, ve, val, row in [
        ("B", "Empresa / sede", "C", "D", "Bogotá D.C.", 6),
        ("E", "Fecha", "F", "F", f"{YEAR}-03-15", 6),
        ("G", "Fondo fijo $", "H", "J", 400_000, 6),
        ("B", "Responsable caja", "C", "D", "Susana Pérez", 7),
        ("E", "Efectivo contado $", "F", "F", 35_650, 7),
        ("G", "Ajuste al peso $", "H", "J", 30, 7),
    ]:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)
    r["F6"].number_format = "YYYY-MM-DD"
    money(r["H6"])
    money(r["F7"])
    money(r["H7"])
    r["H6"].font = font(11, True, NAVY)

    # Recibos definitivos — samples from v1
    bar(r, 9, "B", "J", "RECIBOS DEFINITIVOS (con soporte)", NAVY)
    header_row(
        r,
        10,
        [
            ("B", "Fecha"),
            ("C", "Descripción / factura"),
            ("D", "Beneficiario"),
            ("E", "NIT / C.C."),
            ("F", "Vr. sin IVA"),
            ("G", "IVA"),
            ("H", "Vr. + IVA"),
            ("I", "Recibo CM"),
            ("J", "Cuenta"),
        ],
    )

    samples = [
        (f"{YEAR}-03-05", "Fac. 8520 elementos de aseo", "Tiendita S.A.S.", "860.333.255-0", 45000, 7200),
        (f"{YEAR}-03-06", "Fac. 663 insumos cafetería", "El Supermercado Ltda", "850.369.245-5", 61000, 9760),
        (f"{YEAR}-03-08", "Fac. 85792-02 servicio energía", "Energica Ltda", "860.355.209-6", 36000, 0),
        (f"{YEAR}-03-09", "Fac. 45782 acueducto", "Acuatica Ltda", "860.324.697-5", 72000, 0),
        (f"{YEAR}-03-10", "Fac. TF452682 teléfono", "Telefoniando S.A.S.", "999.587.325-3", 29120, 4480),
        (f"{YEAR}-03-06", "Servicio de taxi", "Jairo Rincón", "54.263.321", 12000, 0),
        (f"{YEAR}-03-12", "Fac. 456458 restaurante", "Almuercitos — Blanca M.", "12.556.588-9", 87760, 0),
    ]

    first_d, last_d = 11, 25
    for row in range(first_d, last_d + 1):
        for col in "BCDEFGHIJ":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        r[f"B{row}"].number_format = "YYYY-MM-DD"
        money(r[f"F{row}"])
        money(r[f"G{row}"])
        r[f"H{row}"] = f'=IF(AND(F{row}="",G{row}=""),"",N(F{row})+N(G{row}))'
        money(r[f"H{row}"])
        r[f"H{row}"].fill = fill(SKY_SOFT)

    for i, (fecha, desc, ben, nit, base, iva) in enumerate(samples):
        row = first_d + i
        r[f"B{row}"] = fecha
        r[f"C{row}"] = desc
        r[f"D{row}"] = ben
        r[f"E{row}"] = nit
        r[f"F{row}"] = base
        r[f"G{row}"] = iva if iva else None
        r[f"I{row}"] = f"CM-{i+1:04d}"
        r[f"J{row}"] = "5195"

    r[f"B{last_d + 1}"] = "Subtotal definitivos"
    r[f"B{last_d + 1}"].font = font(9, True, WHITE)
    r[f"B{last_d + 1}"].fill = fill(GREEN)
    r.merge_cells(f"B{last_d + 1}:E{last_d + 1}")
    r[f"F{last_d + 1}"] = f"=SUM(F{first_d}:F{last_d})"
    r[f"G{last_d + 1}"] = f"=SUM(G{first_d}:G{last_d})"
    r[f"H{last_d + 1}"] = f"=SUM(H{first_d}:H{last_d})"
    for col in "FGH":
        money(r[f"{col}{last_d + 1}"])
        r[f"{col}{last_d + 1}"].font = font(10, True, WHITE)
        r[f"{col}{last_d + 1}"].fill = fill(GREEN)
        r[f"{col}{last_d + 1}"].border = thin

    # Provisionales
    prov_start = last_d + 3
    bar(r, prov_start, "B", "J", "RECIBOS PROVISIONALES (sin factura definitiva aún)", ROSE)
    header_row(
        r,
        prov_start + 1,
        [
            ("B", "Fecha"),
            ("C", "Concepto"),
            ("D", "Responsable"),
            ("E", "Cédula"),
            ("F", "Valor"),
            ("G", "Vence / nota"),
            ("H", "Estado"),
            ("I", "Recibo CM"),
            ("J", "Observación"),
        ],
        ROSE,
    )
    p_first, p_last = prov_start + 2, prov_start + 6
    for row in range(p_first, p_last + 1):
        for col in "BCDEFGHIJ":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        r[f"B{row}"].number_format = "YYYY-MM-DD"
        money(r[f"F{row}"])

    r[f"B{p_last + 1}"] = "Subtotal provisionales"
    r[f"B{p_last + 1}"].font = font(9, True, WHITE)
    r[f"B{p_last + 1}"].fill = fill(ROSE)
    r.merge_cells(f"B{p_last + 1}:E{p_last + 1}")
    r[f"F{p_last + 1}"] = f"=SUM(F{p_first}:F{p_last})"
    money(r[f"F{p_last + 1}"])
    r[f"F{p_last + 1}"].font = font(10, True, WHITE)
    r[f"F{p_last + 1}"].fill = fill(ROSE)
    r[f"F{p_last + 1}"].border = thin

    # Resumen reintegro
    resum = p_last + 3
    bar(r, resum, "B", "J", "RESUMEN PARA REINTEGRAR EL FONDO", NAVY)
    r[f"B{resum + 1}"] = "Total recibos definitivos"
    r.merge_cells(f"B{resum + 1}:E{resum + 1}")
    r[f"F{resum + 1}"] = f"=H{last_d + 1}"
    money(r[f"F{resum + 1}"])
    r[f"F{resum + 1}"].border = thin

    r[f"B{resum + 2}"] = "Total recibos provisionales"
    r.merge_cells(f"B{resum + 2}:E{resum + 2}")
    r[f"F{resum + 2}"] = f"=F{p_last + 1}"
    money(r[f"F{resum + 2}"])
    r[f"F{resum + 2}"].border = thin

    r[f"B{resum + 3}"] = "Ajuste al peso"
    r.merge_cells(f"B{resum + 3}:E{resum + 3}")
    r[f"F{resum + 3}"] = "=H7"
    money(r[f"F{resum + 3}"])
    r[f"F{resum + 3}"].border = thin

    r[f"B{resum + 4}"] = "TOTAL A REINTEGRAR"
    r[f"B{resum + 4}"].font = font(11, True, WHITE)
    r[f"B{resum + 4}"].fill = fill(GREEN)
    r.merge_cells(f"B{resum + 4}:E{resum + 4}")
    r[f"F{resum + 4}"] = f"=F{resum + 1}+F{resum + 2}+F{resum + 3}"
    money(r[f"F{resum + 4}"])
    r[f"F{resum + 4}"].font = font(14, True, WHITE)
    r[f"F{resum + 4}"].fill = fill(GREEN)
    r[f"F{resum + 4}"].border = thin

    r[f"H{resum + 1}"] = "Efectivo en caja"
    r[f"H{resum + 1}"].font = font(8, True, MUTED)
    r.merge_cells(f"I{resum + 1}:J{resum + 1}")
    r[f"I{resum + 1}"] = "=F7"
    money(r[f"I{resum + 1}"])
    r[f"I{resum + 1}"].border = thin

    r[f"H{resum + 2}"] = "Suma (efectivo + a reintegrar)"
    r[f"H{resum + 2}"].font = font(8, True, MUTED)
    r.merge_cells(f"I{resum + 2}:J{resum + 2}")
    r[f"I{resum + 2}"] = f"=I{resum + 1}+F{resum + 4}"
    money(r[f"I{resum + 2}"])
    r[f"I{resum + 2}"].border = thin
    r[f"I{resum + 2}"].fill = fill(SKY_SOFT)

    r[f"H{resum + 3}"] = "Vs fondo fijo"
    r[f"H{resum + 3}"].font = font(8, True, MUTED)
    r.merge_cells(f"I{resum + 3}:J{resum + 3}")
    r[f"I{resum + 3}"] = f"=I{resum + 2}-H6"
    money(r[f"I{resum + 3}"])
    r[f"I{resum + 3}"].border = thin
    r[f"I{resum + 3}"].fill = fill(ROSE_BG)

    r.merge_cells(f"B{resum + 6}:J{resum + 6}")
    r[f"B{resum + 6}"] = (
        "Al aprobar el reintegro se gira el «TOTAL A REINTEGRAR» (cheque, transferencia o egreso) "
        "para volver el efectivo al monto del fondo. Cruza con el arqueo de billetes/monedas."
    )
    r[f"B{resum + 6}"].font = font(8, False, MUTED, True)

    firm = resum + 8
    bar(r, firm, "B", "J", "FIRMAS", SKY)
    r[f"B{firm + 1}"] = "Responsable caja menor"
    r[f"D{firm + 1}"] = "Elaboró / arqueó"
    r[f"F{firm + 1}"] = "Revisó"
    r[f"H{firm + 1}"] = "Aprobó pago"
    for col in ("B", "D", "F", "H"):
        r[f"{col}{firm + 1}"].font = font(8, True, MUTED)
    r.merge_cells(f"B{firm + 2}:C{firm + 2}")
    r.merge_cells(f"D{firm + 2}:E{firm + 2}")
    r.merge_cells(f"F{firm + 2}:G{firm + 2}")
    r.merge_cells(f"H{firm + 2}:J{firm + 2}")
    for col in ("B", "D", "F", "H"):
        r[f"{col}{firm + 2}"].border = thin
    r.row_dimensions[firm + 2].height = 28

    # Instrucciones
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo solicitar el reembolso de caja menor v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Qué es",
            "Cuando el fondo fijo se ha gastado (parcial o casi todo), listas los soportes "
            "y solicitas que te reintegren ese valor para volver al monto autorizado.",
        ),
        (
            7,
            "2. Pasos",
            "1) Cabecera: fondo, efectivo contado (del arqueo) y ajuste. "
            "2) Llena recibos definitivos (base + IVA). "
            "3) Llena provisionales si aplica. "
            "4) Revisa TOTAL a reintegrar y cuadre vs fondo. "
            "5) Adjunta soportes y firmas.",
        ),
        (
            11,
            "3. Definitivo vs provisional",
            "Definitivo: ya tienes factura/tiquete. "
            "Provisional: anticipo o gasto pendiente de soporte; regularízalo pronto.",
        ),
        (
            15,
            "4. Relacionados",
            "Arqueo (conteo de efectivo) y recibo de caja menor (cada desembolso) "
            "en contabilizalo.com/descargas. La v1 histórica de arqueo y de reembolso "
            "era el mismo archivo; en v2.0 cada uno tiene foco distinto.",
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
