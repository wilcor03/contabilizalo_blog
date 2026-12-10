# -*- coding: utf-8 -*-
"""Cotización / oferta comercial PyME — ConTabilizalo_COTIZACION_V2.xlsx"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_COTIZACION_V2.xlsx"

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


def pct(cell) -> None:
    cell.number_format = '0%'


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def build() -> None:
    wb = Workbook()

    # ── Cotización imprimible ──
    r = wb.active
    r.title = "Cotizacion"
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_setup.fitToHeight = 0
    r.page_margins = PageMargins(left=0.4, right=0.4, top=0.35, bottom=0.35)

    widths = {
        "A": 2.2,
        "B": 5,
        "C": 28,
        "D": 9,
        "E": 8,
        "F": 12,
        "G": 8,
        "H": 12,
        "I": 11,
        "J": 2.2,
    }
    for col, w in widths.items():
        r.column_dimensions[col].width = w

    bar(r, 1, "B", "I", "ConTabilizalo.com  ·  Cotización / oferta comercial  ·  v2.0 · 2026")
    r.row_dimensions[1].height = 18

    r.merge_cells("B2:F2")
    r["B2"] = "COTIZACIÓN"
    r["B2"].font = font(20, True, NAVY)

    r["G2"] = "No."
    r["G2"].font = font(10, True, MUTED)
    r["G2"].alignment = Alignment(horizontal="right", vertical="center")
    r.merge_cells("H2:I2")
    r["H2"] = '=Empresa!C8&TEXT(Empresa!C9,"0000")'
    r["H2"].font = font(16, True, SKY)
    r["H2"].fill = fill(SKY_SOFT)
    r["H2"].alignment = Alignment(horizontal="center", vertical="center")
    r["H2"].border = thin
    r.row_dimensions[2].height = 28

    r.merge_cells("B3:I3")
    r["B3"] = (
        "Oferta comercial (no es factura electrónica ni documento fiscal DIAN). "
        "Al aceptar, emite la factura electrónica u otro soporte que corresponda. "
        "Precios en pesos colombianos (COP). Si cotizas a consumidor final, "
        "evita tachones (Ley 1480/2011 art. 26): emite una cotización nueva."
    )
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 42

    # Emisor
    bar(r, 5, "B", "I", "QUIEN COTIZA (EMPRESA O PERSONA NATURAL)", SKY)
    emp_rows = [
        (6, "B", "Nombre / Razón social", "C", "E", "=Empresa!C3"),
        (6, "F", "NIT / C.C.", "G", "I", "=Empresa!C4"),
        (7, "B", "Dirección / Ciudad", "C", "E", "=Empresa!C5"),
        (7, "F", "Tel / Email", "G", "I", "=Empresa!C6"),
        (8, "B", "Tipo emisor", "C", "E", '=Empresa!C7'),
        (8, "F", "Responsable IVA", "G", "I", '=Empresa!C10'),
    ]
    for row, lc, lab, vc, ve, val in emp_rows:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)
        r[f"{vc}{row}"].font = font(10)

    # Meta
    bar(r, 10, "B", "I", "FECHA Y VIGENCIA DE LA OFERTA", SKY)
    r["B11"] = "Ciudad"
    r["B11"].font = font(8, True, MUTED)
    r.merge_cells("C11:D11")
    r["C11"] = "Bogotá D.C."
    r["C11"].border = thin
    r["C11"].fill = fill(SOFT)

    r["E11"] = "Fecha emisión"
    r["E11"].font = font(8, True, MUTED)
    r.merge_cells("F11:G11")
    r["F11"] = "2026-03-05"
    r["F11"].border = thin
    r["F11"].fill = fill(SOFT)

    r["H11"] = "Vigente hasta"
    r["H11"].font = font(8, True, MUTED)
    r["I11"] = "2026-03-20"
    r["I11"].border = thin
    r["I11"].fill = fill(GREEN_BG)
    r["I11"].font = font(10, True, GREEN)

    r.merge_cells("B12:I12")
    r["B12"] = (
        "Usa fecha exacta de vigencia (15–30 días es lo habitual en el mercado; "
        "menos si tus costos dependen del dólar o insumos volátiles)."
    )
    r["B12"].font = font(8, False, MUTED, True)

    # Cliente
    bar(r, 14, "B", "I", "CLIENTE (EMPRESA O PERSONA NATURAL)", NAVY)
    cli = [
        (15, "B", "Nombre / Razón social", "C", "E", "Cliente Ejemplo S.A.S."),
        (15, "F", "NIT / C.C.", "G", "I", "900.111.222-3"),
        (16, "B", "Contacto / Cargo", "C", "E", "Ana Pérez · Compras"),
        (16, "F", "Tel / Email", "G", "I", "300 111 2233 · compras@cliente.com"),
        (17, "B", "Dirección / Ciudad", "C", "E", "Calle · Ciudad"),
        (17, "F", "Tipo cliente", "G", "I", "Empresa"),
    ]
    for row, lc, lab, vc, ve, val in cli:
        r[f"{lc}{row}"] = lab
        r[f"{lc}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{vc}{row}:{ve}{row}")
        r[f"{vc}{row}"] = val
        r[f"{vc}{row}"].border = thin
        r[f"{vc}{row}"].fill = fill(SOFT)

    dv_cli = DataValidation(type="list", formula1='"Empresa,Persona natural"', allow_blank=True)
    r.add_data_validation(dv_cli)
    dv_cli.add(r["G17"])

    # Detalle
    bar(r, 19, "B", "I", "DETALLE DE PRODUCTOS / SERVICIOS", SKY)
    headers = [
        ("B", "#"),
        ("C", "Descripción / alcance"),
        ("D", "Unidad"),
        ("E", "Cant."),
        ("F", "Vr unitario"),
        ("G", "% IVA"),
        ("H", "Subtotal"),
        ("I", "IVA línea"),
    ]
    for col, h in headers:
        cell = r[f"{col}20"]
        cell.value = h
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    r.row_dimensions[20].height = 28

    # Sample lines: product 19%, service 19%, excluded/exento 0%
    samples = [
        (1, "Licencia software gestión inventario (12 meses)", "Und", 2, 450000, 0.19),
        (2, "Implementación y capacitación (8 horas)", "Hora", 8, 85000, 0.19),
        (3, "Soporte remoto mes 1 (paquete)", "Mes", 1, 120000, 0.19),
        (4, "Ítem exento / excluido o sin IVA (si aplica)", "Und", 1, 50000, 0.0),
    ]
    first_data, last_data = 21, 34
    for i, (num, desc, uni, qty, price, iva) in enumerate(samples):
        row = first_data + i
        r[f"B{row}"] = num
        r[f"C{row}"] = desc
        r[f"D{row}"] = uni
        r[f"E{row}"] = qty
        r[f"F{row}"] = price
        r[f"G{row}"] = iva
        r[f"H{row}"] = f"=IF(OR(C{row}=\"\",E{row}=\"\"),\"\",E{row}*F{row})"
        r[f"I{row}"] = f'=IF(H{row}="","",H{row}*G{row})'
        for col in "BCDEFGHI":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].font = font(9)
        money(r[f"F{row}"])
        pct(r[f"G{row}"])
        money(r[f"H{row}"])
        money(r[f"I{row}"])
        r[f"E{row}"].fill = fill(SOFT)
        r[f"F{row}"].fill = fill(SOFT)
        r[f"G{row}"].fill = fill(SOFT)

    for row in range(first_data + len(samples), last_data + 1):
        r[f"B{row}"] = row - first_data + 1
        r[f"H{row}"] = f'=IF(OR(C{row}="",E{row}=""),"",E{row}*F{row})'
        r[f"I{row}"] = f'=IF(H{row}="","",H{row}*G{row})'
        for col in "BCDEFGHI":
            r[f"{col}{row}"].border = thin
            r[f"{col}{row}"].fill = fill(SOFT)
        money(r[f"F{row}"])
        pct(r[f"G{row}"])
        money(r[f"H{row}"])
        money(r[f"I{row}"])
        # default IVA from Empresa when empty leave blank; user fills
        r[f"G{row}"] = f'=IF(C{row}="","",IF(Empresa!C10="No","",Empresa!C11))'

    dv_iva = DataValidation(type="list", formula1='"0,0.05,0.19"', allow_blank=True)
    r.add_data_validation(dv_iva)
    dv_iva.add(f"G{first_data}:G{last_data}")

    # Totals block
    tot = 36
    r[f"F{tot}"] = "Subtotal"
    r[f"F{tot}"].font = font(9, True, MUTED)
    r[f"H{tot}"] = f"=SUM(H{first_data}:H{last_data})"
    money(r[f"H{tot}"])
    r[f"H{tot}"].border = thin

    r[f"F{tot+1}"] = "Descuento ($)"
    r[f"F{tot+1}"].font = font(9, True, MUTED)
    r[f"H{tot+1}"] = 0
    money(r[f"H{tot+1}"])
    r[f"H{tot+1}"].border = thin
    r[f"H{tot+1}"].fill = fill(SOFT)

    r[f"F{tot+2}"] = "Base gravable"
    r[f"F{tot+2}"].font = font(9, True, MUTED)
    r[f"H{tot+2}"] = f"=MAX(0,H{tot}-H{tot+1})"
    money(r[f"H{tot+2}"])
    r[f"H{tot+2}"].border = thin

    r[f"F{tot+3}"] = "IVA"
    r[f"F{tot+3}"].font = font(9, True, MUTED)
    # Prorratear IVA si hay descuento: IVA * (base/subtotal) when subtotal>0
    r[f"H{tot+3}"] = (
        f'=IF(H{tot}=0,0,SUM(I{first_data}:I{last_data})*IF(H{tot}=0,0,H{tot+2}/H{tot}))'
    )
    money(r[f"H{tot+3}"])
    r[f"H{tot+3}"].border = thin
    r[f"H{tot+3}"].fill = fill(SKY_SOFT)

    r[f"F{tot+4}"] = "TOTAL COP"
    r[f"F{tot+4}"].font = font(11, True, WHITE)
    r[f"F{tot+4}"].fill = fill(NAVY)
    r[f"H{tot+4}"] = f"=H{tot+2}+H{tot+3}"
    money(r[f"H{tot+4}"])
    r[f"H{tot+4}"].font = font(12, True, WHITE)
    r[f"H{tot+4}"].fill = fill(NAVY)
    r[f"H{tot+4}"].border = thin
    r[f"I{tot+4}"] = ""
    r[f"I{tot+4}"].fill = fill(NAVY)

    r.merge_cells(f"B{tot}:E{tot+1}")
    r[f"B{tot}"] = (
        "Si NO eres responsable de IVA (revisa tu RUT), deja % IVA en 0% "
        "y en Empresa marca Responsable IVA = No. No inventes IVA «para verse profesional»."
    )
    r[f"B{tot}"].font = font(8, False, AMBER_TXT, True)
    r[f"B{tot}"].fill = fill(AMBER)
    r[f"B{tot}"].alignment = Alignment(wrap_text=True, vertical="top")

    # Condiciones
    cond = tot + 6
    bar(r, cond, "B", "I", "CONDICIONES COMERCIALES", NAVY)
    conds = [
        (cond + 1, "Forma de pago", "50% anticipo · 50% contra entrega / a 15 días factura"),
        (cond + 2, "Plazo de entrega", "5–10 días hábiles tras anticipo / orden de compra"),
        (cond + 3, "Garantía", "30 días sobre implementación; software según licencia"),
        (cond + 4, "No incluye", "Licencias de terceros, desplazamientos fuera de ciudad, IVA si no aplica"),
        (cond + 5, "Moneda / TRM", "Precios en COP. Si hay componente en USD, se ajusta a TRM del día de factura."),
        (cond + 6, "Aceptación", "Orden de compra, correo de aceptación o pago del anticipo."),
    ]
    for row, lab, val in conds:
        r[f"B{row}"] = lab
        r[f"B{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"C{row}:I{row}")
        r[f"C{row}"] = val
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)
        r[f"C{row}"].font = font(9)

    firm = cond + 8
    r.merge_cells(f"B{firm}:D{firm}")
    r[f"B{firm}"] = "Elaboró / Cotizó: _______________________"
    r[f"B{firm}"].font = font(9, False, MUTED)
    r.merge_cells(f"E{firm}:G{firm}")
    r[f"E{firm}"] = "Aceptación cliente: _______________________"
    r[f"E{firm}"].font = font(9, False, MUTED)
    r.merge_cells(f"H{firm}:I{firm}")
    r[f"H{firm}"] = "Fecha: __________"
    r[f"H{firm}"].font = font(9, False, MUTED)

    r.merge_cells(f"B{firm+2}:I{firm+2}")
    r[f"B{firm+2}"] = (
        "Al aceptar esta oferta se generará la factura electrónica de venta (si estás obligado) "
        "u el documento que corresponda. Esta cotización no genera CUFE ni es soporte fiscal."
    )
    r[f"B{firm+2}"].font = font(8, False, MUTED, True)

    # ── Empresa ──
    emp = wb.create_sheet("Empresa")
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 34
    emp.column_dimensions["C"].width = 40
    bar(emp, 1, "B", "C", "Datos del emisor (editar una vez)")

    rows = [
        (3, "Nombre / Razón social", "Tu Empresa S.A.S. / Tu Nombre"),
        (4, "NIT / C.C.", "900.000.000-0"),
        (5, "Dirección / Ciudad", "Calle / Carrera · Ciudad"),
        (6, "Teléfono / Email", "300 000 0000 · ventas@empresa.com"),
        (7, "Tipo emisor", "Empresa"),
        (8, "Prefijo cotizaciones", "COT-"),
        (9, "Próximo consecutivo", 1),
        (10, "Responsable IVA", "Sí"),
        (11, "% IVA por defecto", 0.19),
        (12, "UVT 2026 (referencia)", 52374),
    ]
    for row, lab, val in rows:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)

    pct(emp["C11"])
    money(emp["C12"])

    dv_tipo = DataValidation(type="list", formula1='"Empresa,Persona natural"', allow_blank=False)
    emp.add_data_validation(dv_tipo)
    dv_tipo.add(emp["C7"])
    dv_iva_r = DataValidation(type="list", formula1='"Sí,No"', allow_blank=False)
    emp.add_data_validation(dv_iva_r)
    dv_iva_r.add(emp["C10"])

    emp.merge_cells("B14:C16")
    emp["B14"] = (
        "UVT 2026 = $52.374 (Res. DIAN 000238/2025). Umbrales de no responsable de IVA "
        "(p. ej. referentes en UVT del art. 437 ET) cámbianlos con tu contador: esta celda "
        "es solo referencia. Si Responsable IVA = No, las líneas nuevas tomarán IVA vacío/0."
    )
    emp["B14"].font = font(8, False, MUTED, True)
    emp["B14"].alignment = Alignment(wrap_text=True, vertical="top")

    # ── Registro de cotizaciones ──
    reg = wb.create_sheet("Registro")
    reg.sheet_view.showGridLines = False
    for i, w in enumerate([3, 5, 11, 12, 24, 14, 14, 12, 12, 12, 14, 12], 1):
        reg.column_dimensions[get_column_letter(i)].width = w

    bar(reg, 1, "B", "L", "Registro de cotizaciones del periodo")
    reg.merge_cells("B2:L2")
    reg["B2"] = (
        "Control comercial: cruza aceptadas → factura. Estados sugeridos: Enviada / Aceptada / "
        "Rechazada / Vencida. No es contabilidad."
    )
    reg["B2"].font = font(8, False, AMBER_TXT, True)
    reg["B2"].fill = fill(AMBER)
    reg["B2"].alignment = Alignment(wrap_text=True)
    reg.row_dimensions[2].height = 28

    headers_r = [
        "#",
        "Fecha",
        "Cotiz. No.",
        "Cliente",
        "NIT/C.C.",
        "Vigente hasta",
        "Subtotal",
        "IVA",
        "Total",
        "Estado",
        "Factura / OC",
    ]
    for i, h in enumerate(headers_r, 2):
        cell = reg.cell(4, i, h)
        cell.font = font(8, True, WHITE)
        cell.fill = fill(SKY)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True)
    reg.row_dimensions[4].height = 30

    sample = [1, "2026-03-05", "COT-0001", "Cliente Ejemplo S.A.S.", "900.111.222-3", "2026-03-20", 1760000, 334400, 2094400, "Enviada", ""]
    for i, v in enumerate(sample, 2):
        cell = reg.cell(5, i, v)
        cell.border = thin
        cell.font = font(9)
    for col in (8, 9, 10):
        money(reg.cell(5, col))
        reg.cell(5, col).fill = fill(SOFT)

    for row in range(6, 36):
        reg.cell(row, 2, row - 4).border = thin
        for col in range(3, 13):
            cell = reg.cell(row, col)
            cell.border = thin
            cell.fill = fill(SOFT)
        for col in (8, 9, 10):
            money(reg.cell(row, col))

    dv_est = DataValidation(
        type="list",
        formula1='"Enviada,Aceptada,Rechazada,Vencida,Borrador"',
        allow_blank=True,
    )
    reg.add_data_validation(dv_est)
    dv_est.add("K5:K35")

    tot_r = 37
    reg.merge_cells(f"B{tot_r}:G{tot_r}")
    reg[f"B{tot_r}"] = "TOTALES (todas las filas con valor)"
    reg[f"B{tot_r}"].font = font(10, True, WHITE)
    reg[f"B{tot_r}"].fill = fill(NAVY)
    for col, letter in enumerate("HIJ", 8):
        cell = reg.cell(tot_r, col, f"=SUM({letter}5:{letter}35)")
        money(cell)
        cell.font = font(10, True, WHITE)
        cell.fill = fill(NAVY)
        cell.border = thin

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 18, 60, 14]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", "Cómo usar la cotización / oferta comercial v2.0 (Colombia 2026)")

    blocks = [
        (
            3,
            "1. Para qué sirve",
            "Propuesta de precio y condiciones antes de vender (productos o servicios), "
            "para empresa o persona natural. Es oferta comercial: puede generar efectos "
            "contractuales si se acepta (Código de Comercio arts. 845 y ss.), pero "
            "no tiene valor fiscal ante la DIAN.",
        ),
        (
            7,
            "2. Cotización ≠ factura",
            "La cotización no reemplaza la factura electrónica de venta ni genera CUFE. "
            "Cuando el cliente acepte (OC, correo o anticipo), emite el documento fiscal "
            "que te corresponda. Por eso conviene pedir NIT/C.C. del cliente desde la cotización.",
        ),
        (
            11,
            "3. IVA en la práctica 2026",
            "Tarifa general 19% (art. 468 ET). Algunos bienes/servicios 5% o excluidos/exentos (0%). "
            "Si no eres responsable de IVA (RUT / condiciones del art. 437 ET y normas vigentes), "
            "no cobres IVA en la cotización. UVT 2026 = $52.374 (Res. DIAN 000238 de 2025).",
        ),
        (
            15,
            "4. Vigencia y consumidor",
            "Pon fecha exacta «Vigente hasta». Habitual: 15–30 días. Ante consumidor final, "
            "precios en COP e impuestos/costos claros; si corriges, emite cotización nueva "
            "(Ley 1480/2011 Estatuto del Consumidor, art. 26).",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")
        ins[f"B{start+1}"].font = font(9)

    ins["B19"] = "5. Pasos recomendados"
    ins["B19"].font = font(12, True, SKY)
    steps = [
        "Completa Empresa (emisor, prefijo COT-, responsable IVA y % por defecto).",
        "En Cotizacion: cliente, fecha, vigente hasta, ítems (cant. × precio; % IVA 0 / 5 / 19).",
        "Ajusta descuento si aplica; revisa subtotal, IVA y total COP.",
        "Llena condiciones de pago, entrega, garantía y exclusiones.",
        "Envía PDF o Excel; anota en Registro; al aceptar, factura y cruza el No. de factura/OC.",
    ]
    for i, t in enumerate(steps):
        ins[f"B{20+i}"] = f"{i+1}. {t}"
        ins.merge_cells(f"B{20+i}:C{20+i}")
        ins[f"B{20+i}"].font = font(9)

    ins["B26"] = "6. Qué no es este formato"
    ins["B26"].font = font(12, True, SKY)
    ins.merge_cells("B27:C28")
    ins["B27"] = (
        "No es factura de venta, factura proforma fiscal ni documento soporte DIAN. "
        "No calcula retención en la fuente del cliente. Para facturar usa tu sistema "
        "electrónico o la plantilla de factura de Contabilizalo solo como borrador."
    )
    ins["B27"].alignment = Alignment(wrap_text=True)

    ins["B30"] = "Más formatos: https://contabilizalo.com/descargas"
    ins["B30"].font = font(10, False, SKY)

    wb._sheets = [r, reg, emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
