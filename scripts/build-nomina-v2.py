# -*- coding: utf-8 -*-
"""Plantilla nómina PyME Colombia v2.0 — ConTabilizalo_NOMINA_V2.xlsx"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_NOMINA_V2.xlsx"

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
GREEN, GREEN_BG, AMBER, AMBER_TXT, TOTAL = (
    "047857",
    "ECFDF5",
    "FEF3C7",
    "92400E",
    "0F2744",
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
    cell.number_format = "0.000%"


def header_bar(ws, row: int, start: str, end: str, text: str, bg=NAVY) -> None:
    ws.merge_cells(f"{start}{row}:{end}{row}")
    c = ws[f"{start}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def build() -> None:
    wb = Workbook()

    # ═══════════════════════════════════════════
    # Parámetros 2026
    # ═══════════════════════════════════════════
    p = wb.active
    p.title = "Parametros"
    p.sheet_view.showGridLines = False
    p.column_dimensions["A"].width = 3
    p.column_dimensions["B"].width = 42
    p.column_dimensions["C"].width = 18
    p.column_dimensions["D"].width = 48

    header_bar(p, 1, "B", "D", "ConTabilizalo.com  ·  Parámetros de nómina Colombia  ·  v2.0")
    p.row_dimensions[1].height = 22

    p.merge_cells("B2:D2")
    p["B2"].value = (
        "Cifras de referencia 2026 (Decretos 1469 y 1470 de 2025). "
        "Ajústalas cada año. Esta plantilla es de apoyo para pymes; no reemplaza un software de nómina electrónica ni asesoría laboral."
    )
    p["B2"].font = font(8, False, AMBER_TXT, True)
    p["B2"].fill = fill(AMBER)
    p["B2"].alignment = Alignment(wrap_text=True)
    p.row_dimensions[2].height = 40

    header_bar(p, 4, "B", "D", "DATOS DE LA EMPRESA", SKY)
    empresa = [
        (5, "Razón social / Nombre", "Tu Empresa S.A.S."),
        (6, "NIT", "900.000.000-0"),
        (7, "Periodo (ej. Marzo 2026 / 1Q Marzo)", "Marzo 2026"),
        (8, "Tipo de periodo", "Mensual"),
        (9, "Días del periodo (15 o 30)", 30),
        (10, "¿Aplica exoneración art. 114-1 ET? (Sí/No)", "Sí"),
        (11, "Clase de riesgo ARL por defecto", "I"),
    ]
    for row, label, val in empresa:
        p[f"B{row}"] = label
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)

    dv_periodo = DataValidation(type="list", formula1='"Mensual,Quincenal"', allow_blank=False)
    p.add_data_validation(dv_periodo)
    dv_periodo.add(p["C8"])
    dv_exo = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    p.add_data_validation(dv_exo)
    dv_exo.add(p["C10"])
    dv_arl = DataValidation(type="list", formula1='"I,II,III,IV,V"', allow_blank=False)
    p.add_data_validation(dv_arl)
    dv_arl.add(p["C11"])

    p["D5"] = "Se copia automáticamente a la hoja Nómina"
    p["D5"].font = font(8, False, MUTED, True)

    header_bar(p, 13, "B", "D", "CIFRAS LEGALES DEL AÑO (EDITABLES)", SKY)
    legales = [
        (14, "SMMLV", 1750905, "Salario mínimo mensual legal vigente 2026"),
        (15, "Auxilio de transporte", 249095, "Hasta 2 SMMLV de salario"),
        (16, "Tope auxilio (2 SMMLV)", "=C14*2", "Calculado"),
        (17, "Tope solidaridad (4 SMMLV)", "=C14*4", "Desde este IBC aplica FSP 1%"),
        (18, "Tope exoneración (10 SMMLV)", "=C14*10", "Art. 114-1 ET"),
        (19, "Horas mes (jornada)", 210, "Ley 2101/2021 — ajustar si cambia"),
    ]
    for row, label, val, note in legales:
        p[f"B{row}"] = label
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        if row != 19:
            money(p[f"C{row}"])
        p[f"D{row}"] = note
        p[f"D{row}"].font = font(8, False, MUTED)

    header_bar(p, 21, "B", "D", "TARIFAS TRABAJADOR (sobre IBC)", SKY)
    trab = [
        (22, "% Salud trabajador", 0.04, "4%"),
        (23, "% Pensión trabajador", 0.04, "4%"),
        (24, "% Fondo solidaridad (si IBC ≥ 4 SMMLV)", 0.01, "1% simplificado; confirma tramos altos"),
    ]
    for row, label, val, note in trab:
        p[f"B{row}"] = label
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        pct(p[f"C{row}"])
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        p[f"D{row}"] = note
        p[f"D{row}"].font = font(8, False, MUTED)

    header_bar(p, 26, "B", "D", "TARIFAS EMPLEADOR", SKY)
    emp = [
        (27, "% Salud empleador", 0.085, "8,5% — 0% si exonerado 114-1"),
        (28, "% Pensión empleador", 0.12, "12%"),
        (29, "% Caja compensación", 0.04, "4%"),
        (30, "% SENA", 0.02, "2% — 0% si exonerado"),
        (31, "% ICBF", 0.03, "3% — 0% si exonerado"),
        (32, "% ARL clase I", 0.00522, "Oficinas / admin"),
        (33, "% ARL clase II", 0.01044, ""),
        (34, "% ARL clase III", 0.02436, ""),
        (35, "% ARL clase IV", 0.0435, ""),
        (36, "% ARL clase V", 0.0696, ""),
    ]
    for row, label, val, note in emp:
        p[f"B{row}"] = label
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        pct(p[f"C{row}"])
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        p[f"D{row}"] = note
        p[f"D{row}"].font = font(8, False, MUTED)

    header_bar(p, 38, "B", "D", "PROVISIONES MENSUALES (referencia legal)", SKY)
    prov = [
        (39, "% Cesantías", 0.0833, "8,33% = 1/12 · base: salario + auxilio"),
        (40, "% Intereses cesantías", 0.01, "1% mens. ≈ 12% anual sobre cesantías"),
        (41, "% Prima de servicios", 0.0833, "8,33% = 1/12 · base: salario + auxilio"),
        (42, "% Vacaciones", 0.0417, "4,17% = 0,5/12 · base: salario sin auxilio"),
    ]
    for row, label, val, note in prov:
        p[f"B{row}"] = label
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        pct(p[f"C{row}"])
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        p[f"D{row}"] = note
        p[f"D{row}"].font = font(8, False, MUTED)

    p["B44"] = "Celda ARL efectiva (según clase en C11):"
    p["B44"].font = font(9, True, MUTED)
    p["C44"] = '=IF(C11="I",C32,IF(C11="II",C33,IF(C11="III",C34,IF(C11="IV",C35,C36))))'
    pct(p["C44"])
    p["C44"].border = thin
    p["C44"].fill = fill(GREEN_BG)

    # ═══════════════════════════════════════════
    # Empleados
    # ═══════════════════════════════════════════
    e = wb.create_sheet("Empleados")
    e.sheet_view.showGridLines = False
    widths = [3, 5, 28, 14, 22, 14, 12, 14, 18, 18, 12]
    for i, w in enumerate(widths, 1):
        e.column_dimensions[get_column_letter(i)].width = w

    header_bar(e, 1, "B", "K", "Maestro de empleados  ·  completa una vez y reutiliza en cada periodo")
    headers = [
        "#",
        "Nombre completo",
        "Documento",
        "Cargo",
        "Tipo contrato",
        "Sueldo básico",
        "Aux. transporte",
        "EPS",
        "Fondo pensión",
        "Activo",
    ]
    for i, h in enumerate(headers, 2):
        cell = e.cell(3, i, h)
        cell.font = font(9, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    e.row_dimensions[3].height = 32

    samples = [
        (1, "Ana María López", "1020304050", "Asistente admin.", "Indefinido", 1750905, "Sí", "Nueva EPS", "Protección", "Sí"),
        (2, "Carlos Pérez", "79800123", "Vendedor", "Indefinido", 2200000, "Sí", "Sura EPS", "Porvenir", "Sí"),
        (3, "Laura Gómez", "52999888", "Contadora", "Indefinido", 3500000, "No", "Sanitas", "Colfondos", "Sí"),
        (4, "Diego Ruiz", "80111222", "Mensajero", "Obra o labor", 1750905, "Sí", "Compensar", "Protección", "Sí"),
    ]
    dv_si = DataValidation(type="list", formula1='"Sí,No"', allow_blank=True)
    e.add_data_validation(dv_si)
    dv_cto = DataValidation(
        type="list",
        formula1='"Indefinido,Término fijo,Obra o labor,Aprendizaje"',
        allow_blank=True,
    )
    e.add_data_validation(dv_cto)

    for r, rowdata in enumerate(samples, 4):
        for c, val in enumerate(rowdata, 2):
            cell = e.cell(r, c, val)
            cell.border = thin
            cell.font = font(10)
            if c == 7:
                money(cell)
        dv_si.add(e.cell(r, 8))
        dv_si.add(e.cell(r, 11))
        dv_cto.add(e.cell(r, 6))

    for r in range(8, 24):
        e.cell(r, 2, r - 3).border = thin
        for c in range(3, 12):
            e.cell(r, c).border = thin
            e.cell(r, c).fill = fill(SOFT)
        dv_si.add(e.cell(r, 8))
        dv_si.add(e.cell(r, 11))
        dv_cto.add(e.cell(r, 6))
        money(e.cell(r, 7))

    e["B25"] = "Tip: marca Activo = No para omitir al empleado en la liquidación del periodo."
    e["B25"].font = font(8, False, MUTED, True)

    # ═══════════════════════════════════════════
    # Nómina del periodo (principal)
    # ═══════════════════════════════════════════
    n = wb.create_sheet("Nomina", 0)
    n.sheet_view.showGridLines = False
    n.page_setup.orientation = "landscape"
    n.page_setup.fitToPage = True
    n.page_setup.fitToWidth = 1
    n.page_setup.fitToHeight = 0

    # Wider columns for payroll
    col_w = {
        "A": 2.5,
        "B": 4,
        "C": 22,
        "D": 12,
        "E": 7,
        "F": 11,
        "G": 10,
        "H": 10,
        "I": 10,
        "J": 11,
        "K": 11,
        "L": 11,
        "M": 10,
        "N": 10,
        "O": 10,
        "P": 10,
        "Q": 11,
        "R": 11,
    }
    for col, w in col_w.items():
        n.column_dimensions[col].width = w

    header_bar(n, 1, "B", "R", "ConTabilizalo.com  ·  Liquidación de nómina PyME  ·  v2.0 Colombia")
    n.row_dimensions[1].height = 20

    n.merge_cells("B2:G2")
    n["B2"] = '=Parametros!C5'
    n["B2"].font = font(14, True, NAVY)

    n["H2"] = "NIT"
    n["H2"].font = font(8, True, MUTED)
    n.merge_cells("I2:J2")
    n["I2"] = "=Parametros!C6"
    n["I2"].font = font(10, True, SLATE)

    n["K2"] = "Periodo"
    n["K2"].font = font(8, True, MUTED)
    n.merge_cells("L2:N2")
    n["L2"] = "=Parametros!C7"
    n["L2"].font = font(10, True, SKY)
    n["L2"].fill = fill(SKY_SOFT)

    n["O2"] = "Días"
    n["O2"].font = font(8, True, MUTED)
    n["P2"] = "=Parametros!C9"
    n["P2"].font = font(12, True, NAVY)
    n["P2"].fill = fill(SKY_SOFT)
    n["P2"].border = thin

    n.merge_cells("B3:R3")
    n["B3"] = (
        "Plantilla de apoyo para liquidar el periodo (mes o quincena). "
        "Completa novedades (días, horas extras, comisiones, otras deducciones). "
        "IBC ≈ Devengado − auxilio de transporte. Verifica cifras en Parámetros cada año. "
        "No sustituye nómina electrónica DIAN ni liquidación oficial firmada."
    )
    n["B3"].font = font(8, False, AMBER_TXT, True)
    n["B3"].fill = fill(AMBER)
    n["B3"].alignment = Alignment(wrap_text=True)
    n.row_dimensions[3].height = 36

    # Group headers row 5
    n.merge_cells("B5:B6")
    n["B5"] = "#"
    n.merge_cells("C5:C6")
    n["C5"] = "Empleado"
    n.merge_cells("D5:D6")
    n["D5"] = "Documento"
    n.merge_cells("E5:E6")
    n["E5"] = "Días"

    n.merge_cells("F5:K5")
    n["F5"] = "DEVENGADO"
    n["F5"].font = font(9, True, WHITE)
    n["F5"].fill = fill(GREEN)
    n["F5"].alignment = Alignment(horizontal="center")

    n.merge_cells("L5:P5")
    n["L5"] = "DEDUCCIONES"
    n["L5"].font = font(9, True, WHITE)
    n["L5"].fill = fill("B45309")
    n["L5"].alignment = Alignment(horizontal="center")

    n.merge_cells("Q5:Q6")
    n["Q5"] = "NETO A PAGAR"
    n.merge_cells("R5:R6")
    n["R5"] = "IBC"

    for col in ("B", "C", "D", "E", "Q", "R"):
        n[f"{col}5"].font = font(9, True, WHITE)
        n[f"{col}5"].fill = fill(NAVY)
        n[f"{col}5"].alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")
        n[f"{col}5"].border = thin

    sub = [
        ("F", "Sueldo básico"),
        ("G", "Salario periodo"),
        ("H", "H. extras / recargos"),
        ("I", "Comisiones"),
        ("J", "Aux. transporte"),
        ("K", "Total devengado"),
        ("L", "Salud 4%"),
        ("M", "Pensión 4%"),
        ("N", "Solidaridad"),
        ("O", "Otras deducc."),
        ("P", "Total deducc."),
    ]
    for col, label in sub:
        cell = n[f"{col}6"]
        cell.value = label
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY if col < "L" else "C2410C")
        cell.alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")
        cell.border = thin
    n.row_dimensions[5].height = 18
    n.row_dimensions[6].height = 36

    # Data rows 7-21 linked to Empleados where possible + formulas
    # User fills: E (días), F can link from empleados, H, I, O
    # Auto: G, J, K, L, M, N, P, Q, R

    for i in range(15):
        row = 7 + i
        emp_row = 4 + i  # Empleados sheet

        n[f"B{row}"] = i + 1
        n[f"B{row}"].alignment = Alignment(horizontal="center")
        n[f"B{row}"].border = thin

        # Nombre / doc from Empleados if Activo=Sí
        n[f"C{row}"] = (
            f'=IF(Empleados!K{emp_row}="Sí",Empleados!C{emp_row},"")'
            if i < 20
            else ""
        )
        n[f"D{row}"] = f'=IF(Empleados!K{emp_row}="Sí",Empleados!D{emp_row},"")'
        n[f"C{row}"].border = thin
        n[f"D{row}"].border = thin

        # Días — default from Parametros if employee active
        n[f"E{row}"] = f'=IF(C{row}="","",Parametros!$C$9)'
        n[f"E{row}"].border = thin
        n[f"E{row}"].fill = fill(SOFT)
        n[f"E{row}"].alignment = Alignment(horizontal="center")

        # Sueldo básico from master
        n[f"F{row}"] = f'=IF(C{row}="","",Empleados!G{emp_row})'
        money(n[f"F{row}"])
        n[f"F{row}"].border = thin

        # Salario periodo = básico/30*días
        n[f"G{row}"] = f'=IF(OR(C{row}="",E{row}=""),"",F{row}/30*E{row})'
        money(n[f"G{row}"])
        n[f"G{row}"].border = thin

        # HE / comisiones — input
        n[f"H{row}"] = f'=IF(C{row}="","",0)'
        n[f"I{row}"] = f'=IF(C{row}="","",0)'
        money(n[f"H{row}"])
        money(n[f"I{row}"])
        n[f"H{row}"].border = thin
        n[f"I{row}"].border = thin
        n[f"H{row}"].fill = fill(SOFT)
        n[f"I{row}"].fill = fill(SOFT)

        # Auxilio: si sueldo básico <= 2 SMMLV y empleado tiene auxilio Sí
        n[f"J{row}"] = (
            f'=IF(C{row}="","",'
            f'IF(AND(Empleados!H{emp_row}="Sí",F{row}<=Parametros!$C$16),'
            f'Parametros!$C$15/30*E{row},0))'
        )
        money(n[f"J{row}"])
        n[f"J{row}"].border = thin

        # Total devengado
        n[f"K{row}"] = f'=IF(C{row}="","",G{row}+H{row}+I{row}+J{row})'
        money(n[f"K{row}"])
        n[f"K{row}"].border = thin
        n[f"K{row}"].font = font(10, True, GREEN)

        # IBC = devengado - auxilio (mínimo proporcional SMMLV simplificado: max(ibc, smmlv/30*dias) opcional)
        # Use: MAX(K-J, Parametros SMMLV/30*días) when there is salary
        n[f"R{row}"] = (
            f'=IF(C{row}="","",MAX(K{row}-J{row},Parametros!$C$14/30*E{row}))'
        )
        money(n[f"R{row}"])
        n[f"R{row}"].border = thin

        # Salud / pensión 4%
        n[f"L{row}"] = f'=IF(C{row}="","",ROUND(R{row}*Parametros!$C$22,0))'
        n[f"M{row}"] = f'=IF(C{row}="","",ROUND(R{row}*Parametros!$C$23,0))'
        money(n[f"L{row}"])
        money(n[f"M{row}"])
        n[f"L{row}"].border = thin
        n[f"M{row}"].border = thin

        # Solidaridad si IBC >= 4 SMMLV (proporcional: compare monthly-equivalent)
        # Use basic monthly salary F >= 4*SMMLV OR R*30/E >= 4*SMMLV
        n[f"N{row}"] = (
            f'=IF(C{row}="","",'
            f'IF(F{row}>=Parametros!$C$17,ROUND(R{row}*Parametros!$C$24,0),0))'
        )
        money(n[f"N{row}"])
        n[f"N{row}"].border = thin

        # Otras deducciones input
        n[f"O{row}"] = f'=IF(C{row}="","",0)'
        money(n[f"O{row}"])
        n[f"O{row}"].border = thin
        n[f"O{row}"].fill = fill(SOFT)

        # Total deducciones
        n[f"P{row}"] = f'=IF(C{row}="","",L{row}+M{row}+N{row}+O{row})'
        money(n[f"P{row}"])
        n[f"P{row}"].border = thin

        # Neto
        n[f"Q{row}"] = f'=IF(C{row}="","",K{row}-P{row})'
        money(n[f"Q{row}"])
        n[f"Q{row}"].border = thin
        n[f"Q{row}"].font = font(11, True, NAVY)
        n[f"Q{row}"].fill = fill(SKY_SOFT)

        for col in "BCDEFGHIJKLMNOPQR":
            if n[f"{col}{row}"].value is None:
                n[f"{col}{row}"].border = thin

    # Totals row
    tot = 22
    n[f"B{tot}"] = ""
    n.merge_cells(f"C{tot}:E{tot}")
    n[f"C{tot}"] = "TOTALES DEL PERIODO"
    n[f"C{tot}"].font = font(10, True, WHITE)
    n[f"C{tot}"].fill = fill(TOTAL)
    for col in "FGHIJKLMNOPQR":
        if col in "GHIJKLPQR":
            n[f"{col}{tot}"] = f"=SUM({col}7:{col}21)"
            money(n[f"{col}{tot}"])
        n[f"{col}{tot}"].font = font(10, True, WHITE)
        n[f"{col}{tot}"].fill = fill(TOTAL)
        n[f"{col}{tot}"].border = thin
    n[f"C{tot}"].border = thin

    n.merge_cells("B24:R24")
    n["B24"] = (
        "Celdas en gris claro = novedades editables (días, horas extras, comisiones, otras deducciones). "
        "El resto se calcula solo. Firma empleador: _____________    Trabajador (acuse): _____________"
    )
    n["B24"].font = font(8, False, MUTED, True)

    # ═══════════════════════════════════════════
    # Costo empleador
    # ═══════════════════════════════════════════
    c = wb.create_sheet("Costo empleador")
    c.sheet_view.showGridLines = False
    for i, w in enumerate([3, 22, 14, 14, 14, 14, 14, 14, 14, 14], 1):
        c.column_dimensions[get_column_letter(i)].width = w

    header_bar(c, 1, "B", "J", "Aportes y provisiones a cargo del empleador  ·  mismo periodo")
    c.merge_cells("B2:J2")
    c["B2"] = (
        "Si en Parámetros marcaste exoneración art. 114-1 ET = Sí, salud empleador / SENA / ICBF "
        "quedan en $0 para quienes ganan menos de 10 SMMLV (típico en pymes contribuyentes de renta)."
    )
    c["B2"].font = font(8, False, AMBER_TXT, True)
    c["B2"].fill = fill(AMBER)
    c["B2"].alignment = Alignment(wrap_text=True)
    c.row_dimensions[2].height = 36

    ch = ["Empleado", "IBC", "Salud emp.", "Pensión 12%", "ARL", "Caja 4%", "SENA", "ICBF", "Total aportes"]
    for i, h in enumerate(ch, 2):
        cell = c.cell(4, i, h)
        cell.font = font(9, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    c.row_dimensions[4].height = 30

    for i in range(15):
        row = 5 + i
        nr = 7 + i  # Nomina row
        c[f"B{row}"] = f"=Nomina!C{nr}"
        c[f"C{row}"] = f'=IF(B{row}="","",Nomina!R{nr})'
        money(c[f"C{row}"])

        # Salud emp: if exo Sí and F (sueldo) < 10 SMMLV then 0 else 8.5%
        c[f"D{row}"] = (
            f'=IF(B{row}="","",'
            f'IF(AND(Parametros!$C$10="Sí",Nomina!F{nr}<Parametros!$C$18),0,'
            f'ROUND(C{row}*Parametros!$C$27,0)))'
        )
        c[f"E{row}"] = f'=IF(B{row}="","",ROUND(C{row}*Parametros!$C$28,0))'
        c[f"F{row}"] = f'=IF(B{row}="","",ROUND(C{row}*Parametros!$C$44,0))'
        c[f"G{row}"] = f'=IF(B{row}="","",ROUND(C{row}*Parametros!$C$29,0))'
        c[f"H{row}"] = (
            f'=IF(B{row}="","",'
            f'IF(AND(Parametros!$C$10="Sí",Nomina!F{nr}<Parametros!$C$18),0,'
            f'ROUND(C{row}*Parametros!$C$30,0)))'
        )
        c[f"I{row}"] = (
            f'=IF(B{row}="","",'
            f'IF(AND(Parametros!$C$10="Sí",Nomina!F{nr}<Parametros!$C$18),0,'
            f'ROUND(C{row}*Parametros!$C$31,0)))'
        )
        c[f"J{row}"] = f'=IF(B{row}="","",D{row}+E{row}+F{row}+G{row}+H{row}+I{row})'
        for col in "CDEFGHIJ":
            money(c[f"{col}{row}"])
            c[f"{col}{row}"].border = thin
        c[f"B{row}"].border = thin
        c[f"J{row}"].font = font(10, True, NAVY)

    tr = 20
    c[f"B{tr}"] = "TOTAL"
    c[f"B{tr}"].font = font(10, True, WHITE)
    c[f"B{tr}"].fill = fill(TOTAL)
    for col in "CDEFGHIJ":
        c[f"{col}{tr}"] = f"=SUM({col}5:{col}19)"
        money(c[f"{col}{tr}"])
        c[f"{col}{tr}"].font = font(10, True, WHITE)
        c[f"{col}{tr}"].fill = fill(TOTAL)
        c[f"{col}{tr}"].border = thin

    header_bar(
        c,
        22,
        "B",
        "F",
        "PROVISIONES DEL PERIODO (bases legales distintas)",
        SKY,
    )
    c["B23"] = "Base prima/cesantías/intereses (salario periodo + HE + comisiones + auxilio)"
    c["B23"].font = font(8, True, MUTED)
    c["C23"] = "=Nomina!G22+Nomina!H22+Nomina!I22+Nomina!J22"
    money(c["C23"])
    c["C23"].border = thin
    c["D23"] = "Incluye auxilio (Ley 1/1963 art. 7)"
    c["D23"].font = font(8, False, MUTED, True)

    c["B24"] = "Base vacaciones (salario ordinario del periodo, sin auxilio)"
    c["B24"].font = font(8, True, MUTED)
    c["C24"] = "=Nomina!G22"
    money(c["C24"])
    c["C24"].border = thin
    c["D24"] = "Sin auxilio ni (en esta plantilla) HE/comisiones"
    c["D24"].font = font(8, False, MUTED, True)

    # Cesantías / prima / intereses sobre base con auxilio; vacaciones sobre salario
    c["B26"] = "Cesantías (8,33%)"
    c["C26"] = "=ROUND(C23*Parametros!$C$39,0)"
    c["B27"] = "Intereses sobre cesantías (1% mens. ≈ 12% anual)"
    c["C27"] = "=ROUND(C23*Parametros!$C$40,0)"
    c["B28"] = "Prima de servicios (8,33%)"
    c["C28"] = "=ROUND(C23*Parametros!$C$41,0)"
    c["B29"] = "Vacaciones (4,17%)"
    c["C29"] = "=ROUND(C24*Parametros!$C$42,0)"
    for row in (26, 27, 28, 29):
        c[f"B{row}"].font = font(9, True, MUTED)
        money(c[f"C{row}"])
        c[f"C{row}"].border = thin
        c[f"C{row}"].fill = fill(GREEN_BG)

    c["B31"] = "Total provisiones"
    c["B31"].font = font(10, True, WHITE)
    c["B31"].fill = fill(NAVY)
    c["C31"] = "=SUM(C26:C29)"
    money(c["C31"])
    c["C31"].font = font(11, True, WHITE)
    c["C31"].fill = fill(NAVY)

    c["B33"] = "Costo laboral del periodo (neto pagado + aportes + provisiones)"
    c["B33"].font = font(9, True, MUTED)
    c["C33"] = "=Nomina!Q22+J20+C31"
    money(c["C33"])
    c["C33"].font = font(14, True, NAVY)
    c["C33"].fill = fill(SKY_SOFT)
    c["C33"].border = thin

    # ═══════════════════════════════════════════
    # Instrucciones
    # ═══════════════════════════════════════════
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 14, 70, 20]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    header_bar(ins, 1, "B", "C", "Cómo liquidar la nómina mes a mes (o por quincena)")
    ins["B3"] = "1. Parámetros"
    ins["B3"].font = font(12, True, SKY)
    ins.merge_cells("B4:C5")
    ins["B4"] = (
        "Cada año actualiza SMMLV, auxilio de transporte y confirma si tu empresa aplica "
        "la exoneración del art. 114-1 del Estatuto Tributario. Elige clase de riesgo ARL."
    )
    ins["B4"].alignment = Alignment(wrap_text=True)

    ins["B7"] = "2. Empleados"
    ins["B7"].font = font(12, True, SKY)
    ins.merge_cells("B8:C9")
    ins["B8"] = (
        "Mantén el maestro al día: sueldo básico, si tiene derecho a auxilio de transporte, "
        "EPS y fondo. Pon Activo = No cuando alguien no deba liquidarse en el periodo."
    )
    ins["B8"].alignment = Alignment(wrap_text=True)

    ins["B11"] = "3. Nómina del periodo"
    ins["B11"].font = font(12, True, SKY)
    ins.merge_cells("B12:C14")
    ins["B12"] = (
        "En Parámetros define el nombre del periodo y los días (30 o 15). "
        "En la hoja Nómina ajusta días realmente trabajados, horas extras/recargos, "
        "comisiones y otras deducciones (libranzas, embargos). "
        "Salario del periodo, auxilio, IBC, salud, pensión, solidaridad y neto se calculan solos."
    )
    ins["B12"].alignment = Alignment(wrap_text=True)

    ins["B16"] = "4. Costo empleador"
    ins["B16"].font = font(12, True, SKY)
    ins.merge_cells("B17:C18")
    ins["B17"] = (
        "Revisa aportes (pensión, ARL, caja; salud/SENA/ICBF según exoneración) y "
        "provisiones de cesantías, intereses, prima y vacaciones. Úsalo para proyectar caja."
    )
    ins["B17"].alignment = Alignment(wrap_text=True)

    ins["B20"] = "Referencia normativa (resumen)"
    ins["B20"].font = font(12, True, SKY)
    bullets = [
        "SMMLV 2026: $1.750.905 · Auxilio transporte: $249.095 (Decretos 1469 y 1470 de 2025).",
        "Trabajador: salud 4% + pensión 4% sobre IBC; FSP 1% desde 4 SMMLV (tramos altos: confirma %).",
        "Empleador: pensión 12%, ARL según clase, caja 4%; salud 8,5% / SENA 2% / ICBF 3% según art. 114-1 ET.",
        "IBC: pagos salariales (sin auxilio). Auxilio sí entra en base de prima y cesantías; no en vacaciones ni IBC.",
        "Provisiones mensuales: cesantías/prima 8,33%, intereses 1%, vacaciones 4,17% (bases distintas).",
        "Esta plantilla no genera nómina electrónica ni reemplaza un sistema autorizado DIAN.",
    ]
    for i, t in enumerate(bullets):
        ins[f"B{21+i}"] = f"• {t}"
        ins[f"B{21+i}"].font = font(9)
        ins.merge_cells(f"B{21+i}:C{21+i}")
        ins[f"B{21+i}"].alignment = Alignment(wrap_text=True)
        ins.row_dimensions[21 + i].height = 28

    ins["B27"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B27"].font = font(10, False, SKY)

    # Order sheets
    wb._sheets = [n, e, c, p, ins]

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
