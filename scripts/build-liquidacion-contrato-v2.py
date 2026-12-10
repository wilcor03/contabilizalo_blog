# -*- coding: utf-8 -*-
"""Liquidación de contrato de trabajo — ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx"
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

    # ── Liquidación imprimible ──
    r = wb.active
    r.title = "Liquidacion"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.35, bottom=0.35)

    for col, w in zip("ABCDEFGH", [2.5, 28, 14, 14, 14, 14, 14, 2.5]):
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  Liquidación de contrato de trabajo  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:E2")
    r["B2"] = "LIQUIDACIÓN LABORAL"
    r["B2"].font = font(18, True, NAVY)
    r["F2"] = "Fecha"
    r["F2"].font = font(9, True, MUTED)
    r["G2"] = f"{YEAR}-03-31"
    r["G2"].border = thin
    r["G2"].fill = fill(SOFT)
    r["G2"].number_format = "YYYY-MM-DD"

    r.merge_cells("B3:G3")
    r["B3"] = (
        "Referencia Código Sustantivo del Trabajo (Colombia). "
        "Herramienta de apoyo: confirma bases, topes y tu caso con el contador/abogado. "
        "No reemplaza la liquidación firmada ni el pago de seguridad social."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 40

    # Empleador
    bar(r, 5, "B", "G", "EMPLEADOR", SKY)
    for row, lab, val in [
        (6, "Razón social", "=Parametros!C3"),
        (7, "NIT", "=Parametros!C4"),
    ]:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:G{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)

    # Trabajador
    bar(r, 9, "B", "G", "TRABAJADOR Y CONTRATO (celdas grises = editar)", NAVY)
    fields = [
        (10, "B", "Nombre", "C", "E", "Ana María López"),
        (10, "F", "C.C.", "G", "G", "52.000.000"),
        (11, "B", "Cargo", "C", "E", "Auxiliar administrativa"),
        (11, "F", "Tipo contrato", "G", "G", "Indefinido"),
        (12, "B", "Fecha ingreso", "C", "E", datetime(YEAR, 1, 15)),
        (12, "F", "Fecha retiro", "G", "G", datetime(YEAR, 3, 31)),
        (13, "B", "Motivo terminación", "C", "E", "Renuncia"),
        (13, "F", "¿Paga indemnización?", "G", "G", "No"),
    ]
    for row, lc, lab, vc, ve, val in fields:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        if vc != ve:
            r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)
        if isinstance(val, datetime):
            r[f"{vc}{row}"].number_format = "YYYY-MM-DD"

    dv_motivo = DataValidation(
        type="list",
        formula1='"Renuncia,Despido justa causa,Despido sin justa causa,Vencimiento / obra,Mutuo acuerdo"',
        allow_blank=False,
    )
    r.add_data_validation(dv_motivo)
    dv_motivo.add(r["C13"])
    dv_ind = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    r.add_data_validation(dv_ind)
    dv_ind.add(r["G13"])
    dv_tipo = DataValidation(type="list", formula1='"Indefinido,Término fijo,Obra o labor"', allow_blank=False)
    r.add_data_validation(dv_tipo)
    dv_tipo.add(r["G11"])

    # Salario / bases
    bar(r, 15, "B", "G", "SALARIO Y BASES", SKY)
    r["B16"] = "Salario mensual ordinario"
    r["B16"].font = font(8, True, MUTED)
    r.merge_cells("C16:D16")
    r["C16"] = 2_000_000
    money(r["C16"])
    r["C16"].border = thin
    r["C16"].fill = fill(SOFT)
    r["C16"].font = font(11, True, NAVY)

    r["E16"] = "¿Auxilio transporte?"
    r["E16"].font = font(8, True, MUTED)
    r.merge_cells("F16:G16")
    r["F16"] = '=IF(C16<=Parametros!C6*2,"Sí","No")'
    r["F16"].border = thin
    r["F16"].fill = fill(SKY_SOFT)

    r["B17"] = "Auxilio transporte (si aplica)"
    r["B17"].font = font(8, True, MUTED)
    r.merge_cells("C17:D17")
    r["C17"] = '=IF(F16="Sí",Parametros!C7,0)'
    money(r["C17"])
    r["C17"].border = thin

    r["E17"] = "Base prestaciones (sal + aux)"
    r["E17"].font = font(8, True, MUTED)
    r.merge_cells("F17:G17")
    r["F17"] = "=C16+C17"
    money(r["F17"])
    r["F17"].border = thin
    r["F17"].font = font(11, True, NAVY)
    r["F17"].fill = fill(GREEN_BG)

    r["B18"] = "Base vacaciones / indemniz. (sin auxilio)"
    r["B18"].font = font(8, True, MUTED)
    r.merge_cells("C18:D18")
    r["C18"] = "=C16"
    money(r["C18"])
    r["C18"].border = thin

    r.merge_cells("E18:G18")
    r["E18"] = "Auxilio entra en cesantías/prima (Ley 1/1963); no en vacaciones ni indemnización."
    r["E18"].font = font(7, False, MUTED, True)

    # Días
    bar(r, 20, "B", "G", "TIEMPO A LIQUIDAR (puedes sobrescribir los días)", SKY)
    r["B21"] = "Días año (cesantías / intereses)"
    r["B21"].font = font(8, True, MUTED)
    r.merge_cells("C21:D21")
    # From max(ingreso, Jan 1) to retiro — approx using YEARFRAC*360
    r["C21"] = '=MAX(1,ROUND((G12-MAX(C12,DATE(YEAR(G12),1,1))+1)*360/365,0))'
    r["C21"].border = thin
    r["C21"].fill = fill(SOFT)
    r["C21"].font = font(11, True, NAVY)

    r["E21"] = "Días semestre (prima)"
    r["E21"].font = font(8, True, MUTED)
    r.merge_cells("F21:G21")
    # Semester start: if month<=6 then Jan 1 else Jul 1
    r["F21"] = (
        '=MAX(1,ROUND((G12-MAX(C12,IF(MONTH(G12)<=6,DATE(YEAR(G12),1,1),DATE(YEAR(G12),7,1)))+1)*360/365,0))'
    )
    r["F21"].border = thin
    r["F21"].fill = fill(SOFT)
    r["F21"].font = font(11, True, NAVY)

    r["B22"] = "Días totales contrato (indemnización)"
    r["B22"].font = font(8, True, MUTED)
    r.merge_cells("C22:D22")
    r["C22"] = "=MAX(1,ROUND((G12-C12+1)*360/365,0))"
    r["C22"].border = thin
    r["C22"].fill = fill(SOFT)

    r["E22"] = "Salarios / días pendientes $"
    r["E22"].font = font(8, True, MUTED)
    r.merge_cells("F22:G22")
    r["F22"] = 0
    money(r["F22"])
    r["F22"].border = thin
    r["F22"].fill = fill(SOFT)

    # Conceptos
    bar(r, 24, "B", "G", "CONCEPTOS A PAGAR", NAVY)
    for col, h in [("B", "Concepto"), ("C", "Base / nota"), ("E", "Fórmula / factor"), ("G", "Valor")]:
        cell = r[f"{col}25"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
    r.merge_cells("C25:D25")
    r.merge_cells("E25:F25")

    concepts = [
        (26, "Salarios / conceptos pendientes", "Editable", "Manual", "=F22"),
        (27, "Cesantías año en curso", "Base prestaciones", "Base × días año / 360", "=F17*C21/360"),
        (28, "Intereses cesantías (12% anual)", "Sobre cesantías", "Cesantías × 12% × días / 360", "=G27*0.12*C21/360"),
        (29, "Prima de servicios proporcional", "Base prestaciones", "Base × días semestre / 360", "=F17*F21/360"),
        (30, "Vacaciones compensadas", "Salario sin auxilio", "Salario × días año / 720", "=C18*C21/720"),
        (31, "Indemnización art. 64 (si aplica)", "Solo si G13=Sí", "Ver cálculo abajo", '=IF(G13="Sí",F38,0)'),
        (32, "Otros (bonos, etc.)", "Editable", "Manual", 0),
    ]
    for row, concepto, base, factor, valor in concepts:
        r[f"B{row}"] = concepto
        r[f"B{row}"].font = font(9)
        r[f"B{row}"].border = thin
        r.merge_cells(f"C{row}:D{row}")
        r[f"C{row}"] = base
        r[f"C{row}"].font = font(8, False, MUTED)
        r[f"C{row}"].border = thin
        r.merge_cells(f"E{row}:F{row}")
        r[f"E{row}"] = factor
        r[f"E{row}"].font = font(8, False, MUTED)
        r[f"E{row}"].border = thin
        r[f"G{row}"] = valor
        money(r[f"G{row}"])
        r[f"G{row}"].border = thin
        r[f"G{row}"].font = font(10, True, NAVY)
        if row in (32,):
            r[f"G{row}"].fill = fill(SOFT)

    r["B33"] = "TOTAL A PAGAR AL TRABAJADOR"
    r["B33"].font = font(11, True, WHITE)
    r["B33"].fill = fill(NAVY)
    r.merge_cells("B33:F33")
    r["G33"] = "=SUM(G26:G32)"
    money(r["G33"])
    r["G33"].font = font(14, True, WHITE)
    r["G33"].fill = fill(NAVY)
    r["G33"].border = thin

    # Indemnización detail
    bar(r, 35, "B", "G", "CÁLCULO INDEMNIZACIÓN (contrato indefinido · art. 64 CST — simplificado)", ROSE)
    r.merge_cells("B36:G36")
    r["B36"] = (
        "Referencia: si salario < 10 SMMLV → 30 días el 1.er año + 20 días por cada año adicional (proporcional). "
        "Si salario ≥ 10 SMMLV → 20 + 15. Ajusta a mano si es término fijo (salarios del tiempo faltante)."
    )
    r["B36"].font = font(7, False, AMBER_TXT, True)
    r["B36"].fill = fill(AMBER)
    r["B36"].alignment = Alignment(wrap_text=True)
    r.row_dimensions[36].height = 32

    r["B37"] = "Años de servicio (aprox.)"
    r["B37"].font = font(8, True, MUTED)
    r["C37"] = "=C22/360"
    r["C37"].number_format = "0.00"
    r["C37"].border = thin
    r["C37"].fill = fill(SOFT)

    r["E37"] = "¿Salario < 10 SMMLV?"
    r["E37"].font = font(8, True, MUTED)
    r.merge_cells("F37:G37")
    r["F37"] = '=IF(C16<Parametros!C6*10,"Sí (<10 SMMLV)","No (≥10 SMMLV)")'
    r["F37"].border = thin
    r["F37"].fill = fill(SKY_SOFT)

    r["B38"] = "Días indemnización (cálculo)"
    r["B38"].font = font(8, True, MUTED)
    r.merge_cells("C38:D38")
    # if <10 SMMLV: 30*min(años,1) + 20*max(años-1,0); else 20*min(años,1)+15*max(años-1,0)
    r["C38"] = (
        '=IF(C16<Parametros!C6*10,'
        "30*MIN(C37,1)+20*MAX(C37-1,0),"
        "20*MIN(C37,1)+15*MAX(C37-1,0))"
    )
    r["C38"].number_format = "0.00"
    r["C38"].border = thin
    r["C38"].fill = fill(SOFT)

    r["E38"] = "Valor indemnización"
    r["E38"].font = font(8, True, MUTED)
    r.merge_cells("F38:G38")
    r["F38"] = "=C18/30*C38"
    money(r["F38"])
    r["F38"].border = thin
    r["F38"].font = font(11, True, ROSE)
    r["F38"].fill = fill(ROSE_BG)

    r.merge_cells("B40:G40")
    r["B40"] = (
        "Firmas: Empleador _____________  Trabajador _____________  "
        "Testigo _____________   Fecha: _____________   "
        "Adjuntar paz y salvo / comprobante de pago."
    )
    r["B40"].font = font(8, False, MUTED)
    r.row_dimensions[40].height = 28

    # ── Parametros ──
    p = wb.create_sheet("Parametros")
    p.sheet_view.showGridLines = False
    p.column_dimensions["A"].width = 3
    p.column_dimensions["B"].width = 36
    p.column_dimensions["C"].width = 28
    bar(p, 1, "B", "C", f"Parámetros Colombia {YEAR} (editar cada año)")
    rows = [
        (3, "Razón social empleador", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "SMMLV", SMMLV),
        (7, "Auxilio de transporte", AUXILIO),
        (8, "Tope auxilio (2 SMMLV)", f"=C6*2"),
        (9, "Tope indemn. tramo (10 SMMLV)", f"=C6*10"),
    ]
    for row, lab, val in rows:
        p[f"B{row}"] = lab
        p[f"B{row}"].font = font(9, True, MUTED)
        p[f"C{row}"] = val
        p[f"C{row}"].border = thin
        p[f"C{row}"].fill = fill(SOFT)
        if row in (6, 7, 8, 9):
            money(p[f"C{row}"])
    p["C6"].font = font(11, True, NAVY)
    p["C7"].font = font(11, True, NAVY)

    p.merge_cells("B11:C14")
    p["B11"] = (
        f"Cifras {YEAR}: SMMLV $1.750.905 (Dec. 1469/2025) · Auxilio $249.095 (Dec. 1470/2025). "
        "Cesantías/prima: base con auxilio si aplica (Ley 1/1963 art. 7). "
        "Vacaciones e indemnización: sin auxilio. "
        "Indemnización solo si marcas Sí (típicamente despido sin justa causa / art. 64)."
    )
    p["B11"].font = font(8, False, MUTED, True)
    p["B11"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 18, 62, 12]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo liquidar un contrato v2.0 (Colombia {YEAR})")

    blocks = [
        (
            3,
            "1. Qué incluye siempre",
            "Salarios pendientes, cesantías del año en curso, intereses (12% anual proporcional), "
            "prima proporcional del semestre y vacaciones no disfrutadas (Ley 995/2005). "
            "La indemnización solo si el motivo lo exige (p. ej. despido sin justa causa).",
        ),
        (
            7,
            "2. Pasos en esta plantilla",
            "1) Parametros: empresa, SMMLV y auxilio del año. "
            "2) Liquidacion: datos del trabajador, fechas, motivo. "
            "3) Revisa días (puedes editarlos). "
            "4) Si hay indemnización, pon Sí. "
            "5) Imprime / paga y archiva con paz y salvo.",
        ),
        (
            11,
            "3. Bases (no las mezcles)",
            "Cesantías, intereses y prima → salario + auxilio (si gana hasta 2 SMMLV). "
            "Vacaciones e indemnización → salario ordinario sin auxilio. "
            "Salario variable: usa el promedio que corresponda (CST) en la celda de salario.",
        ),
        (
            15,
            "4. Límites",
            "No modela todos los matices (término fijo con tiempo faltante, art. 250 pérdida de cesantías, "
            "sanciones moratorias, etc.). Es apoyo pyme: valida con tu contador o abogado laboral.",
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

    wb._sheets = [r, p, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
