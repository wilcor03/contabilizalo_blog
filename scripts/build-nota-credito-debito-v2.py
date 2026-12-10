# -*- coding: utf-8 -*-
"""Notas crédito y débito contables — ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx

Plantilla pedagógica de notas contables (clientes / ajustes).
NO sustituye notas crédito/débito electrónicas DIAN de facturación.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx"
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


def build_nota(wb: Workbook, title: str, kind: str, prefijo: str, sample: dict) -> None:
    """kind: 'credito' | 'debito'"""
    r = wb.create_sheet(title)
    r.sheet_view.showGridLines = False
    r.page_setup.orientation = "portrait"
    r.page_setup.fitToPage = True
    r.page_setup.fitToWidth = 1
    r.page_margins = PageMargins(left=0.45, right=0.45, top=0.35, bottom=0.35)

    for col, w in zip("ABCDEFGH", [2.5, 16, 18, 14, 12, 12, 14, 2.5]):
        r.column_dimensions[col].width = w

    label = "NOTA CRÉDITO" if kind == "credito" else "NOTA DÉBITO"
    bar(r, 1, "B", "G", f"ConTabilizalo.com  ·  {label} contable  ·  v2.0 · {YEAR}")
    r.merge_cells("B2:D2")
    r["B2"] = label
    r["B2"].font = font(18, True, NAVY if kind == "credito" else ROSE)
    r["E2"] = "No."
    r["E2"].font = font(9, True, MUTED)
    r.merge_cells("F2:G2")
    r["F2"] = f"{prefijo}-0001"
    r["F2"].font = font(14, True, SKY)
    r["F2"].fill = fill(SKY_SOFT)
    r["F2"].border = thin
    r["F2"].alignment = Alignment(horizontal="center")

    if kind == "credito":
        aviso = (
            "Nota crédito contable: disminuye la cuenta por cobrar al cliente "
            "(devoluciones, descuentos, ajustes a mayor valor cobrado). "
            "Si facturas electrónicamente, la NC electrónica DIAN tiene reglas propias: "
            "esta plantilla es apoyo contable/pedagógico, no reemplaza el XML DIAN."
        )
    else:
        aviso = (
            "Nota débito contable: aumenta lo adeudado por el cliente "
            "(cobros adicionales, ajustes). "
            "La ND electrónica DIAN (facturación) es otro proceso: "
            "esta plantilla es apoyo contable/pedagógico."
        )
    r.merge_cells("B3:G3")
    r["B3"] = aviso
    r["B3"].font = font(8, False, AMBER_TXT, True)
    r["B3"].fill = fill(AMBER)
    r["B3"].alignment = Alignment(wrap_text=True, vertical="center")
    r.row_dimensions[3].height = 48

    bar(r, 5, "B", "G", "CABECERA (celdas grises = editar)", SKY)
    fields = [
        (6, "B", "Empresa emisora", "C", "D", "=Empresa!C3"),
        (6, "E", "NIT empresa", "F", "G", "=Empresa!C4"),
        (7, "B", "Fecha nota", "C", "D", sample["fecha"]),
        (7, "E", "Afecta factura No.", "F", "G", sample["factura"]),
        (8, "B", "Cliente", "C", "D", sample["cliente"]),
        (8, "E", "NIT cliente", "F", "G", sample["nit"]),
        (9, "B", "Motivo", "C", "G", sample["motivo"]),
    ]
    for row, la, lab, va, ve, val in fields:
        r[f"{la}{row}"] = lab
        r[f"{la}{row}"].font = font(8, True, MUTED)
        r.merge_cells(f"{va}{row}:{ve}{row}")
        r[f"{va}{row}"] = val
        r[f"{va}{row}"].border = thin
        r[f"{va}{row}"].fill = fill(SOFT)
    r["C7"].number_format = "YYYY-MM-DD"

    bar(r, 11, "B", "G", "CONCEPTO / DETALLE", NAVY)
    r.merge_cells("B12:G13")
    r["B12"] = sample["concepto"]
    r["B12"].border = thin
    r["B12"].fill = fill(SOFT)
    r["B12"].alignment = Alignment(wrap_text=True, vertical="top")

    # Valores
    bar(r, 15, "B", "G", "VALORES", SKY)
    r["B16"] = "Base / subtotal"
    r["B16"].font = font(8, True, MUTED)
    r.merge_cells("C16:D16")
    r["C16"] = sample["base"]
    money(r["C16"])
    r["C16"].border = thin
    r["C16"].fill = fill(SOFT)
    r["C16"].font = font(12, True, NAVY)

    r["E16"] = "% IVA"
    r["E16"].font = font(8, True, MUTED)
    r.merge_cells("F16:G16")
    r["F16"] = sample["iva_pct"]
    r["F16"].number_format = "0%"
    r["F16"].border = thin
    r["F16"].fill = fill(SOFT)

    r["B17"] = "IVA"
    r["B17"].font = font(8, True, MUTED)
    r.merge_cells("C17:D17")
    r["C17"] = "=C16*F16"
    money(r["C17"])
    r["C17"].border = thin
    r["C17"].fill = fill(SKY_SOFT)

    r["E17"] = "TOTAL NOTA"
    r["E17"].font = font(8, True, MUTED)
    r.merge_cells("F17:G17")
    r["F17"] = "=C16+C17"
    money(r["F17"])
    r["F17"].border = thin
    r["F17"].font = font(14, True, WHITE)
    r["F17"].fill = fill(NAVY if kind == "credito" else ROSE)

    # Contabilización sugerida (alineada a v1 crédito)
    bar(r, 19, "B", "G", "CONTABILIZACIÓN SUGERIDA (editable)", NAVY)
    for col, h in [("B", "Cuenta"), ("C", "Nombre"), ("E", "DB / CR"), ("F", "Valor")]:
        r[f"{col}20"] = h
        r[f"{col}20"].font = font(8, True, WHITE)
        r[f"{col}20"].fill = fill(SKY)
        r[f"{col}20"].border = thin
    r.merge_cells("C20:D20")
    r.merge_cells("F20:G20")

    if kind == "credito":
        # v1: Clientes CR, IVA Generado DB, Devoluciones DB
        lines = [
            (21, "130505", "Clientes", "CR", "=F17"),
            (22, "240801", "IVA generado", "DB", "=C17"),
            (23, "417501", "Devoluciones en ventas", "DB", "=C16"),
        ]
    else:
        # Débito: aumenta cartera
        lines = [
            (21, "130505", "Clientes", "DB", "=F17"),
            (22, "413501", "Ingresos / ajuste", "CR", "=C16"),
            (23, "240801", "IVA generado", "CR", "=C17"),
        ]

    for row, cta, nom, dc, val in lines:
        r[f"B{row}"] = cta
        r[f"B{row}"].border = thin
        r[f"B{row}"].fill = fill(SOFT)
        r.merge_cells(f"C{row}:D{row}")
        r[f"C{row}"] = nom
        r[f"C{row}"].border = thin
        r[f"C{row}"].fill = fill(SOFT)
        r[f"E{row}"] = dc
        r[f"E{row}"].border = thin
        r[f"E{row}"].fill = fill(SOFT)
        r[f"E{row}"].alignment = Alignment(horizontal="center")
        r.merge_cells(f"F{row}:G{row}")
        r[f"F{row}"] = val
        money(r[f"F{row}"])
        r[f"F{row}"].border = thin
        r[f"F{row}"].fill = fill(GREEN_BG)

    r["B25"] = "Suma débitos"
    r["B25"].font = font(8, True, MUTED)
    r.merge_cells("C25:D25")
    if kind == "credito":
        r["C25"] = '=SUMIF(E21:E23,"DB",F21:F23)'
    else:
        r["C25"] = '=SUMIF(E21:E23,"DB",F21:F23)'
    money(r["C25"])
    r["C25"].border = thin
    r["E25"] = "Suma créditos"
    r["E25"].font = font(8, True, MUTED)
    r.merge_cells("F25:G25")
    r["F25"] = '=SUMIF(E21:E23,"CR",F21:F23)'
    money(r["F25"])
    r["F25"].border = thin

    r.merge_cells("B26:G26")
    r["B26"] = '=IF(ABS(C25-F25)<1,"Asiento cuadrado (DB = CR).","Revisa: débitos y créditos deben ser iguales.")'
    r["B26"].font = font(9, True, AMBER_TXT)
    r["B26"].fill = fill(AMBER)

    bar(r, 28, "B", "G", "FIRMAS", SKY)
    r["B29"] = "Empresa emisora"
    r["B29"].font = font(8, True, MUTED)
    r.merge_cells("B30:C30")
    r["B30"].border = thin
    r["D29"] = "Quien recibe"
    r["D29"].font = font(8, True, MUTED)
    r.merge_cells("D30:E30")
    r["D30"].border = thin
    r["F29"] = "Fecha recibido"
    r["F29"].font = font(8, True, MUTED)
    r.merge_cells("F30:G30")
    r["F30"].border = thin
    r.row_dimensions[30].height = 28


def build() -> None:
    wb = Workbook()
    # remove default later
    default = wb.active
    default.title = "_tmp"

    emp = wb.create_sheet("Empresa", 0)
    emp.sheet_view.showGridLines = False
    emp.column_dimensions["A"].width = 3
    emp.column_dimensions["B"].width = 32
    emp.column_dimensions["C"].width = 28
    bar(emp, 1, "B", "C", f"Empresa emisora · {YEAR}")
    for row, lab, val in [
        (3, "Razón social", "Tu Empresa S.A.S."),
        (4, "NIT", "900.000.000-0"),
        (5, "Ciudad", "Bogotá D.C."),
        (6, "Prefijo nota crédito", "NC-"),
        (7, "Prefijo nota débito", "ND-"),
    ]:
        emp[f"B{row}"] = lab
        emp[f"B{row}"].font = font(9, True, MUTED)
        emp[f"C{row}"] = val
        emp[f"C{row}"].border = thin
        emp[f"C{row}"].fill = fill(SOFT)

    build_nota(
        wb,
        "Nota_Credito",
        "credito",
        "NC",
        {
            "fecha": f"{YEAR}-03-18",
            "factura": "FV-0042",
            "cliente": "Comercial Los Andes Ltda",
            "nit": "900.111.222-3",
            "motivo": "Devolución",
            "concepto": "Devolución parcial de mercancía facturada en FV-0042 (referencia pedagógica).",
            "base": 100_000,
            "iva_pct": 0.19,
        },
    )
    build_nota(
        wb,
        "Nota_Debito",
        "debito",
        "ND",
        {
            "fecha": f"{YEAR}-03-20",
            "factura": "FV-0042",
            "cliente": "Comercial Los Andes Ltda",
            "nit": "900.111.222-3",
            "motivo": "Cobro adicional",
            "concepto": "Ajuste por flete no cobrado en FV-0042 (referencia pedagógica).",
            "base": 50_000,
            "iva_pct": 0.19,
        },
    )

    # Motivo validation
    for sheet_name in ("Nota_Credito", "Nota_Debito"):
        ws = wb[sheet_name]
        opts = (
            '"Devolución,Descuento,Ajuste valor,Anulación parcial,Cobro adicional,Otro"'
        )
        dv = DataValidation(type="list", formula1=opts, allow_blank=True)
        ws.add_data_validation(dv)
        dv.add(ws["C9"])

    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 24, 58, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Notas crédito y débito contables v2.0 · {YEAR}")
    blocks = [
        (
            3,
            "1. Nota crédito (hoja Nota_Credito)",
            "Disminuye clientes (1305): devoluciones, descuentos, ajustes. "
            "Asiento típico del v1: Cr clientes; Db IVA generado; Db devoluciones en ventas.",
        ),
        (
            7,
            "2. Nota débito (hoja Nota_Debito)",
            "Aumenta lo que el cliente debe: cobros adicionales o ajustes. "
            "Asiento típico: Db clientes; Cr ingreso; Cr IVA.",
        ),
        (
            11,
            "3. Qué NO es",
            "No es la nota crédito/débito electrónica del sistema de facturación DIAN. "
            "Si estás obligado a facturar electrónicamente, emite la NC/ND por ese canal.",
        ),
        (
            15,
            "4. Relacionados",
            "Factura de venta pedagógica y documento equivalente (con aviso DIAN) "
            "en contabilizalo.com/descargas.",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb.remove(default)
    wb._sheets = [wb["Nota_Credito"], wb["Nota_Debito"], emp, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT)


if __name__ == "__main__":
    build()
