# -*- coding: utf-8 -*-
"""Cuentas por cobrar y por pagar — ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx"""
from datetime import datetime, timedelta
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx"
YEAR = datetime.now().year
CUT = datetime(YEAR, 3, 31)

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
# Semáforo Contabilizalo clásico (columna AVISO)
ALERT_GREEN = "00B050"  # > 19 días
ALERT_YELLOW = "FFFF00"  # 6 a 19 días
ALERT_RED = "FF0000"  # < 6 días (incluye vencidas)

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


def style_header_row(ws, row, start_col, headers, bg=SKY):
    for i, h in enumerate(headers):
        cell = ws.cell(row, start_col + i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(bg)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 32


def fill_ledger_rows(ws, first, last, samples):
    """
    Columnas: B tercero … I saldo | J Aviso (vence−corte) | K Semáforo | L Tramo | M nota
    Semáforo Contabilizalo: NORMAL >19 · PENDIENTE 6–19 · VENCIDA <6 · SALDADA
    """
    for i in range(last - first + 1):
        row = first + i
        for ci in range(2, 14):
            cell = ws.cell(row, ci)
            cell.border = thin
            if ci in (7, 8, 9):
                money(cell)
            if 2 <= ci <= 8 or ci == 13:
                cell.fill = fill(SOFT)

        # I Saldo
        ws.cell(row, 9, f'=IF(G{row}="","",G{row}-H{row})')
        money(ws.cell(row, 9))
        ws.cell(row, 9).font = font(9, True, NAVY)
        ws.cell(row, 9).fill = fill(WHITE)

        # J Aviso = días restantes (vence − corte); negativo = ya venció
        ws.cell(
            row,
            10,
            f'=IF(OR(F{row}="",I{row}="",I{row}<=0),"",F{row}-Empresa!$C$8)',
        )
        ws.cell(row, 10).alignment = Alignment(horizontal="center")
        ws.cell(row, 10).fill = fill(WHITE)
        ws.cell(row, 10).font = font(9, True, NAVY)

        # K Semáforo (misma lógica del formato clásico Contabilizalo)
        ws.cell(
            row,
            11,
            f'=IF(OR(G{row}="",I{row}=""),"",IF(I{row}<=0,"SALDADA",'
            f'IF(J{row}>19,"NORMAL",IF(J{row}>=6,"PENDIENTE","VENCIDA"))))',
        )
        ws.cell(row, 11).alignment = Alignment(horizontal="center")
        ws.cell(row, 11).font = font(9, True, NAVY)
        ws.cell(row, 11).fill = fill(WHITE)

        # L Tramo aging (por días de atraso = −Aviso cuando Aviso<0)
        ws.cell(
            row,
            12,
            f'=IF(OR(I{row}="",I{row}<=0),"",IF(J{row}>0,"Por vencer",'
            f'IF(J{row}=0,"Al día",IF(-J{row}<=30,"1-30",IF(-J{row}<=60,"31-60",'
            f'IF(-J{row}<=90,"61-90","Más de 90"))))))',
        )
        ws.cell(row, 12).alignment = Alignment(horizontal="center")
        ws.cell(row, 12).fill = fill(WHITE)

    for i, vals in enumerate(samples):
        row = first + i
        tercero, nit, doc, emision, vence, valor, abonos, nota = vals
        ws.cell(row, 2, tercero)
        ws.cell(row, 3, nit)
        ws.cell(row, 4, doc)
        ws.cell(row, 5, emision)
        ws.cell(row, 5).number_format = "YYYY-MM-DD"
        ws.cell(row, 6, vence)
        ws.cell(row, 6).number_format = "YYYY-MM-DD"
        ws.cell(row, 7, valor)
        money(ws.cell(row, 7))
        ws.cell(row, 8, abonos)
        money(ws.cell(row, 8))
        ws.cell(row, 13, nota)
        for ci in range(2, 9):
            ws.cell(row, ci).font = font(9)
            ws.cell(row, ci).fill = fill(SOFT)
            ws.cell(row, ci).border = thin
        ws.cell(row, 13).font = font(9)
        ws.cell(row, 13).fill = fill(SOFT)
        ws.cell(row, 13).border = thin

    # Totals
    tot = last + 2
    ws.merge_cells(f"B{tot}:F{tot}")
    ws[f"B{tot}"] = "TOTALES (todas las filas con valor)"
    ws[f"B{tot}"].font = font(10, True, WHITE)
    ws[f"B{tot}"].fill = fill(NAVY)
    for col, letter in ((7, "G"), (8, "H"), (9, "I")):
        cell = ws.cell(tot, col, f"=SUM({letter}{first}:{letter}{last})")
        money(cell)
        cell.font = font(10, True, WHITE)
        cell.fill = fill(NAVY)
        cell.border = thin

    ws[f"B{tot+2}"] = "Pendiente (saldo > 0) ="
    ws[f"B{tot+2}"].font = font(9, True, MUTED)
    ws[f"I{tot+2}"] = f'=SUMIF(I{first}:I{last},">0")'
    money(ws[f"I{tot+2}"])
    ws[f"I{tot+2}"].fill = fill(GREEN_BG)
    ws[f"I{tot+2}"].border = thin

    ws[f"B{tot+3}"] = "Semáforo VENCIDA (<6 días o vencida) ="
    ws[f"B{tot+3}"].font = font(9, True, MUTED)
    ws[f"I{tot+3}"] = f'=SUMIF(K{first}:K{last},"VENCIDA",I{first}:I{last})'
    money(ws[f"I{tot+3}"])
    ws[f"I{tot+3}"].fill = fill(ALERT_RED)
    ws[f"I{tot+3}"].font = font(10, True, WHITE)
    ws[f"I{tot+3}"].border = thin

    ws[f"B{tot+4}"] = "Semáforo PENDIENTE (6–19 días) ="
    ws[f"B{tot+4}"].font = font(9, True, MUTED)
    ws[f"I{tot+4}"] = f'=SUMIF(K{first}:K{last},"PENDIENTE",I{first}:I{last})'
    money(ws[f"I{tot+4}"])
    ws[f"I{tot+4}"].fill = fill(ALERT_YELLOW)
    ws[f"I{tot+4}"].border = thin

    ws[f"B{tot+5}"] = "Semáforo NORMAL (>19 días) ="
    ws[f"B{tot+5}"].font = font(9, True, MUTED)
    ws[f"I{tot+5}"] = f'=SUMIF(K{first}:K{last},"NORMAL",I{first}:I{last})'
    money(ws[f"I{tot+5}"])
    ws[f"I{tot+5}"].fill = fill(ALERT_GREEN)
    ws[f"I{tot+5}"].font = font(10, True, WHITE)
    ws[f"I{tot+5}"].border = thin

    # Formato condicional clásico Contabilizalo sobre AVISO (col J)
    green_fill = PatternFill(start_color=ALERT_GREEN, end_color=ALERT_GREEN, fill_type="solid")
    yellow_fill = PatternFill(start_color=ALERT_YELLOW, end_color=ALERT_YELLOW, fill_type="solid")
    red_fill = PatternFill(start_color=ALERT_RED, end_color=ALERT_RED, fill_type="solid")
    green_font = Font(name="Calibri", size=9, bold=True, color=WHITE)
    red_font = Font(name="Calibri", size=9, bold=True, color=WHITE)

    aviso_range = f"J{first}:J{last}"
    ws.conditional_formatting.add(
        aviso_range,
        CellIsRule(operator="greaterThan", formula=["19"], fill=green_fill, font=green_font),
    )
    ws.conditional_formatting.add(
        aviso_range,
        CellIsRule(operator="between", formula=["6", "19"], fill=yellow_fill),
    )
    ws.conditional_formatting.add(
        aviso_range,
        CellIsRule(operator="lessThan", formula=["6"], fill=red_fill, font=red_font),
    )

    # Semáforo (texto) con mismos colores
    sem_range = f"K{first}:K{last}"
    ws.conditional_formatting.add(
        sem_range,
        FormulaRule(formula=[f'$K{first}="NORMAL"'], fill=green_fill, font=green_font),
    )
    ws.conditional_formatting.add(
        sem_range,
        FormulaRule(formula=[f'$K{first}="PENDIENTE"'], fill=yellow_fill),
    )
    ws.conditional_formatting.add(
        sem_range,
        FormulaRule(formula=[f'$K{first}="VENCIDA"'], fill=red_fill, font=red_font),
    )
    ws.conditional_formatting.add(
        sem_range,
        FormulaRule(formula=[f'$K{first}="SALDADA"'], fill=fill(SOFT)),
    )

    # Resalta saldo cuando semáforo es VENCIDA
    ws.conditional_formatting.add(
        f"I{first}:I{last}",
        FormulaRule(formula=[f'$K{first}="VENCIDA"'], fill=fill(ROSE_BG)),
    )
    ws.conditional_formatting.add(
        f"I{first}:I{last}",
        FormulaRule(formula=[f'$K{first}="PENDIENTE"'], fill=fill(AMBER)),
    )

    ws.auto_filter.ref = f"B4:M{last}"
    return tot


def build() -> None:
    wb = Workbook()

    # ── Panel ──
    pan = wb.active
    pan.title = "Panel"
    pan.sheet_view.showGridLines = False
    for col, w in zip("ABCDEFG", [3, 28, 16, 16, 16, 16, 3]):
        pan.column_dimensions[col].width = w

    bar(pan, 1, "B", "F", f"ConTabilizalo.com  ·  Control de cartera CxC / CxP  ·  v2.0 · {YEAR}")
    pan.merge_cells("B2:F2")
    pan["B2"] = (
        "Un solo lugar para ver qué te deben, qué debes y qué está vencido. "
        "Cambia la fecha de corte en Empresa y todo el aging se recalcula."
    )
    pan["B2"].font = font(9, False, AMBER_TXT, True)
    pan["B2"].fill = fill(AMBER)
    pan["B2"].alignment = Alignment(wrap_text=True)
    pan.row_dimensions[2].height = 32

    bar(pan, 4, "B", "F", "HOY EN TU NEGOCIO", SKY)
    pan["B5"] = "Fecha de corte"
    pan["B5"].font = font(9, True, MUTED)
    pan["C5"] = "=Empresa!C8"
    pan["C5"].number_format = "YYYY-MM-DD"
    pan["C5"].border = thin
    pan["C5"].font = font(12, True, NAVY)
    pan["C5"].fill = fill(SKY_SOFT)

    kpis = [
        (7, "Te deben (CxC pendiente)", "=PorCobrar!I58", GREEN_BG, GREEN),
        (8, "Debes (CxP pendiente)", "=PorPagar!I58", ROSE_BG, ROSE),
        (9, "Neto (CxC − CxP)", "=C7-C8", SKY_SOFT, NAVY),
        (10, "CxC semáforo VENCIDA", "=PorCobrar!I59", ALERT_RED, WHITE),
        (11, "CxP semáforo VENCIDA", "=PorPagar!I59", ALERT_RED, WHITE),
    ]
    for row, lab, formula, bg, fg in kpis:
        pan[f"B{row}"] = lab
        pan[f"B{row}"].font = font(10, True, MUTED)
        pan[f"C{row}"] = formula
        money(pan[f"C{row}"])
        pan[f"C{row}"].font = font(14, True, fg)
        pan[f"C{row}"].fill = fill(bg)
        pan[f"C{row}"].border = thin

    # Leyenda semáforo (igual que formato clásico Contabilizalo)
    bar(pan, 13, "B", "F", "SEMÁFORO DE AVISO (como el formato clásico Contabilizalo)", NAVY)
    legend = [
        (14, "NORMAL", "Más de 19 días para vencer", ALERT_GREEN, WHITE),
        (15, "PENDIENTE", "Entre 6 y 19 días", ALERT_YELLOW, SLATE),
        (16, "VENCIDA", "Menos de 6 días (o ya venció)", ALERT_RED, WHITE),
        (17, "SALDADA", "Saldo en cero — sin alerta", SOFT, MUTED),
    ]
    for row, name, desc, bg, fg in legend:
        pan[f"B{row}"] = name
        pan[f"B{row}"].font = font(10, True, fg)
        pan[f"B{row}"].fill = fill(bg)
        pan[f"B{row}"].border = thin
        pan.merge_cells(f"C{row}:F{row}")
        pan[f"C{row}"] = desc
        pan[f"C{row}"].font = font(9)
        pan[f"C{row}"].border = thin
        pan[f"C{row}"].fill = fill(bg)

    pan.merge_cells("B19:F20")
    pan["B19"] = (
        "Aviso = fecha vence − fecha de corte (días restantes). "
        "Cómo usarlo: 1) Empresa → corte. 2) Carga facturas. 3) Mira colores en Aviso/Semáforo. "
        "4) Filtra Semáforo=VENCIDA o PENDIENTE. 5) Resumen = cartera por edades."
    )
    pan["B19"].font = font(9, False, SLATE)
    pan["B19"].alignment = Alignment(wrap_text=True, vertical="top")

    pan["B22"] = "Atajos"
    pan["B22"].font = font(11, True, SKY)
    for i, t in enumerate(
        [
            "PorCobrar → clientes te deben · PorPagar → tú debes.",
            "Columna Aviso se pinta sola: verde / amarillo / rojo.",
            "Resumen → tramos Por vencer / Al día / 1-30 / 31-60 / 61-90 / +90.",
            "No borres Saldo, Aviso, Semáforo ni Tramo.",
        ]
    ):
        pan[f"B{23+i}"] = f"• {t}"
        pan[f"B{23+i}"].font = font(9)
        pan.merge_cells(f"B{23+i}:F{23+i}")

    # ── Empresa ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 28
    emp.column_dimensions["C"].width = 28
    bar(emp, 1, "B", "C", "Datos y fecha de corte (cambia esto primero)")
    for row, lab, val in [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Responsable cartera", "Cartera / Contabilidad"),
        (6, "Teléfono / Email", "300 000 0000 · cartera@empresa.com"),
        (7, "Moneda", "COP"),
        (8, "Fecha de corte", CUT),
    ]:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)
    emp["C8"].number_format = "YYYY-MM-DD"
    emp["C8"].font = font(12, True, NAVY)
    emp["C8"].fill = fill(GREEN_BG)
    emp.merge_cells("B10:C12")
    emp["B10"] = (
        "La fecha de corte fija el aging. Para un informe histórico pon el último día del mes "
        "cerrado. Para gestión diaria puedes poner la fecha de hoy. No uses varias fechas a la vez."
    )
    emp["B10"].font = font(8, False, MUTED, True)
    emp["B10"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── PorCobrar / PorPagar ──
    cob = wb.create_sheet("PorCobrar")
    pag = wb.create_sheet("PorPagar")

    def prep_sheet(ws, label):
        ws.sheet_view.showGridLines = False
        widths = [2.5, 22, 13, 12, 11, 11, 12, 11, 11, 10, 12, 12, 24]
        for i, w in enumerate(widths, 1):
            ws.column_dimensions[get_column_letter(i)].width = w
        bar(ws, 1, "B", "M", f"ConTabilizalo.com  ·  {label}  ·  v2.0")
        ws.merge_cells("B2:M2")
        ws["B2"] = (
            "Grises = las llenas tú. Aviso = días que faltan (vence − corte). "
            "Semáforo: NORMAL >19 días (verde), PENDIENTE 6–19 (amarillo), VENCIDA <6 (rojo). "
            "Filtra por Semáforo para gestionar hoy."
        )
        ws["B2"].font = font(8, False, AMBER_TXT, True)
        ws["B2"].fill = fill(AMBER)
        ws["B2"].alignment = Alignment(wrap_text=True)
        ws.row_dimensions[2].height = 34
        headers = [
            "Tercero",
            "NIT/C.C.",
            "Documento",
            "Emisión",
            "Vence",
            "Valor",
            "Abonos",
            "Saldo",
            "Aviso (días)",
            "Semáforo",
            "Tramo",
            "Contacto / nota de gestión",
        ]
        style_header_row(ws, 4, 2, headers)

    prep_sheet(cob, "CUENTAS POR COBRAR — clientes te deben")
    prep_sheet(pag, "CUENTAS POR PAGAR — tú debes a proveedores")

    d = CUT.date() if hasattr(CUT, "date") else CUT
    if isinstance(CUT, datetime):
        d = CUT.date()

    cob_samples = [
        ("Comercial Andes S.A.S.", "900.111.001-1", "FV-1042", d - timedelta(days=45), d - timedelta(days=15), 2500000, 500000, "Llamar martes · promesa 50%"),
        ("Café del Norte", "901.222.003-2", "FV-1055", d - timedelta(days=20), d + timedelta(days=10), 890000, 0, "Vigente · WhatsApp"),
        ("Juan Pérez (PN)", "80.123.456", "CC-88", d - timedelta(days=70), d - timedelta(days=40), 450000, 0, "Vencida +40 · gestionar"),
        ("Distribuciones Sol", "800.333.444-5", "FV-1030", d - timedelta(days=100), d - timedelta(days=70), 3200000, 1200000, "Acuerdo 3 cuotas"),
        ("Servicios Omega Ltda.", "900.555.666-7", "FV-1060", d - timedelta(days=5), d + timedelta(days=25), 1750000, 0, "Por vencer"),
        ("Cliente Ejemplo pagado", "900.000.111-0", "FV-1001", d - timedelta(days=60), d - timedelta(days=30), 600000, 600000, "Saldada"),
    ]
    pag_samples = [
        ("Proveedor Empaques SAS", "900.777.888-1", "FC-2201", d - timedelta(days=25), d - timedelta(days=5), 1800000, 0, "Pagar esta semana"),
        ("Arrendadora Centro", "800.121.212-3", "ARR-03", d - timedelta(days=10), d + timedelta(days=5), 2800000, 0, "Débito automático"),
        ("Tech Soft Licencias", "901.333.222-4", "FC-778", d - timedelta(days=40), d - timedelta(days=10), 950000, 400000, "Saldo licencia"),
        ("Transportes Rápido", "900.444.555-6", "FC-901", d - timedelta(days=3), d + timedelta(days=27), 620000, 0, "Vigente"),
        ("Servicios Públicos", "899.999.001-1", "SP-0326", d - timedelta(days=15), d - timedelta(days=2), 310000, 310000, "Pagada"),
    ]

    fill_ledger_rows(cob, 5, 54, cob_samples)
    fill_ledger_rows(pag, 5, 54, pag_samples)

    # Note: I57/I58 used in Panel — fill_ledger_rows puts pending at tot+2 where tot=56
    # first=5 last=54 → tot=56, pending row 58, vencido 59
    # tot=56 → I58 pendiente, I59 VENCIDA (ya referenciados en KPIs)

    # ── Resumen aging ──
    res = wb.create_sheet("Resumen")
    res.sheet_view.showGridLines = False
    for col, w in zip("ABCDEFGH", [3, 16, 14, 12, 14, 14, 12, 3]):
        res.column_dimensions[col].width = w
    bar(res, 1, "B", "G", "Cartera por edades (antigüedad de saldos)")
    res.merge_cells("B2:G2")
    res["B2"] = '=CONCATENATE("Corte: ",TEXT(Empresa!C8,"YYYY-MM-DD"),"  ·  Solo suma saldos pendientes")'
    res["B2"].font = font(9, False, MUTED, True)

    buckets = ["Por vencer", "Al día", "1-30", "31-60", "61-90", "Más de 90"]

    bar(res, 4, "B", "D", "Cuentas por cobrar", GREEN)
    style_header_row(res, 5, 2, ["Tramo", "Saldo", "%"], GREEN)
    for i, b in enumerate(buckets):
        row = 6 + i
        res.cell(row, 2, b).border = thin
        res.cell(row, 3, f'=SUMIF(PorCobrar!$L$5:$L$54,B{row},PorCobrar!$I$5:$I$54)')
        money(res.cell(row, 3))
        res.cell(row, 3).border = thin
        res.cell(row, 4, f'=IF(SUM($C$6:$C$11)=0,0,C{row}/SUM($C$6:$C$11))')
        res.cell(row, 4).number_format = "0.0%"
        res.cell(row, 4).border = thin
    res["B12"] = "Total CxC"
    res["B12"].font = font(10, True, WHITE)
    res["B12"].fill = fill(NAVY)
    res["C12"] = "=SUM(C6:C11)"
    money(res["C12"])
    res["C12"].font = font(10, True, WHITE)
    res["C12"].fill = fill(NAVY)
    res["D12"] = 1
    res["D12"].number_format = "0%"
    res["D12"].fill = fill(NAVY)
    res["D12"].font = font(10, True, WHITE)

    bar(res, 14, "B", "D", "Cuentas por pagar", ROSE)
    style_header_row(res, 15, 2, ["Tramo", "Saldo", "%"], ROSE)
    for i, b in enumerate(buckets):
        row = 16 + i
        res.cell(row, 2, b).border = thin
        res.cell(row, 3, f'=SUMIF(PorPagar!$L$5:$L$54,B{row},PorPagar!$I$5:$I$54)')
        money(res.cell(row, 3))
        res.cell(row, 3).border = thin
        res.cell(row, 4, f'=IF(SUM($C$16:$C$21)=0,0,C{row}/SUM($C$16:$C$21))')
        res.cell(row, 4).number_format = "0.0%"
        res.cell(row, 4).border = thin
    res["B22"] = "Total CxP"
    res["B22"].font = font(10, True, WHITE)
    res["B22"].fill = fill(NAVY)
    res["C22"] = "=SUM(C16:C21)"
    money(res["C22"])
    res["C22"].font = font(10, True, WHITE)
    res["C22"].fill = fill(NAVY)

    res.merge_cells("B24:G25")
    res["B24"] = (
        "Lectura rápida: prioriza cobrar «Más de 90» y «61-90». En pagos, atiende primero "
        "lo vencido para no dañar proveedores clave. Cruza totales con tu auxiliar 1305/2205."
    )
    res["B24"].font = font(9, False, MUTED, True)
    res["B24"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 18, 62, 12]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar CxC / CxP v2.0 (Colombia {YEAR})")

    blocks = [
        (
            3,
            "1. Idea simple",
            "Por cobrar = clientes te deben. Por pagar = tú debes. El Panel te muestra ambos. "
            "La fecha de corte en Empresa decide qué está vencido y en qué tramo de edad cae.",
        ),
        (
            7,
            "2. Flujo semanal (recomendado)",
            "1) Actualiza fecha de corte. 2) Carga facturas nuevas y abonos. 3) Filtra Estado=Vencida "
            "en PorCobrar y llama/WhatsApp con la nota de gestión. 4) En PorPagar programa qué pagas "
            "esta semana. 5) Mira Resumen para la reunión de cartera.",
        ),
        (
            11,
            "3. Semáforo Contabilizalo (columna Aviso)",
            "Aviso = vence − fecha de corte. Verde NORMAL si quedan más de 19 días; "
            "amarillo PENDIENTE entre 6 y 19; rojo VENCIDA con menos de 6 días o ya vencida. "
            "Es la misma lógica del formato clásico de Contabilizalo.",
        ),
        (
            15,
            "4. Tramos de edad + buenas prácticas",
            "Tramo: Por vencer / Al día / 1-30 / 31-60 / 61-90 / Más de 90. "
            "Un renglón = un documento. Saldo 0 → SALDADA (sin color de alerta). "
            "No borres Aviso ni Semáforo. Cruza con FE y extractos.",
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

    # Sheet order
    wb._sheets = [pan, cob, pag, res, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
