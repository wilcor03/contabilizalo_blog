"""Genera public/downloads/ConTabilizalo_FACTURA_VENTA_V2.xlsx"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_FACTURA_VENTA_V2.xlsx"

NAVY = "0F2744"
SKY = "0369A1"
SKY_SOFT = "E0F2FE"
SLATE = "334155"
MUTED = "64748B"
LINE = "CBD5E1"
WHITE = "FFFFFF"
AMBER = "FEF3C7"
AMBER_TXT = "92400E"
GREEN_SOFT = "ECFDF5"
TOTAL_BG = "0F2744"
SOFT = "F8FAFC"

thin = Border(
    left=Side(style="thin", color=LINE),
    right=Side(style="thin", color=LINE),
    top=Side(style="thin", color=LINE),
    bottom=Side(style="thin", color=LINE),
)


def fill(hex_color: str) -> PatternFill:
    return PatternFill("solid", fgColor=hex_color)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def align(h="left", v="center", wrap=False) -> Alignment:
    return Alignment(horizontal=h, vertical=v, wrap_text=wrap)


def build() -> None:
    wb = Workbook()
    ws = wb.active
    ws.title = "Factura de venta"

    widths = {
        "A": 3.5,
        "B": 12,
        "C": 14,
        "D": 32,
        "E": 11,
        "F": 12,
        "G": 12,
        "H": 12,
        "I": 11,
        "J": 13,
        "K": 3.5,
    }
    for col, w in widths.items():
        ws.column_dimensions[col].width = w

    ws.page_setup.orientation = "portrait"
    ws.page_setup.fitToPage = True
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 1
    ws.page_margins = PageMargins(left=0.4, right=0.4, top=0.4, bottom=0.4)
    ws.sheet_view.showGridLines = False

    ws.merge_cells("B1:J1")
    ws["B1"].value = "ConTabilizalo.com  ·  Formato factura de venta v2.0  ·  Colombia"
    ws["B1"].font = font(size=9, bold=True, color=WHITE)
    ws["B1"].fill = fill(NAVY)
    ws["B1"].alignment = align("left")
    ws.row_dimensions[1].height = 18

    ws.merge_cells("B2:F2")
    ws["B2"].value = "FACTURA DE VENTA"
    ws["B2"].font = font(size=20, bold=True, color=NAVY)

    ws.merge_cells("G2:H2")
    ws["G2"].value = "No."
    ws["G2"].font = font(size=11, bold=True, color=MUTED)
    ws["G2"].alignment = align("right")

    ws.merge_cells("I2:J2")
    ws["I2"].value = "FV-0001"
    ws["I2"].font = font(size=16, bold=True, color=SKY)
    ws["I2"].alignment = align("center")
    ws["I2"].fill = fill(SKY_SOFT)
    ws["I2"].border = thin
    ws.row_dimensions[2].height = 28

    ws.merge_cells("B3:J3")
    ws["B3"].value = (
        "Plantilla de referencia / pedagógica. Quienes estén obligados a facturar deben hacerlo "
        "electrónicamente ante la DIAN (Art. 616-1 ET y Resolución DIAN 227 de 2025). "
        "Este Excel NO genera CUFE ni reemplaza un software de facturación electrónica."
    )
    ws["B3"].font = font(size=8, italic=True, color=AMBER_TXT)
    ws["B3"].fill = fill(AMBER)
    ws["B3"].alignment = align("left", wrap=True)
    ws.row_dimensions[3].height = 34

    ws.merge_cells("B4:F4")
    ws["B4"].value = "DATOS DEL VENDEDOR / EMISOR"
    ws["B4"].font = font(size=10, bold=True, color=WHITE)
    ws["B4"].fill = fill(SKY)

    ws.merge_cells("G4:J4")
    ws["G4"].value = "AUTORIZACIÓN DE NUMERACIÓN DIAN"
    ws["G4"].font = font(size=10, bold=True, color=WHITE)
    ws["G4"].fill = fill(SKY)

    emisor = [
        (5, "Razón social / Nombre", "Tu Empresa S.A.S."),
        (6, "NIT", "900.000.000-0"),
        (7, "Dirección", "Calle / Carrera · Ciudad"),
        (8, "Teléfono / Email", "300 000 0000 · correo@empresa.com"),
        (9, "Actividad / CIIU", "Ej. 6920 — Actividades de contabilidad"),
    ]
    for row, label, sample in emisor:
        ws[f"B{row}"].value = label
        ws[f"B{row}"].font = font(size=9, bold=True, color=MUTED)
        ws.merge_cells(f"C{row}:F{row}")
        ws[f"C{row}"].value = sample
        ws[f"C{row}"].font = font(size=10)
        ws[f"C{row}"].border = thin
        ws[f"C{row}"].fill = fill(SOFT)

    auth = [
        (5, "Resolución No.", "Ej. 18760000000000"),
        (6, "Fecha resolución", "AAAA-MM-DD"),
        (7, "Vigencia hasta", "AAAA-MM-DD"),
        (8, "Prefijo", "FV"),
        (9, "Rango autorizado", "1 a 5000"),
    ]
    for row, label, sample in auth:
        ws[f"G{row}"].value = label
        ws[f"G{row}"].font = font(size=9, bold=True, color=MUTED)
        ws.merge_cells(f"H{row}:J{row}")
        ws[f"H{row}"].value = sample
        ws[f"H{row}"].font = font(size=10)
        ws[f"H{row}"].border = thin
        ws[f"H{row}"].fill = fill(SOFT)

    ws.merge_cells("B10:J10")
    ws["B10"].value = (
        "☐ Agente retenedor de IVA    ☐ Autorretenedor renta    ☐ Gran contribuyente    "
        "☐ Régimen SIMPLE    ☐ Responsable de IVA    ☐ No responsable de IVA"
    )
    ws["B10"].font = font(size=9)
    ws["B10"].fill = fill(GREEN_SOFT)
    ws.row_dimensions[10].height = 22

    ws.merge_cells("B11:J11")
    ws["B11"].value = "DATOS DEL ADQUIRENTE / CLIENTE"
    ws["B11"].font = font(size=10, bold=True, color=WHITE)
    ws["B11"].fill = fill(NAVY)

    ws["B12"].value = "Nombre / Razón social"
    ws["B12"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("C12:E12")
    ws["C12"].value = "Cliente Ejemplo S.A.S."
    ws["C12"].border = thin
    ws["C12"].fill = fill(SOFT)

    ws["F12"].value = "NIT / C.C."
    ws["F12"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("G12:J12")
    ws["G12"].value = "800.000.000-1"
    ws["G12"].border = thin
    ws["G12"].fill = fill(SOFT)

    ws["B13"].value = "Dirección"
    ws["B13"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("C13:E13")
    ws["C13"].value = "Dirección del cliente o lugar de entrega"
    ws["C13"].border = thin
    ws["C13"].fill = fill(SOFT)

    ws["F13"].value = "Ciudad / Tel."
    ws["F13"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("G13:J13")
    ws["G13"].value = "Ciudad · teléfono"
    ws["G13"].border = thin
    ws["G13"].fill = fill(SOFT)

    ws.merge_cells("B14:J14")
    ws["B14"].value = (
        "Si el adquirente no se identifica: usar «Consumidor final» o NIT 222222222222 "
        "(Res. DIAN 227/2025). Si la entrega es fuera del local, registrar dirección de entrega."
    )
    ws["B14"].font = font(size=8, italic=True, color=MUTED)
    ws["B14"].alignment = align("left", wrap=True)
    ws.row_dimensions[14].height = 28

    ws.merge_cells("B15:J15")
    ws["B15"].value = "FECHA, FORMA Y MEDIO DE PAGO"
    ws["B15"].font = font(size=10, bold=True, color=WHITE)
    ws["B15"].fill = fill(SKY)

    pairs = [
        (16, "B", "Fecha expedición", "C", "AAAA-MM-DD"),
        (16, "D", "Vencimiento", "E", "AAAA-MM-DD"),
        (16, "F", "Forma de pago", "G", "Contado"),
        (16, "H", "Plazo días", "I", 0),
    ]
    for row, lc, lab, vc, val in pairs:
        ws[f"{lc}{row}"].value = lab
        ws[f"{lc}{row}"].font = font(size=8, bold=True, color=MUTED)
        ws[f"{vc}{row}"].value = val
        ws[f"{vc}{row}"].border = thin
        ws[f"{vc}{row}"].fill = fill(SOFT)
        ws[f"{vc}{row}"].font = font(size=10)

    ws.merge_cells("B17:J17")
    ws["B17"].value = (
        "Medio de pago (si es de contado):  ☐ Efectivo  ☐ Transferencia  ☐ Tarjeta débito  "
        "☐ Tarjeta crédito  ☐ Otro: _________"
    )
    ws["B17"].font = font(size=9)
    ws["B17"].fill = fill(SKY_SOFT)

    ws.merge_cells("B18:J18")
    ws["B18"].value = "DETALLE DE BIENES O SERVICIOS"
    ws["B18"].font = font(size=10, bold=True, color=WHITE)
    ws["B18"].fill = fill(NAVY)

    headers = [
        ("B", "#"),
        ("C", "Código"),
        ("D", "Descripción"),
        ("E", "Cant."),
        ("F", "Und."),
        ("G", "Vr. unitario"),
        ("H", "% IVA"),
        ("I", "IVA"),
        ("J", "Valor"),
    ]
    for col, h in headers:
        cell = ws[f"{col}19"]
        cell.value = h
        cell.font = font(size=9, bold=True, color=WHITE)
        cell.fill = fill(SKY)
        cell.alignment = align("center")
        cell.border = thin

    samples = [
        (1, "SERV-01", "Servicio de consultoría contable", 1, "Und", 500000, 0.19),
        (2, "PROD-01", "Licencia plantilla Excel", 2, "Und", 80000, 0.19),
    ]
    for i in range(8):
        row = 20 + i
        if i < len(samples):
            num, code, desc, qty, und, unit, iva_rate = samples[i]
            ws[f"B{row}"].value = num
            ws[f"C{row}"].value = code
            ws[f"D{row}"].value = desc
            ws[f"E{row}"].value = qty
            ws[f"F{row}"].value = und
            ws[f"G{row}"].value = unit
            ws[f"G{row}"].number_format = '"$"#,##0'
            ws[f"H{row}"].value = iva_rate
            ws[f"H{row}"].number_format = "0%"
        else:
            ws[f"B{row}"].value = i + 1
        ws[f"I{row}"] = f'=IF(OR(E{row}="",G{row}=""),"",E{row}*G{row}*IF(H{row}="",0,H{row}))'
        ws[f"I{row}"].number_format = '"$"#,##0'
        ws[f"J{row}"] = f'=IF(OR(E{row}="",G{row}=""),"",E{row}*G{row})'
        ws[f"J{row}"].number_format = '"$"#,##0'
        for col in "BCDEFGHIJ":
            ws[f"{col}{row}"].border = thin
            ws[f"{col}{row}"].font = font(size=10)
            if i >= 2:
                ws[f"{col}{row}"].fill = fill(SOFT)
        ws[f"B{row}"].alignment = align("center")
        ws[f"E{row}"].alignment = align("center")
        ws[f"F{row}"].alignment = align("center")
        ws[f"H{row}"].alignment = align("center")

    ws["G28"].value = "Subtotal"
    ws["G28"].font = font(size=10, bold=True, color=MUTED)
    ws["H28"].value = "Antes de IVA"
    ws["H28"].font = font(size=8, color=MUTED)
    ws.merge_cells("I28:J28")
    ws["I28"] = "=SUM(J20:J27)"
    ws["I28"].number_format = '"$"#,##0'
    ws["I28"].font = font(size=11, bold=True)
    ws["I28"].border = thin

    ws["G29"].value = "Descuento"
    ws["G29"].font = font(size=10, bold=True, color=MUTED)
    ws.merge_cells("I29:J29")
    ws["I29"].value = 0
    ws["I29"].number_format = '"$"#,##0'
    ws["I29"].border = thin
    ws["I29"].fill = fill(SOFT)

    ws["G30"].value = "Base gravable"
    ws["G30"].font = font(size=10, bold=True, color=MUTED)
    ws.merge_cells("I30:J30")
    ws["I30"] = "=I28-I29"
    ws["I30"].number_format = '"$"#,##0'
    ws["I30"].border = thin

    ws["G31"].value = "IVA"
    ws["G31"].font = font(size=10, bold=True, color=MUTED)
    ws["H31"].value = "Discriminado"
    ws["H31"].font = font(size=8, color=MUTED)
    ws.merge_cells("I31:J31")
    ws["I31"] = "=SUM(I20:I27)"
    ws["I31"].number_format = '"$"#,##0'
    ws["I31"].border = thin

    ws["G32"].value = "INC / otros"
    ws["G32"].font = font(size=10, bold=True, color=MUTED)
    ws["H32"].value = "Si aplica"
    ws["H32"].font = font(size=8, color=MUTED)
    ws.merge_cells("I32:J32")
    ws["I32"].value = 0
    ws["I32"].number_format = '"$"#,##0'
    ws["I32"].border = thin
    ws["I32"].fill = fill(SOFT)

    ws.merge_cells("G33:H33")
    ws["G33"].value = "TOTAL A PAGAR"
    ws["G33"].font = font(size=12, bold=True, color=WHITE)
    ws["G33"].fill = fill(TOTAL_BG)
    ws.merge_cells("I33:J33")
    ws["I33"] = "=I30+I31+I32"
    ws["I33"].number_format = '"$"#,##0'
    ws["I33"].font = font(size=14, bold=True, color=WHITE)
    ws["I33"].fill = fill(TOTAL_BG)
    ws["I33"].alignment = align("right")

    ws["B28"].value = "Valor en letras:"
    ws["B28"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("C28:F32")
    ws["C28"].value = "(Escribir el total en letras, ej.: Seiscientos sesenta mil pesos m/cte.)"
    ws["C28"].font = font(size=10, italic=True, color=MUTED)
    ws["C28"].alignment = align("left", "top", wrap=True)
    ws["C28"].border = thin
    ws["C28"].fill = fill(SOFT)

    ws.merge_cells("B34:J34")
    ws["B34"].value = (
        "Esta factura de venta se asimila en sus efectos a una letra de cambio, "
        "según el Art. 774 del Código de Comercio (cuando aplique)."
    )
    ws["B34"].font = font(size=8, italic=True, color=MUTED)

    ws["B36"].value = "Elaboró / Emisor"
    ws["B36"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("B37:D38")
    ws["B37"].border = thin
    ws["B37"].value = "Firma y sello"
    ws["B37"].font = font(size=9, italic=True, color=LINE)
    ws["B37"].alignment = align("center", "bottom")

    ws["E36"].value = "Aprobó"
    ws["E36"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("E37:G38")
    ws["E37"].border = thin
    ws["E37"].value = "Firma"
    ws["E37"].font = font(size=9, italic=True, color=LINE)
    ws["E37"].alignment = align("center", "bottom")

    ws["H36"].value = "Recibido por (adquirente)"
    ws["H36"].font = font(size=9, bold=True, color=MUTED)
    ws.merge_cells("H37:J38")
    ws["H37"].border = thin
    ws["H37"].value = "Nombre, C.C. y firma"
    ws["H37"].font = font(size=9, italic=True, color=LINE)
    ws["H37"].alignment = align("center", "bottom")

    ws.merge_cells("B40:J40")
    ws["B40"].value = (
        "Fuente normativa de referencia: Art. 617 y 616-1 Estatuto Tributario; "
        "Resolución DIAN 227 de 2025 (requisitos factura electrónica). "
        "Descarga gratis en contabilizalo.com/descargas"
    )
    ws["B40"].font = font(size=8, color=MUTED)
    ws["B40"].alignment = align("left", wrap=True)

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones y normativa")
    for col in range(1, 6):
        ins.column_dimensions[get_column_letter(col)].width = [3, 14, 55, 40, 3][col - 1]
    ins.sheet_view.showGridLines = False

    ins.merge_cells("B1:D1")
    ins["B1"].value = "Cómo usar este formato · Factura de venta v2.0"
    ins["B1"].font = font(size=16, bold=True, color=NAVY)
    ins["B1"].fill = fill(SKY_SOFT)
    ins.row_dimensions[1].height = 28

    ins.merge_cells("B3:D3")
    ins["B3"].value = "1. Propósito"
    ins["B3"].font = font(size=12, bold=True, color=SKY)

    ins.merge_cells("B4:D5")
    ins["B4"].value = (
        "Formato básico y útil para aprender, cotizar visualmente o armar un borrador. "
        "Úsalo en capacitaciones, talleres y como checklist de campos. "
        "Si tu negocio está obligado a facturar, debes emitir factura electrónica de venta "
        "validada por la DIAN (no basta imprimir este Excel)."
    )
    ins["B4"].font = font(size=10)
    ins["B4"].alignment = align("left", "top", wrap=True)
    ins.row_dimensions[5].height = 48

    ins.merge_cells("B7:D7")
    ins["B7"].value = "2. Checklist Art. 617 Estatuto Tributario (requisitos clásicos)"
    ins["B7"].font = font(size=12, bold=True, color=SKY)

    reqs = [
        "a) Denominarse expresamente «Factura de venta»",
        "b) Apellidos y nombre o razón social y NIT del vendedor",
        "c) Apellidos y nombre o razón social y NIT del adquirente + discriminación del IVA",
        "d) Numeración consecutiva (con autorización DIAN vigente)",
        "e) Fecha de expedición",
        "f) Descripción de bienes o servicios",
        "g) Valor total de la operación",
        "h) Datos del impresor (en facturas preimpresas; en computador se entiende cumplido)",
        "i) Indicar calidad de retenedor del IVA (cuando aplique)",
    ]
    for i, text in enumerate(reqs):
        r = 8 + i
        ins[f"B{r}"].value = "☐"
        ins[f"B{r}"].font = font(size=12, color=SKY)
        ins.merge_cells(f"C{r}:D{r}")
        ins[f"C{r}"].value = text
        ins[f"C{r}"].font = font(size=10)

    ins.merge_cells("B18:D18")
    ins["B18"].value = "3. Campos adicionales útiles (alineados a factura electrónica Res. 227/2025)"
    ins["B18"].font = font(size=12, bold=True, color=SKY)

    extra = [
        "Prefijo + consecutivo y vigencia de la autorización de numeración",
        "Forma de pago (contado/crédito) y plazo",
        "Medio de pago cuando es de contado",
        "Discriminación de IVA por tarifa e INC u otros impuestos",
        "Calidades: retenedor IVA, autorretenedor, gran contribuyente, SIMPLE",
        "Consumidor final / NIT 222222222222 cuando no hay identificación del adquirente",
        "CUFE, firma digital y QR: solo los genera el sistema electrónico DIAN (no este Excel)",
    ]
    for i, text in enumerate(extra):
        r = 19 + i
        ins[f"B{r}"].value = "•"
        ins[f"B{r}"].font = font(size=11, color=SKY)
        ins.merge_cells(f"C{r}:D{r}")
        ins[f"C{r}"].value = text
        ins[f"C{r}"].font = font(size=10)

    ins.merge_cells("B27:D27")
    ins["B27"].value = "4. Pasos rápidos"
    ins["B27"].font = font(size=12, bold=True, color=SKY)

    steps = [
        "Completa los datos de tu empresa (puedes insertar un logo arriba a la izquierda).",
        "Copia el número, fecha y rango de tu resolución de numeración DIAN.",
        "Diligencia el cliente; si es mostrador sin datos, usa Consumidor final.",
        "Llena ítems: cantidad, valor unitario y % IVA; el IVA y el valor se calculan solos.",
        "Ajusta descuentos u otros impuestos; revisa el TOTAL y escríbelo en letras.",
        "Imprime o exporta a PDF solo como borrador / apoyo pedagógico.",
    ]
    for i, text in enumerate(steps):
        r = 28 + i
        ins[f"B{r}"].value = f"{i + 1}."
        ins[f"B{r}"].font = font(size=10, bold=True, color=NAVY)
        ins.merge_cells(f"C{r}:D{r}")
        ins[f"C{r}"].value = text
        ins[f"C{r}"].font = font(size=10)
        ins[f"C{r}"].alignment = align("left", wrap=True)
        ins.row_dimensions[r].height = 28

    ins.merge_cells("B35:D35")
    ins["B35"].value = "5. Más formatos gratis"
    ins["B35"].font = font(size=12, bold=True, color=SKY)
    ins.merge_cells("B36:D36")
    ins["B36"].value = "https://contabilizalo.com/descargas  ·  Artículo: requisitos de la factura de venta"
    ins["B36"].font = font(size=10, color=SKY)

    ins.merge_cells("B38:D38")
    ins["B38"].value = (
        "Aviso: esta plantilla no constituye asesoría jurídica ni tributaria. "
        "Verifica siempre la norma vigente en la DIAN antes de operar."
    )
    ins["B38"].font = font(size=8, italic=True, color=MUTED)

    # ── Control consecutivos ──
    reg = wb.create_sheet("Control de consecutivos")
    for col, w in zip("ABCDEF", [6, 14, 16, 28, 14, 22]):
        reg.column_dimensions[col].width = w
    reg.sheet_view.showGridLines = False

    reg.merge_cells("A1:F1")
    reg["A1"].value = "Control interno de numeración (apoyo) · No reemplaza el sistema DIAN"
    reg["A1"].font = font(size=12, bold=True, color=WHITE)
    reg["A1"].fill = fill(NAVY)

    for col, h in zip(
        "ABCDEF", ["No.", "Fecha", "Prefijo-Consec.", "Cliente", "Valor", "Observación"]
    ):
        cell = reg[f"{col}2"]
        cell.value = h
        cell.font = font(size=9, bold=True, color=WHITE)
        cell.fill = fill(SKY)
        cell.border = thin

    for r in range(3, 53):
        reg[f"A{r}"].value = r - 2
        for col in "ABCDEF":
            reg[f"{col}{r}"].border = thin
        reg[f"E{r}"].number_format = '"$"#,##0'

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"saved {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build()
