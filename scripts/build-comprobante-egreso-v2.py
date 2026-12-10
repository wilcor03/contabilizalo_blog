# -*- coding: utf-8 -*-
"""Comprobante de egreso / pago PyME — ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx"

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

    # ── Egreso (imprimible) ──
    r = wb.active
    r.title = "Egreso"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_setup.fitToHeight = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.4, bottom=0.4)

    widths = {
        "A": 2.5,
        "B": 14,
        "C": 16,
        "D": 14,
        "E": 12,
        "F": 12,
        "G": 12,
        "H": 14,
        "I": 2.5,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "H", "ConTabilizalo.com  ·  Comprobante de egreso / pago  ·  v2.0")
    r.row_dimensions[1].height = 18

    r.merge_cells("B2:E2")
    r["B2"] = "COMPROBANTE DE EGRESO"
    r["B2"].font = font(18, True, NAVY)

    r["F2"] = "No."
    r["F2"].font = font(10, True, MUTED)
    r["F2"].alignment = Alignment(horizontal="right", vertical="center")
    r.merge_cells("G2:H2")
    r["G2"] = '=Empresa!C7&TEXT(Empresa!C8,"0000")'
    r["G2"].font = font(16, True, SKY)
    r["G2"].fill = fill(SKY_SOFT)
    r["G2"].alignment = Alignment(horizontal="center", vertical="center")
    r["G2"].border = thin
    r.row_dimensions[2].height = 28

    r.merge_cells("B3:H3")
    r["B3"] = (
        "Soporte interno de pagos / salidas de dinero. Anexo 6 DUR 2420/2015: "
        "fecha, autorización, consecutivo y cuantía. Conserva factura del proveedor, "
        "voucher o extracto. No sustituye documento soporte DIAN ni factura electrónica "
        "cuando la operación lo exige. Retenciones: aplica solo si eres agente retenedor."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 48

    bar(r, 5, "B", "H", "EMPRESA QUE PAGA", SKY)
    labels_emp = [
        (6, "B", "Razón social", "C", "E", "=Empresa!C3"),
        (6, "F", "NIT", "G", "H", "=Empresa!C4"),
        (7, "B", "Dirección / Ciudad", "C", "E", "=Empresa!C5"),
        (7, "F", "Teléfono", "G", "H", "=Empresa!C6"),
    ]
    for row, lc, lab, vc, ve, val in labels_emp:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)
        r[f"{vc}{row}"].font = font(10)

    bar(r, 9, "B", "H", "FECHA Y LUGAR", SKY)
    r["B10"] = "Ciudad"
    r["B10"].font = font(8, True, MUTED)
    r.merge_cells("C10:D10")
    r["C10"] = "Bogotá D.C."
    r["C10"].border = thin
    r["C10"].fill = fill(SOFT)

    r["E10"] = "Fecha"
    r["E10"].font = font(8, True, MUTED)
    r.merge_cells("F10:H10")
    r["F10"] = "AAAA-MM-DD"
    r["F10"].border = thin
    r["F10"].fill = fill(SOFT)

    bar(r, 12, "B", "H", "PAGADO A (BENEFICIARIO / PROVEEDOR)", NAVY)
    tercero = [
        (13, "B", "Nombre / Razón social", "C", "E", "Proveedor Ejemplo S.A.S."),
        (13, "F", "NIT / C.C.", "G", "H", "800.000.000-1"),
        (14, "B", "Dirección", "C", "E", "Dirección del beneficiario"),
        (14, "F", "Teléfono / Email", "G", "H", "Ciudad · contacto"),
    ]
    for row, lc, lab, vc, ve, val in tercero:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)

    bar(r, 16, "B", "H", "CONCEPTO DEL PAGO", SKY)
    r["B17"] = "Concepto"
    r["B17"].font = font(8, True, MUTED)
    r.merge_cells("C17:H17")
    r["C17"] = "Pago / abono factura de compra No. ________"
    r["C17"].border = thin
    r["C17"].fill = fill(SOFT)

    r["B18"] = "Soporte / Ref."
    r["B18"].font = font(8, True, MUTED)
    r.merge_cells("C18:E18")
    r["C18"] = "FC-____ / Orden de compra / Contrato"
    r["C18"].border = thin
    r["C18"].fill = fill(SOFT)

    r["F18"] = "Centro de costo"
    r["F18"].font = font(8, True, MUTED)
    r.merge_cells("G18:H18")
    r["G18"] = "Opcional"
    r["G18"].border = thin
    r["G18"].fill = fill(SOFT)

    # Montos: bruto, retenciones, neto
    bar(r, 20, "B", "H", "VALORES Y RETENCIONES (si aplica)", SKY)
    for col, h in [
        ("B", "Valor bruto"),
        ("C", "ReteFuente"),
        ("D", "ReteIVA"),
        ("E", "ReteICA / otra"),
        ("F", "NETO A PAGAR"),
    ]:
        cell = r[f"{col}21"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(GREEN if col == "F" else SKY)
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
        cell.border = thin
    r.row_dimensions[21].height = 28

    r["B22"] = 500000
    r["C22"] = 12500
    r["D22"] = 0
    r["E22"] = 0
    for col in "BCDE":
        money(r[f"{col}22"])
        r[f"{col}22"].border = thin
        r[f"{col}22"].fill = fill(SOFT)
    r["F22"] = "=B22-C22-D22-E22"
    money(r["F22"])
    r["F22"].font = font(12, True, NAVY)
    r["F22"].fill = fill(GREEN_BG)
    r["F22"].border = thin

    r.merge_cells("B23:H23")
    r["B23"] = (
        "ReteFuente / ReteIVA / ReteICA solo si eres agente de retención y el pago lo exige. "
        "Si no aplica, deja esas celdas en 0. El neto es lo que sale de caja/bancos."
    )
    r["B23"].font = font(8, False, MUTED, True)

    bar(r, 25, "B", "H", "MEDIO DE PAGO (discriminar el neto)", SKY)
    pay_h = [
        ("B", "Efectivo"),
        ("C", "Transferencia"),
        ("D", "Cheque"),
        ("E", "Tarjeta / otro"),
        ("F", "TOTAL MEDIOS"),
    ]
    for col, h in pay_h:
        cell = r[f"{col}26"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(ROSE if col == "F" else SKY)
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
        cell.border = thin
    r.row_dimensions[26].height = 28

    r["B27"] = 0
    r["C27"] = 487500
    r["D27"] = 0
    r["E27"] = 0
    for col in "BCDE":
        money(r[f"{col}27"])
        r[f"{col}27"].border = thin
        r[f"{col}27"].fill = fill(SOFT)
    r["F27"] = "=B27+C27+D27+E27"
    money(r["F27"])
    r["F27"].font = font(11, True, ROSE)
    r["F27"].fill = fill(ROSE_BG)
    r["F27"].border = thin

    r["B28"] = "Cuadra medios = neto?"
    r["B28"].font = font(8, True, MUTED)
    r.merge_cells("C28:D28")
    r["C28"] = '=IF(F27=F22,"OK — cuadra","REVISAR: medios ≠ neto")'
    r["C28"].border = thin
    r["C28"].fill = fill(SOFT)
    r["C28"].font = font(9, True, NAVY)

    r["E28"] = "Banco / Ref."
    r["E28"].font = font(8, True, MUTED)
    r.merge_cells("F28:H28")
    r["F28"] = "Banco ____ · Cuenta / Cheque / ID TEF"
    r["F28"].border = thin
    r["F28"].fill = fill(SOFT)

    r["B29"] = "Valor en letras (neto)"
    r["B29"].font = font(8, True, MUTED)
    r.merge_cells("C29:H29")
    r["C29"] = "(Ej.: Cuatrocientos ochenta y siete mil quinientos pesos m/cte.)"
    r["C29"].border = thin
    r["C29"].fill = fill(SOFT)
    r["C29"].font = font(10, False, MUTED, True)

    bar(r, 31, "B", "H", "REGISTRO CONTABLE (opcional — apoyo al comprobante)", NAVY)
    for col, h in [("B", "Código"), ("C", "Cuenta"), ("D", "Detalle"), ("E", "Débito"), ("F", "Crédito")]:
        cell = r[f"{col}32"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center")

    # Dr proveedores/gasto (bruto), Cr retenciones, Cr caja/bancos (neto)
    samples = [
        ("=LEFT(Empresa!C9,4)", "=Empresa!C9", "Pago / cancelación proveedor o gasto", "=B22", 0),
        ("=LEFT(Empresa!C12,4)", "=Empresa!C12", "ReteFuente por pagar", 0, "=C22"),
        ("=LEFT(Empresa!C13,4)", "=Empresa!C13", "ReteIVA / ReteICA (si aplica)", 0, "=D22+E22"),
        ("=LEFT(Empresa!C10,4)", "=Empresa!C10", "Salida efectivo", 0, "=B27"),
        ("=LEFT(Empresa!C11,4)", "=Empresa!C11", "Salida bancos / cheque / TEF", 0, "=C27+D27+E27"),
    ]
    for i, (code, cuenta, det, deb, cred) in enumerate(samples):
        row = 33 + i
        r[f"B{row}"] = code
        r[f"C{row}"] = cuenta
        r[f"D{row}"] = det
        r[f"E{row}"] = deb
        r[f"F{row}"] = cred
        for col in "BCDEF":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].font = font(9)
        money(r[f"E{row}"])
        money(r[f"F{row}"])
        r[f"E{row}"].fill = fill(SOFT) if deb == 0 else fill(WHITE)
        r[f"F{row}"].fill = fill(SOFT)

    for row in range(38, 40):
        for col in "BCDEF":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        money(r[f"E{row}"])
        money(r[f"F{row}"])

    r["D40"] = "TOTALES"
    r["D40"].font = font(9, True, WHITE)
    r["D40"].fill = fill(NAVY)
    r["E40"] = "=SUM(E33:E39)"
    r["F40"] = "=SUM(F33:F39)"
    money(r["E40"])
    money(r["F40"])
    r["E40"].font = font(10, True, WHITE)
    r["F40"].font = font(10, True, WHITE)
    r["E40"].fill = fill(NAVY)
    r["F40"].fill = fill(NAVY)
    for col in "DEF":
        r[f"{col}40"].border = thin

    r.merge_cells("B42:H42")
    r["B42"] = (
        "Elaboró: _____________    Autorizó: _____________    "
        "Pagó: _____________    Recibido (beneficiario): _____________  C.C./NIT: _________"
    )
    r["B42"].font = font(8, False, MUTED)
    r.row_dimensions[42].height = 32

    r.merge_cells("B43:H43")
    r["B43"] = "Observaciones: _______________________________________________________________"
    r["B43"].font = font(9, False, MUTED)

    r.merge_cells("B45:H45")
    r["B45"] = (
        "Copias sugeridas: (1) beneficiario  (2) contabilidad + factura/soporte  "
        "(3) archivo consecutivo. Anexa voucher o extracto si el pago no fue en efectivo."
    )
    r["B45"].font = font(8, False, MUTED, True)

    # ── Empresa ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 36
    emp.column_dimensions["C"].width = 36
    bar(emp, 1, "B", "C", "Datos de la empresa (editar una vez)")
    rows = [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Dirección", "Calle / Carrera · Ciudad"),
        (6, "Teléfono / Email", "300 000 0000 · correo@empresa.com"),
        (7, "Prefijo egresos", "CE-"),
        (8, "Próximo consecutivo", 1),
        (9, "Cuenta débito por defecto (proveedores/gasto)", "2205 Proveedores"),
        (10, "Cuenta crédito efectivo (caja)", "1105 Caja general"),
        (11, "Cuenta crédito bancos", "1110 Bancos"),
        (12, "Cuenta crédito ReteFuente", "2365 Retención en la fuente"),
        (13, "Cuenta crédito ReteIVA / ICA", "2367 Retención IVA / ICA"),
    ]
    for row, lab, val in rows:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)
    emp.merge_cells("B15:C16")
    emp["B15"] = (
        "Ajusta las cuentas a tu PUC. Si el pago es un gasto directo (no proveedor), "
        "cambia la cuenta débito (ej. 5135, 5110). Retenciones: solo si eres agente retenedor."
    )
    emp["B15"].font = font(8, False, MUTED, True)
    emp["B15"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Registro ──
    reg = wb.create_sheet("Registro")
    reg.sheet_view.showGridLines = False
    for i, w in enumerate([3, 5, 11, 12, 22, 13, 24, 11, 11, 11, 11, 12, 14], 1):
        reg.column_dimensions[get_column_letter(i)].width = w

    bar(reg, 1, "B", "M", "Registro de comprobantes de egreso del periodo  ·  control interno")
    reg.merge_cells("B2:M2")
    reg["B2"] = (
        "Auxiliar de pagos del mes. Cruza efectivo con arqueo y transferencias/cheques con el extracto. "
        "Numeración consecutiva recomendada (Anexo 6 DUR 2420/2015)."
    )
    reg["B2"].font = font(8, False, AMBER_TXT, True)
    reg["B2"].fill = fill(AMBER)
    reg["B2"].alignment = Alignment(wrap_text=True)
    reg.row_dimensions[2].height = 32

    headers = [
        "#",
        "Fecha",
        "Egreso No.",
        "Pagado a",
        "NIT/C.C.",
        "Concepto / Ref.",
        "Bruto",
        "Retenciones",
        "Neto",
        "Efectivo",
        "Bancos/TEF",
        "Cuenta débito",
    ]
    for i, h in enumerate(headers, 2):
        cell = reg.cell(4, i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    reg.row_dimensions[4].height = 30

    vals = [
        1,
        "2026-03-05",
        "CE-0001",
        "Proveedor Ejemplo S.A.S.",
        "800.000.000-1",
        "Pago FC-8821",
        500000,
        12500,
        None,
        0,
        487500,
    ]
    for i, v in enumerate(vals, 2):
        if v is None:
            continue
        cell = reg.cell(5, i, v)
        cell.border = thin
        cell.font = font(9)
    for col in (8, 9, 11, 12):
        money(reg.cell(5, col))
        reg.cell(5, col).fill = fill(SOFT)
    reg["J5"] = "=H5-I5"
    money(reg["J5"])
    reg["J5"].border = thin
    reg["J5"].font = font(10, True, NAVY)
    reg["K5"].border = thin
    money(reg["K5"])
    reg["K5"].fill = fill(SOFT)
    reg["L5"].border = thin
    money(reg["L5"])
    reg["L5"].fill = fill(SOFT)
    reg["M5"] = "2205 Proveedores"
    reg["M5"].border = thin
    reg["M5"].fill = fill(SOFT)

    for row in range(6, 36):
        reg.cell(row, 2, row - 4).border = thin
        for col in range(3, 14):
            cell = reg.cell(row, col)
            cell.border = thin
            cell.fill = fill(SOFT)
        for col in (8, 9, 11, 12):
            money(reg.cell(row, col))
        reg.cell(row, 10, f'=IF(COUNTA(C{row}:I{row})=0,"",H{row}-I{row})')
        money(reg.cell(row, 10))
        reg.cell(row, 10).font = font(10, True, NAVY)

    tot = 37
    reg.merge_cells(f"B{tot}:G{tot}")
    reg[f"B{tot}"] = "TOTALES DEL PERIODO"
    reg[f"B{tot}"].font = font(10, True, WHITE)
    reg[f"B{tot}"].fill = fill(NAVY)
    for col, letter in enumerate("HIJKL", 8):
        cell = reg.cell(tot, col, f"=SUM({letter}5:{letter}35)")
        money(cell)
        cell.font = font(10, True, WHITE)
        cell.fill = fill(NAVY)
        cell.border = thin

    reg[f"B{tot + 2}"] = "Efectivo pagado (arqueo) ="
    reg[f"B{tot + 2}"].font = font(9, True, MUTED)
    reg[f"K{tot + 2}"] = f"=K{tot}"
    money(reg[f"K{tot + 2}"])
    reg[f"K{tot + 2}"].fill = fill(ROSE_BG)
    reg[f"K{tot + 2}"].border = thin

    reg[f"B{tot + 3}"] = "Bancos / TEF / cheques ="
    reg[f"B{tot + 3}"].font = font(9, True, MUTED)
    reg[f"L{tot + 3}"] = f"=L{tot}"
    money(reg[f"L{tot + 3}"])
    reg[f"L{tot + 3}"].fill = fill(GREEN_BG)
    reg[f"L{tot + 3}"].border = thin

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 16, 62, 18]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", "Cómo usar el comprobante de egreso / pago v2.0")

    ins["B3"] = "1. Para qué sirve"
    ins["B3"].font = font(12, True, SKY)
    ins.merge_cells("B4:C5")
    ins["B4"] = (
        "Documentar salidas de dinero (pago a proveedor, gasto, anticipo, nómina externa, etc.). "
        "Es soporte interno típico de pymes y auxiliar del comprobante de contabilidad. "
        "Idealmente: elaboró → autorizó → pagó → recibido por el beneficiario."
    )
    ins["B4"].alignment = Alignment(wrap_text=True, vertical="top")

    ins["B7"] = "2. Requisitos prácticos del egreso"
    ins["B7"].font = font(12, True, SKY)
    reqs = [
        "Datos de la empresa que paga (razón social, NIT).",
        "Número consecutivo, ciudad y fecha.",
        "Beneficiario con identificación.",
        "Concepto claro y referencia al soporte (factura de compra, cuenta de cobro, contrato).",
        "Valor bruto, retenciones si aplican, neto a pagar en números y letras.",
        "Medio de pago; que la suma de medios cuadre con el neto.",
        "Firmas de autorización y acuse del beneficiario cuando sea posible.",
        "Anexar factura/soporte del proveedor y voucher o extracto si no es efectivo.",
    ]
    for i, t in enumerate(reqs):
        ins[f"B{8+i}"] = f"• {t}"
        ins[f"B{8+i}"].font = font(9)
        ins.merge_cells(f"B{8+i}:C{8+i}")

    ins["B17"] = "3. Marco documental (Colombia)"
    ins["B17"].font = font(12, True, SKY)
    ins.merge_cells("B18:C20")
    ins["B18"] = (
        "Anexo 6 del DUR 2420 de 2015: hechos económicos con soportes fechados y autorizados; "
        "comprobantes de contabilidad con consecutivo, fecha, origen, descripción, cuantía y cuentas. "
        "Las retenciones en la fuente / IVA / ICA solo aplican si eres agente retenedor según el "
        "Estatuto Tributario y resoluciones DIAN vigentes: valida tarifas con tu contador. "
        "Este Excel no es el «documento soporte» electrónico de la DIAN para adquisiciones a no obligados."
    )
    ins["B18"].alignment = Alignment(wrap_text=True, vertical="top")
    for rr in (18, 19, 20):
        ins.row_dimensions[rr].height = 28

    ins["B22"] = "4. Pasos recomendados"
    ins["B22"].font = font(12, True, SKY)
    steps = [
        "Completa la hoja Empresa (datos fijos, prefijo CE- y cuentas).",
        "Diligencia el Egreso: beneficiario, concepto, bruto y retenciones.",
        "Distribuye el neto en medios de pago; verifica que diga «OK — cuadra».",
        "Escribe el valor en letras y completa firmas.",
        "Opcional: revisa el asiento (débito proveedor/gasto, crédito retenciones y caja/bancos).",
        "Anota la fila en Registro y archiva con la factura/soporte del proveedor.",
    ]
    for i, t in enumerate(steps):
        ins[f"B{23+i}"] = f"{i+1}. {t}"
        ins.merge_cells(f"B{23+i}:C{23+i}")
        ins[f"B{23+i}"].font = font(9)

    ins["B30"] = "5. Qué no es este formato"
    ins["B30"].font = font(12, True, SKY)
    ins.merge_cells("B31:C32")
    ins["B31"] = (
        "No es factura de venta ni recibo de caja (ingresos). No es el documento soporte DIAN "
        "electrónico. No calcula automáticamente tarifas de retención: tú (o tu contador) "
        "indican los montos. Para fondo fijo usa el formato de caja menor."
    )
    ins["B31"].alignment = Alignment(wrap_text=True)

    ins["B34"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B34"].font = font(10, False, SKY)

    wb._sheets = [r, reg, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
