# -*- coding: utf-8 -*-
"""Conciliación bancaria PyME — ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx"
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


def build() -> None:
    wb = Workbook()

    # ── Conciliación (informe) ──
    r = wb.active
    r.title = "Conciliacion"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.4, bottom=0.4)

    for col, w in zip("ABCDEFGH", [2.5, 38, 14, 14, 14, 12, 12, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Conciliación bancaria  ·  v2.0 · {YEAR}")
    r.row_dimensions[1].height = 18

    r.merge_cells("B2:E2")
    r["B2"] = "CONCILIACIÓN BANCARIA"
    r["B2"].font = font(18, True, NAVY)

    r["F2"] = "Periodo"
    r["F2"].font = font(9, True, MUTED)
    r["G2"] = f"Marzo {YEAR}"
    r["G2"].border = thin
    r["G2"].fill = fill(SOFT)
    r["G2"].font = font(10, True, SKY)

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Control interno: cruza el extracto oficial del banco con el auxiliar de bancos (cuenta 1110). "
        "La diferencia final debe ser $0. Conserva el PDF/extracto del periodo. "
        "No sustituye el software contable ni la auditoría externa."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 40

    bar(r, 5, "B", "G", "EMPRESA Y CUENTA", SKY)
    meta = [
        (6, "B", "Empresa", "C", "E", "=Empresa!C3"),
        (6, "F", "NIT", "G", "G", "=Empresa!C4"),
        (7, "B", "Banco / cuenta", "C", "E", "=Empresa!C5"),
        (7, "F", "Cuenta PUC", "G", "G", "=Empresa!C6"),
        (8, "B", "Fecha corte", "C", "E", f"{YEAR}-03-31"),
        (8, "F", "Elaboró", "G", "G", "Contabilidad"),
    ]
    for row, lc, lab, vc, ve, val in meta:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        if vc != ve:
            r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)

    # Bloque extracto → ajustado
    bar(r, 10, "B", "G", "1) DESDE EL EXTRACTO BANCARIO", NAVY)
    r["B11"] = "Saldo según extracto (al corte)"
    r["B11"].font = font(10)
    r["E11"] = 8450000
    money(r["E11"])
    r["E11"].border = thin
    r["E11"].fill = fill(SOFT)
    r["E11"].font = font(11, True, NAVY)

    r["B12"] = "(+) Consignaciones / depósitos en tránsito"
    r["B12"].font = font(10)
    r["E12"] = "=Partidas!E12"
    money(r["E12"])
    r["E12"].border = thin
    r["E12"].fill = fill(GREEN_BG)

    r["B13"] = "(−) Cheques girados no cobrados"
    r["B13"].font = font(10)
    r["E13"] = "=Partidas!E22"
    money(r["E13"])
    r["E13"].border = thin
    r["E13"].fill = fill(ROSE_BG)

    r["B14"] = "Saldo extracto ajustado"
    r["B14"].font = font(10, True, WHITE)
    r["B14"].fill = fill(SKY)
    r["E14"] = "=E11+E12-E13"
    money(r["E14"])
    r["E14"].font = font(11, True, WHITE)
    r["E14"].fill = fill(SKY)
    r["E14"].border = thin

    # Bloque libros → ajustado
    bar(r, 16, "B", "G", "2) DESDE LOS LIBROS (AUXILIAR BANCOS)", NAVY)
    r["B17"] = "Saldo según libros (auxiliar)"
    r["B17"].font = font(10)
    r["E17"] = 8321500
    money(r["E17"])
    r["E17"].border = thin
    r["E17"].fill = fill(SOFT)
    r["E17"].font = font(11, True, NAVY)

    r["B18"] = "(+) Notas crédito / intereses no contabilizados"
    r["B18"].font = font(10)
    r["E18"] = "=Partidas!E32"
    money(r["E18"])
    r["E18"].border = thin
    r["E18"].fill = fill(GREEN_BG)

    r["B19"] = "(−) Notas débito / comisiones no contabilizadas"
    r["B19"].font = font(10)
    r["E19"] = "=Partidas!E42"
    money(r["E19"])
    r["E19"].border = thin
    r["E19"].fill = fill(ROSE_BG)

    r["B20"] = "(±) Errores / ajustes (con signo)"
    r["B20"].font = font(10)
    r["E20"] = 0
    money(r["E20"])
    r["E20"].border = thin
    r["E20"].fill = fill(SOFT)

    r["B21"] = "Saldo libros ajustado"
    r["B21"].font = font(10, True, WHITE)
    r["B21"].fill = fill(SKY)
    r["E21"] = "=E17+E18-E19+E20"
    money(r["E21"])
    r["E21"].font = font(11, True, WHITE)
    r["E21"].fill = fill(SKY)
    r["E21"].border = thin

    bar(r, 23, "B", "G", "3) CUADRE", GREEN)
    r["B24"] = "Diferencia (extracto ajustado − libros ajustado)"
    r["B24"].font = font(10, True, NAVY)
    r["E24"] = "=E14-E21"
    money(r["E24"])
    r["E24"].border = thin
    r["E24"].font = font(12, True, NAVY)

    r.merge_cells("B25:G25")
    r["B25"] = '=IF(ABS(E24)<1,"OK — conciliación cuadrada","REVISAR — hay diferencia: revisa partidas y saldos")'
    r["B25"].font = font(10, True, GREEN)
    r["B25"].fill = fill(GREEN_BG)

    r.merge_cells("B27:G27")
    r["B27"] = (
        "Firmas: Elaboró _____________  Revisó _____________  Aprobó _____________   "
        "Fecha: _____________   Anexar extracto del periodo."
    )
    r["B27"].font = font(8, False, MUTED)

    r.merge_cells("B29:G30")
    r["B29"] = (
        "Tip mercado: empieza por el saldo del extracto; suma depósitos en tránsito; resta cheques "
        "en circulación; del lado libros suma/resta lo que el banco ya movió y tú aún no. "
        "Las partidas se detallan en la hoja Partidas; Extracto y Libros sirven para pegar movimientos."
    )
    r["B29"].font = font(8, False, MUTED, True)
    r["B29"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Partidas (detalle que alimenta fórmulas) ──
    p = wb.create_sheet("Partidas")
    p.sheet_view.showGridLines = False
    for i, w in enumerate([3, 12, 14, 28, 14, 22], 1):
        p.column_dimensions[get_column_letter(i)].width = w

    bar(p, 1, "B", "F", "Partidas conciliatorias (detalle)")
    p.merge_cells("B2:F2")
    p["B2"] = "Los totales de cada bloque alimentan la hoja Conciliacion. Deja filas en blanco si no aplican."
    p["B2"].font = font(8, False, AMBER_TXT, True)
    p["B2"].fill = fill(AMBER)

    def section(start, title, headers, rows_data, total_row, color=SKY):
        bar(p, start, "B", "F", title, color)
        for i, h in enumerate(headers, 2):
            cell = p.cell(start + 1, i, h)
            cell.font = font(8, True, WHITE)
            cell.fill = fill(NAVY)
            cell.border = thin
        for ri, vals in enumerate(rows_data):
            row = start + 2 + ri
            for ci, v in enumerate(vals, 2):
                cell = p.cell(row, ci, v)
                cell.border = thin
                cell.font = font(9)
                if ci == 5:
                    money(cell)
                    cell.fill = fill(SOFT)
        # empty rows
        for row in range(start + 2 + len(rows_data), total_row):
            for ci in range(2, 7):
                cell = p.cell(row, ci)
                cell.border = thin
                cell.fill = fill(SOFT)
            money(p.cell(row, 5))
        p.cell(total_row, 2, "TOTAL")
        p.cell(total_row, 2).font = font(9, True, WHITE)
        p.cell(total_row, 2).fill = fill(NAVY)
        # sum amount col E = 5, from first data to total_row-1
        first = start + 2
        last = total_row - 1
        p.cell(total_row, 5, f"=SUM(E{first}:E{last})")
        money(p.cell(total_row, 5))
        p.cell(total_row, 5).font = font(10, True, WHITE)
        p.cell(total_row, 5).fill = fill(NAVY)
        for ci in range(2, 7):
            p.cell(total_row, ci).border = thin
            if ci != 5:
                p.cell(total_row, ci).fill = fill(NAVY)

    section(
        4,
        "(+) Consignaciones / depósitos en tránsito",
        ["Fecha", "Ref.", "Descripción", "Valor", "Observación"],
        [
            (f"{YEAR}-03-31", "CONS-881", "Consignación efectivo no abonada aún", 350000, "En tránsito"),
            (f"{YEAR}-03-31", "TEF-9921", "Transferencia cliente tarde", 180000, "En tránsito"),
        ],
        12,
        GREEN,
    )

    section(
        14,
        "(−) Cheques girados no cobrados",
        ["Fecha", "Cheque", "Beneficiario / concepto", "Valor", "Observación"],
        [
            (f"{YEAR}-03-20", "4521", "Proveedor ABC — FC-104", 420000, "En circulación"),
            (f"{YEAR}-03-28", "4528", "Arriendo oficina", 280000, "En circulación"),
        ],
        22,
        ROSE,
    )

    section(
        24,
        "(+) Notas crédito / intereses (en extracto, no en libros)",
        ["Fecha", "Ref.", "Descripción", "Valor", "Observación"],
        [
            (f"{YEAR}-03-28", "NC-INT", "Intereses ganados cuenta", 18500, "Contabilizar"),
        ],
        32,
        GREEN,
    )

    section(
        34,
        "(−) Notas débito / comisiones (en extracto, no en libros)",
        ["Fecha", "Ref.", "Descripción", "Valor", "Observación"],
        [
            (f"{YEAR}-03-15", "ND-COM", "Comisión manejo / GMF u otros", 12500, "Contabilizar"),
            (f"{YEAR}-03-22", "ND-IVA", "IVA comisión bancaria", 2375, "Contabilizar"),
        ],
        42,
        ROSE,
    )

    # Verify sample math:
    # Extracto 8,450,000 + 530,000 - 700,000 = 8,280,000
    # Libros 8,321,500 + 18,500 - 14,875 + 0 = 8,325,125
    # Need to fix sample so they square!
    # Let's recalculate for zero difference:
    # Want extracto adjusted = libros adjusted
    # Depósitos = 350k+180k = 530k
    # Cheques = 420k+280k = 700k
    # NC = 18500
    # ND = 12500+2375 = 14875
    # If extracto = X, libros = Y
    # X + 530000 - 700000 = Y + 18500 - 14875
    # X - 170000 = Y + 3625
    # X - Y = 173625
    # If Y = 8321500, X = 8495125
    # Or set X = 8450000, then Y = 8450000 - 173625 = 8276375

    r["E11"] = 8450000
    r["E17"] = 8276375

    # ── Extracto ──
    ex = wb.create_sheet("Extracto")
    ex.sheet_view.showGridLines = False
    for i, w in enumerate([3, 12, 32, 12, 12, 12, 14], 1):
        ex.column_dimensions[get_column_letter(i)].width = w
    bar(ex, 1, "B", "G", "Movimientos del extracto bancario (pegar del banco)")
    ex.merge_cells("B2:G2")
    ex["B2"] = "Columnas típicas del extracto PDF/CSV. Úsalo para marcar qué ya está en libros."
    ex["B2"].font = font(8, False, MUTED, True)

    for i, h in enumerate(["Fecha", "Descripción", "Ref.", "Débito", "Crédito", "Saldo"], 2):
        cell = ex.cell(4, i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin

    ex_rows = [
        (f"{YEAR}-03-01", "Saldo anterior", "", 0, 0, 8100000),
        (f"{YEAR}-03-05", "Abono cliente TEF", "TR-100", 0, 500000, 8600000),
        (f"{YEAR}-03-10", "Pago proveedor cheque 4510", "CH-4510", 320000, 0, 8280000),
        (f"{YEAR}-03-15", "Comisión + IVA", "ND-COM", 14875, 0, 8265125),
        (f"{YEAR}-03-20", "Nómina TEF", "NOM-03", 2100000, 0, 6165125),
        (f"{YEAR}-03-25", "Recaudo clientes", "TR-220", 0, 2200000, 8365125),
        (f"{YEAR}-03-28", "Intereses", "NC-INT", 0, 18500, 8383625),
        (f"{YEAR}-03-31", "Saldo extracto (ejemplo)", "", 0, 0, 8450000),
    ]
    for ri, vals in enumerate(ex_rows):
        row = 5 + ri
        for ci, v in enumerate(vals, 2):
            cell = ex.cell(row, ci, v)
            cell.border = thin
            cell.font = font(9)
        for ci in (5, 6, 7):
            money(ex.cell(row, ci))
            ex.cell(row, ci).fill = fill(SOFT)

    for row in range(13, 40):
        for ci in range(2, 8):
            cell = ex.cell(row, ci)
            cell.border = thin
            cell.fill = fill(SOFT)
        for ci in (5, 6, 7):
            money(ex.cell(row, ci))

    # ── Libros ──
    lb = wb.create_sheet("Libros")
    lb.sheet_view.showGridLines = False
    for i, w in enumerate([3, 12, 32, 12, 12, 12, 14], 1):
        lb.column_dimensions[get_column_letter(i)].width = w
    bar(lb, 1, "B", "G", "Movimientos según libros / auxiliar de bancos")
    lb.merge_cells("B2:G2")
    lb["B2"] = "Exporta desde tu software (Siigo, Alegra, Helisa, ContaPyme…) o captura manual."
    lb["B2"].font = font(8, False, MUTED, True)

    for i, h in enumerate(["Fecha", "Descripción", "Comprobante", "Débito", "Crédito", "Saldo"], 2):
        cell = lb.cell(4, i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin

    lb_rows = [
        (f"{YEAR}-03-01", "Saldo anterior", "", 0, 0, 8100000),
        (f"{YEAR}-03-05", "RC-0012 abono cliente", "RC-0012", 0, 500000, 8600000),
        (f"{YEAR}-03-10", "CE-0088 pago proveedor", "CE-0088", 320000, 0, 8280000),
        (f"{YEAR}-03-20", "CE-0091 nómina", "CE-0091", 2100000, 0, 6180000),
        (f"{YEAR}-03-25", "RC-0018 recaudos", "RC-0018", 0, 2200000, 8380000),
        (f"{YEAR}-03-31", "Consignación en tránsito (libros)", "RC-0020", 0, 530000, 8910000),
        (f"{YEAR}-03-20", "Cheque 4521 no cobrado", "CE-0095", 420000, 0, 8490000),
        (f"{YEAR}-03-28", "Cheque 4528 no cobrado", "CE-0099", 280000, 0, 8210000),
        (f"{YEAR}-03-31", "Saldo libros (ejemplo)", "", 0, 0, 8276375),
    ]
    for ri, vals in enumerate(lb_rows):
        row = 5 + ri
        for ci, v in enumerate(vals, 2):
            cell = lb.cell(row, ci, v)
            cell.border = thin
            cell.font = font(9)
        for ci in (5, 6, 7):
            money(lb.cell(row, ci))
            lb.cell(row, ci).fill = fill(SOFT)

    for row in range(14, 40):
        for ci in range(2, 8):
            cell = lb.cell(row, ci)
            cell.border = thin
            cell.fill = fill(SOFT)
        for ci in (5, 6, 7):
            money(lb.cell(row, ci))

    # ── Empresa ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 28
    emp.column_dimensions["C"].width = 40
    bar(emp, 1, "B", "C", "Datos de la empresa / cuenta")
    for row, lab, val in [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Banco / No. cuenta", "Bancolombia Cte ****1234"),
        (6, "Cuenta PUC bancos", "1110 Bancos"),
        (7, "Ciudad", "Bogotá D.C."),
        (8, "Periodicidad", "Mensual"),
    ]:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 18, 62, 12]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo hacer la conciliación bancaria v2.0 (Colombia {YEAR})")

    blocks = [
        (
            3,
            "1. Para qué sirve",
            "Verificar que el saldo del banco (extracto) y el de tus libros (auxiliar 1110) "
            "explican las mismas diferencias temporales: cheques no cobrados, consignaciones "
            "en tránsito, comisiones, intereses y errores.",
        ),
        (
            7,
            "2. Método clásico (este formato)",
            "1) Parte del saldo del extracto. 2) Suma depósitos en tránsito. 3) Resta cheques "
            "girados no cobrados → saldo extracto ajustado. 4) Parte del saldo en libros. "
            "5) Suma notas crédito no contabilizadas. 6) Resta notas débito/comisiones no "
            "contabilizadas. 7) Ajusta errores. 8) La diferencia debe ser cero.",
        ),
        (
            11,
            "3. Flujo de trabajo sugerido",
            "Actualiza Empresa → pega o captura Extracto y Libros del periodo → llena Partidas "
            "→ revisa Conciliacion hasta ver «OK — conciliación cuadrada» → contabiliza "
            "comisiones/intereses pendientes → archiva con el extracto PDF.",
        ),
        (
            15,
            "4. Qué no es",
            "No importa movimientos automáticamente desde el banco. No reemplaza tu software "
            "contable. Los ejemplos de este archivo son didácticos: cámbialos por tus cifras reales.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    ins["B19"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B19"].font = font(10, False, SKY)

    wb._sheets = [r, p, ex, lb, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes) year={YEAR}")


if __name__ == "__main__":
    build()
