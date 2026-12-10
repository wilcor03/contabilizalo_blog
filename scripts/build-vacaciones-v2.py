# -*- coding: utf-8 -*-
"""Cálculo de vacaciones laborales — ConTabilizalo_VACACIONES_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_VACACIONES_V2.xlsx"
YEAR = datetime.now().year

SMMLV = 1_750_905
AUXILIO = 249_095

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

    # ── Calculo ──
    r = wb.active
    r.title = "Calculo"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.35, bottom=0.35)

    for col, w in zip("ABCDEFGH", [2.5, 30, 14, 14, 16, 14, 14, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Cálculo de vacaciones laborales  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:E2")
    r["B2"] = "VACACIONES (CST)"
    r["B2"].font = font(18, True, NAVY)
    r["F2"] = "Fecha"
    r["F2"].font = font(9, True, MUTED)
    r["G2"] = f"{YEAR}-06-15"
    r["G2"].border = thin
    r["G2"].fill = fill(SOFT)
    r["G2"].number_format = "YYYY-MM-DD"

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Colombia: 15 días hábiles por año (art. 186 CST). "
        "Base SIN auxilio de transporte. "
        "Disfrute ≠ compensación en dinero (bases distintas). "
        "Herramienta de apoyo: valida con tu contador / abogado laboral."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 42

    # Empleador / trabajador
    bar(r, 5, "B", "G", "EMPLEADOR Y TRABAJADOR (celdas grises = editar)", SKY)
    fields = [
        (6, "B", "Empresa", "C", "E", "=Parametros!C3"),
        (6, "F", "NIT", "G", "G", "=Parametros!C4"),
        (7, "B", "Trabajador", "C", "E", "Carlos Ruiz"),
        (7, "F", "C.C.", "G", "G", "80.000.000"),
        (8, "B", "Cargo", "C", "E", "Auxiliar contable"),
        (8, "F", "Ciudad", "G", "G", "=Parametros!C5"),
    ]
    for row, la, lab, va, ve, val in fields:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)

    # Periodo y modalidad
    bar(r, 10, "B", "G", "PERIODO Y MODALIDAD", NAVY)
    r["B11"] = "Fecha ingreso"
    r["B11"].font = font(8, True, MUTED)
    r.merge_cells("C11:D11")
    r["C11"] = f"{YEAR - 1}-03-01"
    r["C11"].number_format = "YYYY-MM-DD"
    r["C11"].border = thin
    r["C11"].fill = fill(SOFT)

    r["E11"] = "Fecha corte / inicio vac."
    r["E11"].font = font(8, True, MUTED)
    r.merge_cells("F11:G11")
    r["F11"] = f"{YEAR}-03-01"
    r["F11"].number_format = "YYYY-MM-DD"
    r["F11"].border = thin
    r["F11"].fill = fill(SOFT)

    r["B12"] = "Modalidad"
    r["B12"].font = font(8, True, MUTED)
    r.merge_cells("C12:D12")
    r["C12"] = "Disfrute"
    r["C12"].border = thin
    r["C12"].fill = fill(SOFT)
    r["C12"].font = font(11, True, NAVY)
    dv = DataValidation(type="list", formula1='"Disfrute,Compensación en dinero"', allow_blank=False)
    r.add_data_validation(dv)
    dv.add(r["C12"])

    r["E12"] = "Días hábiles a disfrutar"
    r["E12"].font = font(8, True, MUTED)
    r.merge_cells("F12:G12")
    r["F12"] = 15
    r["F12"].border = thin
    r["F12"].fill = fill(SOFT)
    r["F12"].font = font(11, True, NAVY)

    r["B13"] = "Días laborados (aprox. 360)"
    r["B13"].font = font(8, True, MUTED)
    r.merge_cells("C13:D13")
    r["C13"] = "=MAX(1,ROUND((F11-C11+1)*360/365,0))"
    r["C13"].border = thin
    r["C13"].fill = fill(SKY_SOFT)
    r["C13"].font = font(11, True, NAVY)

    r["E13"] = "Días vac. causados (15/360)"
    r["E13"].font = font(8, True, MUTED)
    r.merge_cells("F13:G13")
    r["F13"] = "=ROUND(C13*15/360,2)"
    r["F13"].border = thin
    r["F13"].fill = fill(GREEN_BG)
    r["F13"].font = font(11, True, GREEN)
    r["F13"].number_format = "0.00"

    r.merge_cells("B14:G14")
    r["B14"] = (
        "Disfrute: usa «días hábiles a disfrutar» (mín. 6 continuos no acumulables — art. 190). "
        "Compensación: se paga sobre días causados (p. ej. fin de contrato / Ley 995/2005)."
    )
    r["B14"].font = font(7, False, MUTED, True)
    r["B14"].alignment = Alignment(wrap_text=True)
    r.row_dimensions[14].height = 30

    # Base salarial
    bar(r, 16, "B", "G", "BASE SALARIAL (SIN auxilio de transporte)", SKY)
    r["B17"] = "Salario mensual ordinario"
    r["B17"].font = font(8, True, MUTED)
    r.merge_cells("C17:D17")
    r["C17"] = 2_000_000
    money(r["C17"])
    r["C17"].border = thin
    r["C17"].fill = fill(SOFT)
    r["C17"].font = font(11, True, NAVY)

    r["E17"] = "Auxilio transporte (NO entra)"
    r["E17"].font = font(8, True, MUTED)
    r.merge_cells("F17:G17")
    r["F17"] = 0
    money(r["F17"])
    r["F17"].border = thin
    r["F17"].fill = fill(ROSE_BG)
    r["F17"].font = font(10, True, ROSE)

    r["B18"] = "Promedio variables (HE, recargos…)"
    r["B18"].font = font(8, True, MUTED)
    r.merge_cells("C18:D18")
    r["C18"] = "=Promedio!G20"
    money(r["C18"])
    r["C18"].border = thin
    r["C18"].fill = fill(SKY_SOFT)

    r["E18"] = "¿Incluir variables en esta base?"
    r["E18"].font = font(8, True, MUTED)
    r.merge_cells("F18:G18")
    r["F18"] = "Según modalidad"
    r["F18"].border = thin
    r["F18"].fill = fill(SOFT)
    dv2 = DataValidation(type="list", formula1='"Según modalidad,Sí,No"', allow_blank=False)
    r.add_data_validation(dv2)
    dv2.add(r["F18"])

    r["B19"] = "Variables aplicadas"
    r["B19"].font = font(8, True, MUTED)
    r.merge_cells("C19:D19")
    # Disfrute: por defecto No (salvo salario variable); Compensación: Sí; override Sí/No
    r["C19"] = (
        '=IF(F18="Sí",C18,IF(F18="No",0,IF(C12="Compensación en dinero",C18,0)))'
    )
    money(r["C19"])
    r["C19"].border = thin

    r["E19"] = "Base vacaciones"
    r["E19"].font = font(8, True, MUTED)
    r.merge_cells("F19:G19")
    r["F19"] = "=C17+C19"
    money(r["F19"])
    r["F19"].border = thin
    r["F19"].font = font(12, True, NAVY)
    r["F19"].fill = fill(GREEN_BG)

    r.merge_cells("B20:G20")
    r["B20"] = (
        "Disfrute (fijo): suele usarse el salario ordinario al iniciar vacaciones; "
        "variables solo si el salario es variable (promedio). "
        "Compensación en dinero: incluye elementos salariales (HE, recargos, comisiones); "
        "nunca el auxilio de transporte. Ajusta en Promedio o elige Sí/No."
    )
    r["B20"].font = font(7, False, MUTED, True)
    r["B20"].alignment = Alignment(wrap_text=True)
    r.row_dimensions[20].height = 44

    # Resultados
    bar(r, 22, "B", "G", "RESULTADO", NAVY)
    for col, h in [("B", "Concepto"), ("C", "Detalle"), ("E", "Fórmula"), ("G", "Valor")]:
        cell = r[f"{col}23"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
    r.merge_cells("C23:D23")
    r.merge_cells("E23:F23")

    rows_res = [
        (
            24,
            "Valor disfrute (si aplica)",
            "Base / 30 × días a disfrutar",
            "Base÷30×días",
            '=IF(C12="Disfrute",F19/30*F12,0)',
        ),
        (
            25,
            "Valor compensación (si aplica)",
            "Base × días laborados / 720",
            "Base×días lab./720",
            '=IF(C12="Compensación en dinero",F19*C13/720,0)',
        ),
        (
            26,
            "Equivalente 15 días / año",
            "Referencia año completo",
            "Base÷30×15",
            "=F19/30*15",
        ),
        (
            27,
            "Días causados (pago)",
            "Para compensación",
            "Días laborados×15/360",
            "=F13",
        ),
    ]
    for row, concepto, detalle, formula, valor in rows_res:
        r[f"B{row}"] = concepto
        r[f"B{row}"].font = font(9)
        r[f"B{row}"].border = thin
        r.merge_cells(f"C{row}:D{row}")
        r[f"C{row}"] = detalle
        r[f"C{row}"].font = font(8, False, MUTED)
        r[f"C{row}"].border = thin
        r.merge_cells(f"E{row}:F{row}")
        r[f"E{row}"] = formula
        r[f"E{row}"].font = font(8, False, MUTED)
        r[f"E{row}"].border = thin
        r[f"G{row}"] = valor
        if row == 27:
            r[f"G{row}"].number_format = "0.00"
        else:
            money(r[f"G{row}"])
        r[f"G{row}"].border = thin
        r[f"G{row}"].font = font(10, True, NAVY)

    r["B29"] = "TOTAL A PAGAR (según modalidad)"
    r["B29"].font = font(11, True, WHITE)
    r["B29"].fill = fill(NAVY)
    r.merge_cells("B29:F29")
    r["G29"] = "=G24+G25"
    money(r["G29"])
    r["G29"].font = font(14, True, WHITE)
    r["G29"].fill = fill(NAVY)
    r["G29"].border = thin

    r.merge_cells("B31:G31")
    r["B31"] = (
        "Firmas: Empleador _____________  Trabajador _____________  "
        "Fecha: _____________   Adjuntar aviso de vacaciones (15 días de anticipación — art. 187)."
    )
    r["B31"].font = font(8, False, MUTED)
    r.row_dimensions[31].height = 28

    # ── Promedio (salario variable) ──
    pavg = wb.create_sheet("Promedio")
    pavg.sheet_view.showGridLines = False
    for col, w in zip("ABCDEFG", [3, 14, 14, 14, 14, 16, 16]):
        pavg.column_dimensions[col].width = w
    bar(pavg, 1, "B", "G", f"Asistente promedio salarial (salario variable) · {YEAR}")
    pavg.merge_cells("B2:G2")
    pavg["B2"] = (
        "Llena los meses con remuneración variable. El promedio mensual + promedio HE/recargos "
        "alimenta la celda de variables en Calculo. Si el salario es fijo, deja ceros."
    )
    pavg["B2"].font = font(8, False, MUTED, True)
    pavg["B2"].alignment = Alignment(wrap_text=True)
    pavg.row_dimensions[2].height = 32

    pavg["B4"] = "Mes"
    pavg["C4"] = "Remuneración del mes"
    pavg["E4"] = "Horas extras / recargos"
    for col in ("B", "C", "E"):
        pavg[f"{col}4"].font = font(8, True, WHITE)
        pavg[f"{col}4"].fill = fill(SKY)
        pavg[f"{col}4"].border = thin
    pavg.merge_cells("C4:D4")
    pavg.merge_cells("E4:F4")

    months = [
        "Enero",
        "Febrero",
        "Marzo",
        "Abril",
        "Mayo",
        "Junio",
        "Julio",
        "Agosto",
        "Septiembre",
        "Octubre",
        "Noviembre",
        "Diciembre",
    ]
    sample = [0] * 12  # default empty for clean use
    for i, m in enumerate(months):
        row = 5 + i
        pavg[f"B{row}"] = m
        pavg[f"B{row}"].font = font(9)
        pavg[f"B{row}"].border = thin
        pavg.merge_cells(f"C{row}:D{row}")
        pavg[f"C{row}"] = sample[i]
        money(pavg[f"C{row}"])
        pavg[f"C{row}"].border = thin
        pavg[f"C{row}"].fill = fill(SOFT)
        pavg.merge_cells(f"E{row}:F{row}")
        pavg[f"E{row}"] = 0
        money(pavg[f"E{row}"])
        pavg[f"E{row}"].border = thin
        pavg[f"E{row}"].fill = fill(SOFT)

    pavg["B17"] = "Promedio remuneración"
    pavg["B17"].font = font(9, True, MUTED)
    pavg.merge_cells("C17:D17")
    pavg["C17"] = '=IF(COUNTIF(C5:C16,">0")=0,0,AVERAGEIF(C5:C16,">0"))'
    money(pavg["C17"])
    pavg["C17"].border = thin
    pavg["C17"].fill = fill(GREEN_BG)

    pavg["E17"] = "Promedio HE/recargos"
    pavg["E17"].font = font(9, True, MUTED)
    pavg.merge_cells("F17:G17")
    pavg["F17"] = '=IF(COUNTIF(E5:E16,">0")=0,0,AVERAGEIF(E5:E16,">0"))'
    money(pavg["F17"])
    pavg["F17"].border = thin
    pavg["F17"].fill = fill(GREEN_BG)

    pavg["B19"] = "Sugerencia variables (HE/recargos)"
    pavg["B19"].font = font(9, True, MUTED)
    pavg.merge_cells("C19:D19")
    pavg["C19"] = "=F17"
    money(pavg["C19"])
    pavg["C19"].border = thin

    pavg["E19"] = "Si salario 100% variable →"
    pavg["E19"].font = font(8, True, MUTED)
    pavg.merge_cells("F19:G19")
    pavg["F19"] = "=MAX(0,C17-Calculo!C17)+F17"
    money(pavg["F19"])
    pavg["F19"].border = thin
    pavg["F19"].fill = fill(SKY_SOFT)

    pavg["B20"] = "Valor enviado a Calculo (variables)"
    pavg["B20"].font = font(10, True, WHITE)
    pavg["B20"].fill = fill(NAVY)
    pavg.merge_cells("B20:F20")
    pavg["G20"] = "=C19"
    money(pavg["G20"])
    pavg["G20"].font = font(12, True, WHITE)
    pavg["G20"].fill = fill(NAVY)
    pavg["G20"].border = thin

    pavg.merge_cells("B22:G23")
    pavg["B22"] = (
        "Tip: si el sueldo base ya está en Calculo!C17 y aquí solo capturas HE/recargos, "
        "deja G20 = promedio HE (C19). Si todo el mes es variable, usa F19 y cópialo a G20."
    )
    pavg["B22"].font = font(8, False, MUTED, True)
    pavg["B22"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Parametros ──
    p = wb.create_sheet("Parametros")
    p.sheet_view.showGridLines = False
    p.column_dimensions["A"].width = 3
    p.column_dimensions["B"].width = 36
    p.column_dimensions["C"].width = 28
    bar(p, 1, "B", "C", f"Parámetros Colombia {YEAR}")
    rows = [
        (3, "Razón social empleador", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "SMMLV (referencia)", SMMLV),
        (7, "Auxilio transporte (NO en vacaciones)", AUXILIO),
        (8, "Días hábiles por año (CST)", 15),
        (9, "Divisor compensación", 720),
    ]
    for row, lab, val in rows:
        p[f"B{row}"] = lab
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        if row in (6, 7):
            money(p[f"C{row}"])
    p["C6"].font = font(11, True, NAVY)
    p["C7"].font = font(11, True, ROSE)

    p.merge_cells("B11:C14")
    p["B11"] = (
        f"Cifras {YEAR}: SMMLV $1.750.905 (Dec. 1469/2025) · Auxilio $249.095 (Dec. 1470/2025). "
        "El auxilio NO hace parte de la base de vacaciones. "
        "Compensación: base × días / 720. Disfrute: base/30 × días hábiles. "
        "Aviso de inicio: 15 días de anticipación (art. 187 CST)."
    )
    p["B11"].font = font(8, False, MUTED, True)
    p["B11"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 22, 58, 12]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo calcular vacaciones v2.0 (Colombia {YEAR})")

    blocks = [
        (
            3,
            "1. Qué calcula esta plantilla",
            "Días causados (15 por cada 360 días laborados), valor de disfrute "
            "(salario diario × días hábiles) y valor de compensación en dinero "
            "(base × días laborados / 720). No incluye auxilio de transporte en la base.",
        ),
        (
            7,
            "2. Pasos",
            "1) Parametros: empresa. "
            "2) Calculo: fechas, modalidad Disfrute o Compensación, salario. "
            "3) Si hay variables, llena Promedio. "
            "4) Revisa TOTAL, imprime aviso y archiva.",
        ),
        (
            11,
            "3. Disfrute vs compensación",
            "Disfrute: el trabajador descansa; se paga el salario ordinario "
            "(y promedio si es variable). "
            "Compensación: se paga en dinero (fin de contrato o acuerdo permitido); "
            "la base suele incluir HE, recargos y comisiones. "
            "Mínimo 6 días hábiles continuos no acumulables (art. 190).",
        ),
        (
            15,
            "4. Qué NO descontar del periodo",
            "Permisos remunerados, incapacidades, licencia de maternidad/paternidad "
            "y calamidad doméstica comprobada no restan para causar vacaciones. "
            "Sí pueden afectar: suspensión, huelga, faltas injustificadas.",
        ),
        (
            19,
            "5. Límites",
            "No sustituye software de nómina ni asesoría laboral. "
            "Salario integral, vacaciones colectivas anticipadas y casos especiales "
            "requieren revisión caso a caso. Más formatos: contabilizalo.com/descargas",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    ins["B23"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B23"].font = font(10, False, SKY)

    wb._sheets = [r, pavg, p, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
