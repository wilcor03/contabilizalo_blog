# -*- coding: utf-8 -*-
"""Recibo de caja / comprobante de ingreso PyME — ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx"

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

    # ── Recibo (imprimible) ──
    r = wb.active
    r.title = "Recibo"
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

    bar(r, 1, "B", "H", "ConTabilizalo.com  ·  Recibo de caja / Comprobante de ingreso  ·  v2.0")
    r.row_dimensions[1].height = 18

    r.merge_cells("B2:E2")
    r["B2"] = "RECIBO DE CAJA"
    r["B2"].font = font(20, True, NAVY)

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
        "Soporte interno de ingresos (efectivo, cheque, transferencia u otro). "
        "Anexo 6 DUR 2420/2015: fecha, autorización, consecutivo y cuantía. "
        "No sustituye factura electrónica cuando la operación lo exige. "
        "Si el pago es solo TEF y el extracto/comprobante bancario ya identifica "
        "pagador, valor y concepto, puede bastar ese soporte (CTCP 2025-0160)."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 48

    # Empresa (enlazada a hoja Empresa)
    bar(r, 5, "B", "H", "EMPRESA QUE RECIBE", SKY)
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

    # Meta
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

    # Quien paga
    bar(r, 12, "B", "H", "RECIBIDO DE (TERCERO / CLIENTE)", NAVY)
    tercero = [
        (13, "B", "Nombre / Razón social", "C", "E", "Cliente Ejemplo S.A.S."),
        (13, "F", "NIT / C.C.", "G", "H", "800.000.000-1"),
        (14, "B", "Dirección", "C", "E", "Dirección del tercero"),
        (14, "F", "Teléfono / Email", "G", "H", "Ciudad · contacto"),
    ]
    for row, lc, lab, vc, ve, val in tercero:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)

    # Concepto
    bar(r, 16, "B", "H", "CONCEPTO DEL INGRESO", SKY)
    r["B17"] = "Concepto"
    r["B17"].font = font(8, True, MUTED)
    r.merge_cells("C17:H17")
    r["C17"] = "Cancelación / abono factura de venta No. ________"
    r["C17"].border = thin
    r["C17"].fill = fill(SOFT)

    r["B18"] = "Referencia"
    r["B18"].font = font(8, True, MUTED)
    r.merge_cells("C18:E18")
    r["C18"] = "FV-____ / Pedido / Contrato"
    r["C18"].border = thin
    r["C18"].fill = fill(SOFT)

    r["F18"] = "Centro de costo"
    r["F18"].font = font(8, True, MUTED)
    r.merge_cells("G18:H18")
    r["G18"] = "Opcional"
    r["G18"].border = thin
    r["G18"].fill = fill(SOFT)

    # Forma de pago
    bar(r, 20, "B", "H", "FORMA DE PAGO (discriminar montos)", SKY)
    pay_h = [("B", "Efectivo"), ("C", "Transferencia"), ("D", "Cheque"), ("E", "Tarjeta / otro"), ("F", "TOTAL RECIBIDO")]
    for col, h in pay_h:
        cell = r[f"{col}21"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(GREEN if col == "F" else SKY)
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
        cell.border = thin
    r.row_dimensions[21].height = 28

    r["B22"] = 0
    r["C22"] = 150000
    r["D22"] = 0
    r["E22"] = 0
    for col in "BCDE":
        money(r[f"{col}22"])
        r[f"{col}22"].border = thin
        r[f"{col}22"].fill = fill(SOFT)
    r["F22"] = "=B22+C22+D22+E22"
    money(r["F22"])
    r["F22"].font = font(12, True, NAVY)
    r["F22"].fill = fill(GREEN_BG)
    r["F22"].border = thin

    r["B23"] = "Banco / cuenta destino"
    r["B23"].font = font(8, True, MUTED)
    r.merge_cells("C23:E23")
    r["C23"] = "Banco ____  ·  Cuenta ____"
    r["C23"].border = thin
    r["C23"].fill = fill(SOFT)

    r["F23"] = "Cheque / Ref. TEF"
    r["F23"].font = font(8, True, MUTED)
    r.merge_cells("G23:H23")
    r["G23"] = "No. / ID transacción"
    r["G23"].border = thin
    r["G23"].fill = fill(SOFT)

    r["B24"] = "Valor en letras"
    r["B24"].font = font(8, True, MUTED)
    r.merge_cells("C24:H24")
    r["C24"] = "(Escribir el total en letras, ej.: Ciento cincuenta mil pesos m/cte.)"
    r["C24"].border = thin
    r["C24"].fill = fill(SOFT)
    r["C24"].font = font(10, False, MUTED, True)

    # Contabilidad
    bar(r, 26, "B", "H", "REGISTRO CONTABLE (opcional — apoyo al comprobante)", NAVY)
    for col, h in [("B", "Código"), ("C", "Cuenta"), ("D", "Detalle"), ("E", "Débito"), ("F", "Crédito")]:
        cell = r[f"{col}27"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center")

    # Sample accounting lines: Dr Caja/Bancos, Cr Clientes (enlazadas a Empresa)
    samples = [
        ("=LEFT(Empresa!C9,4)", "=Empresa!C9", "Ingreso en efectivo", "=B22", 0),
        ("=LEFT(Empresa!C10,4)", "=Empresa!C10", "Transferencia / consignación", "=C22+D22+E22", 0),
        ("=LEFT(Empresa!C11,4)", "=Empresa!C11", "Abono / cancelación cartera", 0, "=F22"),
    ]
    for i, (code, cuenta, det, deb, cred) in enumerate(samples):
        row = 28 + i
        r[f"B{row}"] = code
        r[f"C{row}"] = cuenta
        r.merge_cells(f"D{row}:D{row}")
        r[f"D{row}"] = det
        r[f"E{row}"] = deb
        r[f"F{row}"] = cred
        for col in "BCDEF":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].font = font(9)
        money(r[f"E{row}"])
        money(r[f"F{row}"])
        if i == 2:
            r[f"F{row}"].fill = fill(SOFT)

    for row in range(31, 34):
        for col in "BCDEF":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        money(r[f"E{row}"])
        money(r[f"F{row}"])

    r["D34"] = "TOTALES"
    r["D34"].font = font(9, True, WHITE)
    r["D34"].fill = fill(NAVY)
    r["E34"] = "=SUM(E28:E33)"
    r["F34"] = "=SUM(F28:F33)"
    money(r["E34"])
    money(r["F34"])
    r["E34"].font = font(10, True, WHITE)
    r["F34"].font = font(10, True, WHITE)
    r["E34"].fill = fill(NAVY)
    r["F34"].fill = fill(NAVY)
    for col in "DEF":
        r[f"{col}34"].border = thin

    r.merge_cells("B35:H35")
    r["B35"] = (
        "Elaboró: _____________    Revisó: _____________    "
        "Recibido conforme (quien entrega el dinero): _____________  C.C./NIT: _________"
    )
    r["B35"].font = font(8, False, MUTED)
    r.row_dimensions[35].height = 32

    r.merge_cells("B36:H36")
    r["B36"] = "Observaciones: _______________________________________________________________"
    r["B36"].font = font(9, False, MUTED)

    r.merge_cells("B38:H38")
    r["B38"] = (
        "Copias sugeridas: (1) tercero  (2) contabilidad / soporte del comprobante  "
        "(3) archivo consecutivo. Conservar con extracto o voucher si aplica."
    )
    r["B38"].font = font(8, False, MUTED, True)

    # ── Datos empresa (reutilizable) ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 28
    emp.column_dimensions["C"].width = 36
    bar(emp, 1, "B", "C", "Datos de la empresa (editar una vez)")
    rows = [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Dirección", "Calle / Carrera · Ciudad"),
        (6, "Teléfono / Email", "300 000 0000 · correo@empresa.com"),
        (7, "Prefijo recibos", "RC-"),
        (8, "Próximo consecutivo", 1),
        (9, "Cuenta débito por defecto (caja)", "1105 Caja general"),
        (10, "Cuenta débito bancos", "1110 Bancos"),
        (11, "Cuenta crédito por defecto", "1305 Clientes"),
    ]
    for row, lab, val in rows:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)
    emp["B13"] = "Copia estos datos al Recibo o enlázalos manualmente al imprimir el periodo."
    emp["B13"].font = font(8, False, MUTED, True)

    # ── Registro diario / periodo ──
    reg = wb.create_sheet("Registro")
    reg.sheet_view.showGridLines = False
    for i, w in enumerate([3, 5, 11, 12, 22, 13, 26, 11, 11, 10, 10, 12, 14], 1):
        reg.column_dimensions[get_column_letter(i)].width = w

    bar(reg, 1, "B", "M", "Registro de recibos de caja del periodo  ·  control interno")
    reg.merge_cells("B2:M2")
    reg["B2"] = (
        "Auxiliar de ingresos del mes. Cruza efectivo con arqueo y transferencias/cheques con el extracto. "
        "Numeración consecutiva recomendada (Anexo 6 DUR 2420/2015)."
    )
    reg["B2"].font = font(8, False, AMBER_TXT, True)
    reg["B2"].fill = fill(AMBER)
    reg["B2"].alignment = Alignment(wrap_text=True)
    reg.row_dimensions[2].height = 32

    headers = [
        "#",
        "Fecha",
        "Recibo No.",
        "Recibido de",
        "NIT/C.C.",
        "Concepto / Ref.",
        "Efectivo",
        "Transfer.",
        "Cheque",
        "Otro",
        "Total",
        "Cuenta crédito",
    ]
    for i, h in enumerate(headers, 2):
        cell = reg.cell(4, i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    reg.row_dimensions[4].height = 30

    vals = [1, "2026-03-05", "RC-0001", "Cliente Ejemplo S.A.S.", "800.000.000-1", "Abono FV-1042", 0, 150000, 0, 0]
    for i, v in enumerate(vals, 2):
        cell = reg.cell(5, i, v)
        cell.border = thin
        cell.font = font(9)
    for col in range(8, 12):
        money(reg.cell(5, col))
        reg.cell(5, col).fill = fill(SOFT)
    reg["L5"] = "=H5+I5+J5+K5"
    money(reg["L5"])
    reg["L5"].border = thin
    reg["L5"].font = font(10, True, NAVY)
    reg["M5"] = "1305 Clientes"
    reg["M5"].border = thin
    reg["M5"].fill = fill(SOFT)

    for row in range(6, 36):
        reg.cell(row, 2, row - 4).border = thin
        for col in range(3, 14):
            cell = reg.cell(row, col)
            cell.border = thin
            cell.fill = fill(SOFT)
        for col in range(8, 12):
            money(reg.cell(row, col))
        reg.cell(row, 12, f'=IF(COUNTA(C{row}:K{row})=0,"",H{row}+I{row}+J{row}+K{row})')
        money(reg.cell(row, 12))
        reg.cell(row, 12).font = font(10, True, NAVY)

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

    reg[f"B{tot + 2}"] = "Efectivo a consignar (sugerido) ="
    reg[f"B{tot + 2}"].font = font(9, True, MUTED)
    reg[f"H{tot + 2}"] = f"=H{tot}"
    money(reg[f"H{tot + 2}"])
    reg[f"H{tot + 2}"].fill = fill(GREEN_BG)
    reg[f"H{tot + 2}"].border = thin

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 16, 62, 18]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", "Cómo usar el recibo de caja / comprobante de ingreso v2.0")

    ins["B3"] = "1. Para qué sirve"
    ins["B3"].font = font(12, True, SKY)
    ins.merge_cells("B4:C5")
    ins["B4"] = (
        "Documentar ingresos de dinero a la empresa (efectivo, cheque, transferencia, tarjeta). "
        "Es un soporte interno típico de pymes y un auxiliar para el comprobante de contabilidad. "
        "Original al tercero (si aplica), copia a contabilidad y copia a archivo consecutivo."
    )
    ins["B4"].alignment = Alignment(wrap_text=True, vertical="top")

    ins["B7"] = "2. Requisitos prácticos del recibo"
    ins["B7"].font = font(12, True, SKY)
    reqs = [
        "Datos de la empresa (razón social, NIT, contacto).",
        "Número consecutivo, ciudad y fecha.",
        "Quién entrega el dinero (nombre/razón social e identificación).",
        "Concepto claro (ej. cancela o abona factura X).",
        "Valor en números y en letras; forma de pago discriminada.",
        "Firma de quien recibe; idealmente acuse de quien paga.",
        "Si hay TEF/cheque/tarjeta: anotar referencia y anexar voucher o extracto.",
    ]
    for i, t in enumerate(reqs):
        ins[f"B{8+i}"] = f"• {t}"
        ins[f"B{8+i}"].font = font(9)
        ins.merge_cells(f"B{8+i}:C{8+i}")

    ins["B16"] = "3. Marco documental (Colombia)"
    ins["B16"].font = font(12, True, SKY)
    ins.merge_cells("B17:C19")
    ins["B17"] = (
        "Anexo 6 del DUR 2420 de 2015 (sistema documental contable): los hechos económicos "
        "se documentan con soportes fechados y autorizados; los comprobantes de contabilidad "
        "llevan consecutivo, fecha, origen, descripción, cuantía y cuentas afectadas (arts. 6 y 7). "
        "CTCP 2025-0160: si una transferencia electrónica ya identifica pagador, beneficiario, "
        "fecha, valor y concepto/factura, puede bastar como soporte sin exigir un recibo adicional."
    )
    ins["B17"].alignment = Alignment(wrap_text=True, vertical="top")
    ins.row_dimensions[17].height = 28
    ins.row_dimensions[18].height = 28
    ins.row_dimensions[19].height = 28

    ins["B21"] = "4. Pasos recomendados"
    ins["B21"].font = font(12, True, SKY)
    steps = [
        "Completa la hoja Empresa (datos fijos y cuentas por defecto).",
        "Diligencia el Recibo: consecutivo, tercero, concepto, montos por forma de pago.",
        "Escribe el valor en letras y completa firmas.",
        "Opcional: asiento débito caja/bancos y crédito clientes u otra cuenta.",
        "Anota la fila en Registro para el control del periodo.",
        "Archiva con el soporte bancario cuando el ingreso no sea en efectivo.",
    ]
    for i, t in enumerate(steps):
        ins[f"B{22+i}"] = f"{i+1}. {t}"
        ins.merge_cells(f"B{22+i}:C{22+i}")
        ins[f"B{22+i}"].font = font(9)

    ins["B29"] = "5. Qué no es este formato"
    ins["B29"].font = font(12, True, SKY)
    ins.merge_cells("B30:C31")
    ins["B30"] = (
        "No es factura de venta ni factura electrónica. No reemplaza el documento fiscal "
        "cuando la ley exige facturar. Tampoco es el recibo de caja menor (fondo fijo), "
        "que tiene otro formato en Contabilizalo."
    )
    ins["B30"].alignment = Alignment(wrap_text=True)

    ins["B33"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B33"].font = font(10, False, SKY)

    # Link recibo empresa fields optionally via formulas for NIT display - keep manual for print clarity

    wb._sheets = [r, reg, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
