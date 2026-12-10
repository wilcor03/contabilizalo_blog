# -*- coding: utf-8 -*-
"""Tabla de retención en la fuente — ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx

Vigente 2026 (UVT Res. DIAN 000238/2025) + hoja de proyección 2027 (proyecto DIAN).
También descarga el Excel oficial DIAN (tabla comparativa mayo 2026) como complemento.
Inyecta/actualiza el artículo SEO en publicaciones-contabilizalo.
"""
from __future__ import annotations

import io
import json
import zipfile
from datetime import datetime
from pathlib import Path
from urllib.request import Request, urlopen

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx"
DIAN_OUT = ROOT / "public" / "downloads" / "DIAN_Tabla_comparativa_tarifas_RTF_mayo_2026.xlsx"
POSTS = ROOT / "public" / "data" / "posts.json"
COVER_MAP = ROOT / "scripts" / "cover-stock-map.json"

YEAR = datetime.now().year
REVIEW = datetime.now().strftime("%Y-%m-%d")
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# Normativa revisada 2026-12-09
UVT_2026 = 52_374  # Res. DIAN 000238 del 15/12/2025
UVT_2027_PROY = 55_673  # Proyecto DIAN 25/11/2026 — NO es resolución definitiva (al 2026-12-09)
DIAN_ZIP = (
    "https://www.dian.gov.co/Prensa/Documents/"
    "Tabla-comparativa-tarifas-RTD-suspendidas-y-aplicables.zip"
)
DIAN_PRESS = "https://www.dian.gov.co/Prensa/Paginas/NG-Comunicado-de-Prensa-070-2026.aspx"
DIAN_UVT_2027_PROJ = (
    "https://www.dian.gov.co/normatividad/Proyectosnormas/"
    "Proyecto-Resolucion-000000-de-25-11-2026.pdf"
)

SLUG = "tabla-retencion-en-la-fuente-excel"
POST_ID = "post-2740"
LEGACY_ID = 2740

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
GREEN, GREEN_BG, AMBER, AMBER_TXT, RED_BG, RED_TXT = (
    "047857",
    "ECFDF5",
    "FEF3C7",
    "92400E",
    "FEE2E2",
    "991B1B",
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


def widths(ws, mapping: dict[str, float]) -> None:
    for col, w in mapping.items():
        ws.column_dimensions[col].width = w


def header_row(ws, row: int, labels: list[str], start="A") -> None:
    start_idx = ord(start) - 64
    for i, label in enumerate(labels):
        cell = ws.cell(row=row, column=start_idx + i, value=label)
        cell.font = font(10, True, WHITE)
        cell.fill = fill(SKY)
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        cell.border = thin


# Conceptos principales Decreto 572 (vigente desde 1-jul-2026 y 1-ene a 7-may-2026)
CONCEPTOS = [
    ("Compras generales — declarante de renta", 10, 0.025, "Dec. 572/2025; art. 401 ET"),
    ("Compras generales — no declarante", 10, 0.035, "Dec. 572/2025; art. 401 ET"),
    ("Servicios generales — declarante", 2, 0.04, "Dec. 572/2025; art. 392 ET"),
    ("Servicios generales — no declarante", 2, 0.06, "Dec. 572/2025; art. 392 ET"),
    ("Honorarios / comisiones — persona jurídica", None, 0.11, "Art. 392 ET"),
    (
        "Honorarios / comisiones — persona natural (pagos año ≤ 3.300 UVT)",
        None,
        0.10,
        "Art. 392 ET",
    ),
    (
        "Honorarios / comisiones — PN (contrato o pagos año > 3.300 UVT)",
        None,
        0.11,
        "Art. 392 ET",
    ),
    ("Arrendamiento de bienes inmuebles", 10, 0.035, "DUR 1625 / Dec. 572"),
    ("Arrendamiento de bienes muebles", None, 0.04, "DUR 1625"),
    ("Hoteles, restaurantes y hospedaje", 2, 0.035, "DUR 1625"),
    ("Transporte de carga", 2, 0.01, "Dec. 572/2025"),
    ("Transporte de pasajeros", 10, 0.035, "Dec. 572/2025"),
    (
        "Productos agrícolas o pecuarios sin procesamiento industrial",
        70,
        0.015,
        "Dec. 572/2025 art. 1.2.4.6.7",
    ),
    ("Café pergamino o cereza", 70, 0.005, "Dec. 572/2025 art. 1.2.4.6.8"),
    (
        "Compra vivienda habitación — primeras 10.000 UVT",
        None,
        0.01,
        "Dec. 572/2025 (tramo 1%)",
    ),
    (
        "Compra vivienda habitación — exceso de 10.000 UVT",
        None,
        0.025,
        "Dec. 572/2025",
    ),
]

ART383 = [
    (0, 95, 0.00, "0"),
    (95, 150, 0.19, "(Base UVT − 95) × 19%"),
    (150, 360, 0.28, "(Base UVT − 150) × 28% + 10 UVT"),
    (360, 640, 0.33, "(Base UVT − 360) × 33% + 69 UVT"),
    (640, 945, 0.35, "(Base UVT − 640) × 35% + 162 UVT"),
    (945, 2300, 0.37, "(Base UVT − 945) × 37% + 268 UVT"),
    (2300, None, 0.39, "(Base UVT − 2.300) × 39% + 770 UVT"),
]


def build_excel() -> None:
    wb = Workbook()

    # —— Instrucciones ——
    ws = wb.active
    ws.title = "Instrucciones"
    ws.sheet_view.showGridLines = False
    widths(ws, {"A": 3, "B": 28, "C": 55, "D": 18, "E": 18, "F": 3})
    bar(ws, 1, "B", "E", f"ConTabilizalo.com · Tabla retención en la fuente · v2.0 · {YEAR}")
    ws.merge_cells("B2:E2")
    ws["B2"] = "TABLA DE RETENCIÓN EN LA FUENTE — COLOMBIA"
    ws["B2"].font = font(16, True, NAVY)
    ws.merge_cells("B3:E3")
    ws["B3"] = (
        f"Referencia práctica con UVT {YEAR}. No sustituye el Estatuto Tributario, "
        "el DUR 1625 ni el software oficial del agente retenedor."
    )
    ws["B3"].font = font(10, False, MUTED)
    ws["B3"].alignment = Alignment(wrap_text=True)
    ws.row_dimensions[3].height = 36

    bar(ws, 5, "B", "E", "Parámetros (edita solo si cambia la norma)", SKY)
    ws["B6"] = "UVT vigente (pesos)"
    ws["C6"] = UVT_2026
    money(ws["C6"])
    ws["C6"].font = font(12, True, NAVY)
    ws["D6"] = f"Res. DIAN 000238/2025 · año {YEAR}"
    ws["D6"].font = font(9, False, MUTED)

    ws["B7"] = "UVT 2027 proyectada"
    ws["C7"] = UVT_2027_PROY
    money(ws["C7"])
    ws["C7"].font = font(12, True, AMBER_TXT)
    ws["C7"].fill = fill(AMBER)
    ws["D7"] = "PROYECTO DIAN 25/11/2026 — validar resolución definitiva"
    ws["D7"].font = font(9, True, AMBER_TXT)

    ws["B8"] = "Fecha de revisión Contabilizalo"
    ws["C8"] = REVIEW

    tips = [
        (
            10,
            "Qué incluye este archivo",
            "Hoja de conceptos (compras, servicios, honorarios…), tabla art. 383 "
            "(salarios), cronología 2026 del Decreto 572 y proyección 2027 en pesos.",
        ),
        (
            12,
            "Vigencia práctica 2026",
            "Desde el 1/07/2026 (y del 1/01 al 7/05/2026) aplican bases del Decreto 572 "
            "(compras 10 UVT, servicios 2 UVT). Del 8/05 al 30/06/2026 hubo suspensión "
            "provisional: bases anteriores (27 y 4 UVT). Ver hoja Cronologia_2026.",
        ),
        (
            14,
            "Cómo actualizar a 2027",
            "1) Cuando la DIAN publique la resolución definitiva de UVT 2027, actualiza C7 "
            "(y luego C6 si ya rige el nuevo año). 2) Revisa si cambian bases/tarifas en UVT "
            "(hoy se proyectan las mismas UVT del Dec. 572). 3) Republica el artículo SEO.",
        ),
        (
            16,
            "Descargable oficial DIAN",
            "El ZIP/Excel del Comunicado de Prensa 070 (tabla comparativa mayo 2026) "
            "está en /descargas como complemento. Fuente: " + DIAN_PRESS,
        ),
        (
            18,
            "Aviso legal",
            "Material educativo. Verifica siempre la norma vigente y consulta a tu contador. "
            "Las bases en pesos = UVT × cuantía; en algunos usos se redondea al mil (art. 868 ET).",
        ),
    ]
    for row, title, text in tips:
        bar(ws, row, "B", "E", title, NAVY if row != 18 else "7F1D1D")
        ws.merge_cells(f"B{row + 1}:E{row + 1}")
        ws[f"B{row + 1}"] = text
        ws[f"B{row + 1}"].font = font(10, False, SLATE)
        ws[f"B{row + 1}"].alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[row + 1].height = 48

    # —— Conceptos 2026 ——
    c26 = wb.create_sheet("Conceptos_2026")
    c26.sheet_view.showGridLines = False
    widths(c26, {"A": 3, "B": 58, "C": 12, "D": 16, "E": 12, "F": 36, "G": 3})
    bar(c26, 1, "B", "F", f"Retención en la fuente · conceptos más usados · UVT {YEAR} = ${UVT_2026:,}".replace(",", "."))
    c26["B2"] = "Régimen Decreto 572 de 2025 (vigente desde 1/07/2026). Base antes de IVA."
    c26["B2"].font = font(9, False, MUTED)
    header_row(c26, 4, ["Concepto", "Base (UVT)", "Base ($)", "Tarifa", "Referencia"], "B")
    c26.row_dimensions[4].height = 22
    for i, (name, uvt, rate, ref) in enumerate(CONCEPTOS):
        r = 5 + i
        c26.cell(row=r, column=2, value=name).border = thin
        u_cell = c26.cell(row=r, column=3, value=uvt if uvt is not None else "—")
        u_cell.border = thin
        u_cell.alignment = Alignment(horizontal="center")
        b_cell = c26.cell(row=r, column=4)
        if uvt is not None:
            b_cell.value = f"=Instrucciones!$C$6*{uvt}"
            money(b_cell)
        else:
            b_cell.value = "Sin base mínima / ver norma"
        b_cell.border = thin
        t_cell = c26.cell(row=r, column=5, value=rate)
        t_cell.number_format = "0.0%"
        t_cell.border = thin
        t_cell.alignment = Alignment(horizontal="center")
        c26.cell(row=r, column=6, value=ref).border = thin
        if i % 2:
            for col in range(2, 7):
                if not c26.cell(row=r, column=col).fill or c26.cell(row=r, column=col).fill.fgColor is None:
                    c26.cell(row=r, column=col).fill = fill(SOFT)

    # —— Art. 383 ——
    a383 = wb.create_sheet("Art383_Salarios_2026")
    a383.sheet_view.showGridLines = False
    widths(a383, {"A": 3, "B": 14, "C": 14, "D": 18, "E": 18, "F": 12, "G": 42, "H": 3})
    bar(a383, 1, "B", "G", f"Retención laboral · art. 383 ET · UVT {YEAR}")
    a383["B2"] = (
        "Aplica sobre la base gravable mensual (después de aportes obligatorios y rentas "
        "exentas permitidas), no sobre el salario bruto. Resultado de la fórmula en UVT × UVT."
    )
    a383["B2"].font = font(9, False, MUTED)
    a383["B2"].alignment = Alignment(wrap_text=True)
    a383.row_dimensions[2].height = 36
    header_row(
        a383,
        4,
        ["Desde (UVT)", "Hasta (UVT)", "Desde ($)", "Hasta ($)", "Tarifa marg.", "Fórmula (resultado en UVT)"],
        "B",
    )
    for i, (lo, hi, rate, formula) in enumerate(ART383):
        r = 5 + i
        a383.cell(row=r, column=2, value=lo).border = thin
        a383.cell(row=r, column=3, value=hi if hi is not None else "En adelante").border = thin
        d = a383.cell(row=r, column=4, value=f"=Instrucciones!$C$6*{lo}")
        money(d)
        d.border = thin
        e = a383.cell(row=r, column=5)
        if hi is not None:
            e.value = f"=Instrucciones!$C$6*{hi}"
            money(e)
        else:
            e.value = "En adelante"
        e.border = thin
        t = a383.cell(row=r, column=6, value=rate)
        t.number_format = "0%"
        t.border = thin
        a383.cell(row=r, column=7, value=formula).border = thin

    a383["B13"] = "Otros topes frecuentes (2026)"
    a383["B13"].font = font(11, True, NAVY)
    a383["B14"] = "95 UVT — umbral sin retención laboral"
    a383["C14"] = f"=Instrucciones!$C$6*95"
    money(a383["C14"])
    a383["B15"] = "204 UVT — referencia indemnizaciones art. 401-3"
    a383["C15"] = f"=Instrucciones!$C$6*204"
    money(a383["C15"])
    a383["B16"] = "3.300 UVT — salto honorarios PN 10%→11%"
    a383["C16"] = f"=Instrucciones!$C$6*3300"
    money(a383["C16"])

    # —— Cronología ——
    cron = wb.create_sheet("Cronologia_2026")
    cron.sheet_view.showGridLines = False
    widths(cron, {"A": 3, "B": 28, "C": 22, "D": 22, "E": 50, "F": 3})
    bar(cron, 1, "B", "E", "Cronología retención 2026 · Decreto 572 / Consejo de Estado")
    header_row(cron, 3, ["Periodo (pago o abono)", "Base compras", "Base servicios", "Nota"], "B")
    rows = [
        ("1/01/2026 – 7/05/2026", "10 UVT", "2 UVT", "Decreto 572 de 2025"),
        (
            "8/05/2026 – 30/06/2026",
            "27 UVT",
            "4 UVT",
            "Suspensión provisional arts. 2–8 Dec. 572 (Auto CE 7/05/2026). Ver Excel DIAN.",
        ),
        (
            "Desde 1/07/2026",
            "10 UVT",
            "2 UVT",
            "Revocatoria de la medida cautelar; efectos operativos desde julio (Oficio DIAN).",
        ),
    ]
    for i, row in enumerate(rows):
        r = 4 + i
        for j, val in enumerate(row):
            cell = cron.cell(row=r, column=2 + j, value=val)
            cell.border = thin
            cell.alignment = Alignment(wrap_text=True, vertical="top")
        cron.row_dimensions[r].height = 40
    cron["B8"] = "Excel oficial DIAN (comparativo mayo 2026):"
    cron["B9"] = DIAN_ZIP
    cron["B9"].font = font(9, False, SKY)
    cron["B10"] = "Comunicado de prensa 070:"
    cron["B11"] = DIAN_PRESS
    cron["B11"].font = font(9, False, SKY)

    # —— Proyección 2027 ——
    p27 = wb.create_sheet("Proyeccion_2027")
    p27.sheet_view.showGridLines = False
    widths(p27, {"A": 3, "B": 58, "C": 12, "D": 16, "E": 12, "F": 40, "G": 3})
    bar(p27, 1, "B", "F", "PROYECCIÓN 2027 — NO VIGENTE", "7F1D1D")
    p27.merge_cells("B2:F2")
    p27["B2"] = (
        f"UVT propuesta ${UVT_2027_PROY:,} (proyecto DIAN 25/11/2026, comentarios hasta 4/12/2026). "
        "Al 9/12/2026 no hay resolución definitiva en Diario Oficial. Usa solo para simular."
    ).replace(",", ".")
    p27["B2"].font = font(10, True, RED_TXT)
    p27["B2"].fill = fill(RED_BG)
    p27["B2"].alignment = Alignment(wrap_text=True)
    p27.row_dimensions[2].height = 48
    p27["B3"] = "Proyecto PDF:"
    p27["C3"] = DIAN_UVT_2027_PROJ
    p27["C3"].font = font(9, False, SKY)
    header_row(p27, 5, ["Concepto", "Base (UVT)", "Base $ (proy.)", "Tarifa", "Nota"], "B")
    for i, (name, uvt, rate, ref) in enumerate(CONCEPTOS):
        r = 6 + i
        p27.cell(row=r, column=2, value=name).border = thin
        p27.cell(row=r, column=3, value=uvt if uvt is not None else "—").border = thin
        b = p27.cell(row=r, column=4)
        if uvt is not None:
            b.value = f"=Instrucciones!$C$7*{uvt}"
            money(b)
        else:
            b.value = "Sin base mínima / ver norma"
        b.border = thin
        t = p27.cell(row=r, column=5, value=rate)
        t.number_format = "0.0%"
        t.border = thin
        p27.cell(row=r, column=6, value="Misma UVT del Dec. 572; pesos con UVT proyectada").border = thin

    r0 = 6 + len(CONCEPTOS) + 1
    bar(p27, r0, "B", "F", "Art. 383 — rangos en pesos proyectados 2027", NAVY)
    header_row(
        p27,
        r0 + 1,
        ["Desde (UVT)", "Hasta (UVT)", "Desde $ proy.", "Hasta $ proy.", "Tarifa"],
        "B",
    )
    for i, (lo, hi, rate, _f) in enumerate(ART383):
        r = r0 + 2 + i
        p27.cell(row=r, column=2, value=lo).border = thin
        p27.cell(row=r, column=3, value=hi if hi is not None else "En adelante").border = thin
        d = p27.cell(row=r, column=4, value=f"=Instrucciones!$C$7*{lo}")
        money(d)
        d.border = thin
        e = p27.cell(row=r, column=5)
        if hi is not None:
            e.value = f"=Instrucciones!$C$7*{hi}"
            money(e)
        else:
            e.value = "En adelante"
        e.border = thin
        t = p27.cell(row=r, column=6, value=rate)
        t.number_format = "0%"
        t.border = thin

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"OK Excel → {OUT.relative_to(ROOT)}")


def download_dian_complement() -> None:
    req = Request(DIAN_ZIP, headers={"User-Agent": "ContabilizaloBot/1.0 (+https://contabilizalo.com)"})
    raw = urlopen(req, timeout=45).read()
    with zipfile.ZipFile(io.BytesIO(raw)) as zf:
        names = [n for n in zf.namelist() if n.lower().endswith(".xlsx")]
        if not names:
            raise RuntimeError("ZIP DIAN sin xlsx")
        data = zf.read(names[0])
    DIAN_OUT.write_bytes(data)
    print(f"OK DIAN → {DIAN_OUT.relative_to(ROOT)} ({len(data)} bytes)")


def _cop(n: int) -> str:
    return f"${n:,}".replace(",", ".")


def article_html() -> str:
    u = UVT_2026
    u27 = UVT_2027_PROY
    u_s = _cop(u)
    u27_s = _cop(u27)

    def p(n: int) -> str:
        return _cop(n * u)

    def p27(n: int) -> str:
        return _cop(n * u27)

    concept_rows = []
    for name, uvt, rate, _ref in CONCEPTOS[:10]:
        rate_s = f"{rate * 100:.1f}".rstrip("0").rstrip(".") + "%"
        concept_rows.append(
            "<tr>"
            f"<td>{name}</td>"
            f"<td>{uvt if uvt is not None else '—'}</td>"
            f"<td>{p(uvt) if uvt is not None else '—'}</td>"
            f"<td>{rate_s}</td>"
            "</tr>"
        )
    art_rows = []
    for lo, hi, rate, formula in ART383:
        hi_s = str(hi) if hi is not None else "en adelante"
        pesos = f"{p(lo)} – {p(hi)}" if hi is not None else f"{p(lo)} en adelante"
        art_rows.append(
            "<tr>"
            f"<td>{lo} – {hi_s}</td>"
            f"<td>{pesos}</td>"
            f"<td>{int(rate * 100)}%</td>"
            f"<td>{formula}</td>"
            "</tr>"
        )

    return f"""
<p>Descarga gratis la <strong>tabla de retención en la fuente {YEAR} en Excel</strong> actualizada: bases en UVT y pesos, tarifas de compras y servicios, honorarios, y la tabla del <strong>artículo 383 del Estatuto Tributario</strong> para salarios. Incluye hoja lista para <strong>actualizar a 2027</strong>.</p>
<p><em>Actualizado para {YEAR}. Revisión Contabilizalo: {REVIEW}.</em></p>
<p><strong>Respuesta rápida:</strong> la UVT {YEAR} es <strong>{u_s}</strong> (Resolución DIAN <strong>000238 del 15 de diciembre de 2025</strong>). Desde el <strong>1 de julio de {YEAR}</strong> aplican las bases del <strong>Decreto 572 de 2025</strong> (compras <strong>10 UVT</strong> = {p(10)}; servicios <strong>2 UVT</strong> = {p(2)}). La UVT 2027 sigue en <strong>proyecto</strong> ({u27_s}); aún no hay resolución definitiva al {REVIEW}.</p>
<p>También puedes bajar el <strong>Excel oficial DIAN</strong> (tabla comparativa de tarifas suspendidas / aplicables en mayo {YEAR}) desde el modal de descarga o desde el <a href="{DIAN_PRESS}" rel="noopener noreferrer" target="_blank">Comunicado de Prensa 070</a>.</p>
<p>El archivo está en <a href="/descargas">/descargas</a> y en esta publicación. Relacionados: <a href="/formato-certificado-retencion-en-la-fuente-excel">certificado de retención</a> y <a href="/formato-carta-retencion-empleados-excel">carta art. 329</a>.</p>

<h2>Descargar tabla retención en la fuente Excel {YEAR} actualizada</h2>
<p>Pulsa el botón <strong>Descargar</strong> (abajo o en la tarjeta de <a href="/descargas">descargas</a>) y elige:</p>
<ul>
<li><strong>v2.0 recomendada</strong> — Excel Contabilizalo con conceptos, art. 383, cronología {YEAR} y proyección 2027.</li>
<li><strong>Complemento DIAN</strong> — Excel oficial de la tabla comparativa publicada con el Comunicado 070 (mayo {YEAR}).</li>
</ul>
<p>Nombre al guardar: <code>ConTabilizalo_TABLA_RETENCION_FUENTE_FECHA.xlsx</code>.</p>

<h2>UVT {YEAR} y bases mínimas vigentes</h2>
<p>Las cuantías mínimas están en UVT; los pesos se obtienen multiplicando por <strong>{u_s}</strong>. En la práctica de mercado a veces se redondea al mil (art. 868 ET): aquí publicamos el valor exacto UVT × cuantía.</p>
<table>
<thead><tr><th>Concepto</th><th>Base (UVT)</th><th>Base ($)</th><th>Tarifa</th></tr></thead>
<tbody>
{''.join(concept_rows)}
</tbody>
</table>
<p>La hoja <strong>Conceptos_2026</strong> del Excel trae más filas (transporte, agrícolas, café, vivienda, etc.). Con UVT proyectada 2027, 10 UVT serían {p27(10)} y 2 UVT {p27(2)} (solo simulación).</p>

<h2>Tabla art. 383 ET — retención por salarios {YEAR}</h2>
<p>No compares el salario bruto con estos rangos: primero depura la <strong>base gravable</strong> (aportes obligatorios, rentas exentas permitidas). El resultado de cada fórmula está en UVT; multiplícalo por la UVT para pasar a pesos.</p>
<table>
<thead><tr><th>Rango (UVT)</th><th>Rango ($)</th><th>Tarifa</th><th>Fórmula</th></tr></thead>
<tbody>
{''.join(art_rows)}
</tbody>
</table>

<h2>Cronología {YEAR}: ¿qué tabla aplico según la fecha?</h2>
<p>En {YEAR} la retención dependió del <strong>pago o abono en cuenta</strong> (lo que ocurra primero):</p>
<ol>
<li><strong>1 ene – 7 may {YEAR}:</strong> Decreto 572 (compras 10 UVT, servicios 2 UVT).</li>
<li><strong>8 may – 30 jun {YEAR}:</strong> suspensión provisional de los arts. 2–8 del Decreto 572 (Consejo de Estado); volvieron bases anteriores (compras 27 UVT, servicios 4 UVT). La DIAN publicó un Excel comparativo en el <a href="{DIAN_PRESS}" rel="noopener noreferrer" target="_blank">Comunicado 070</a>.</li>
<li><strong>Desde 1 jul {YEAR}:</strong> otra vez Decreto 572 (10 y 2 UVT), tras la revocatoria de la medida cautelar.</li>
</ol>

<h2>¿Ya salió la tabla de retención 2027?</h2>
<p><strong>Todavía no como norma definitiva.</strong> La DIAN publicó el <a href="{DIAN_UVT_2027_PROJ}" rel="noopener noreferrer" target="_blank">proyecto de resolución</a> (25/11/2026) que fija la UVT 2027 en <strong>{u27_s}</strong> (+6,30 % vs {YEAR}). El plazo de comentarios cerró el 4/12/2026; al {REVIEW} <strong>no</strong> consta la resolución definitiva en Diario Oficial.</p>
<p>En el Excel, la hoja <strong>Proyeccion_2027</strong> recalcula las mismas bases en UVT con {u27_s} para que prepares software y presupuestos. Cuando salga el acto definitivo:</p>
<ol>
<li>Confirma el valor UVT 2027 en dian.gov.co / Diario Oficial.</li>
<li>Actualiza la celda de UVT en la hoja Instrucciones.</li>
<li>Verifica si alguna base o tarifa en UVT cambió por ley o decreto (no solo el peso de la UVT).</li>
</ol>

<h2>Cómo usar el Excel paso a paso</h2>
<ol>
<li>Abre la hoja <strong>Instrucciones</strong> y verifica la UVT vigente.</li>
<li>Consulta <strong>Conceptos_2026</strong> para compras, servicios y honorarios.</li>
<li>Usa <strong>Art383_Salarios_2026</strong> para rentas de trabajo.</li>
<li>Si liquidas periodos de mayo–junio {YEAR}, revisa <strong>Cronologia_2026</strong> y el complemento DIAN.</li>
<li>Para simular 2027, abre <strong>Proyeccion_2027</strong> (marcada como no vigente).</li>
</ol>

<h2>Preguntas frecuentes</h2>
<h3>¿Dónde descargar la tabla de retención en la fuente {YEAR} en Excel gratis?</h3>
<p>En este artículo (botón Descargar) o en <a href="/descargas">contabilizalo.com/descargas</a>. La versión recomendada es la v2.0 Contabilizalo; el Excel DIAN va como complemento histórico de mayo {YEAR}.</p>
<h3>¿La DIAN publica una sola “tabla oficial” cada año?</h3>
<p>La DIAN fija la <strong>UVT</strong> por resolución y las bases/tarifas viven en el Estatuto Tributario y el DUR 1625 (hoy con ajustes del Decreto 572). El Excel del Comunicado 070 es un <strong>comparativo</strong> por la suspensión de mayo {YEAR}, no el único cuadro de todo el año.</p>
<h3>¿Excel reemplaza el software del agente retenedor?</h3>
<p>No. Es una <strong>guía de consulta</strong> para PyMES, estudiantes y contadores. Parametriza tu nómina/ERP con la norma vigente y valida con tu revisor o contador.</p>
<h3>¿Qué búsquedas cubre esta guía?</h3>
<p>Tabla retención en la fuente {YEAR}, descargar Excel retefuente actualizada, UVT {YEAR}, bases Decreto 572, retención salarios art. 383, proyección UVT 2027.</p>

<h2>Fuentes DIAN (consulta)</h2>
<ul>
<li>Resolución DIAN 000238/2025 — UVT {YEAR} {u_s}.</li>
<li><a href="{DIAN_PRESS}" rel="noopener noreferrer" target="_blank">Comunicado de Prensa 070 (08/05/{YEAR})</a> — suspensión Dec. 572 + Excel comparativo.</li>
<li><a href="{DIAN_UVT_2027_PROJ}" rel="noopener noreferrer" target="_blank">Proyecto de resolución UVT 2027</a> — {u27_s} (no definitivo al {REVIEW}).</li>
</ul>
<p><strong>Aviso:</strong> contenido informativo. Contabilizalo no presta asesoría tributaria personalizada. Confirma siempre en el portal DIAN antes de practicar retenciones.</p>
""".strip()


def upsert_post() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    cat = next(
        p["category"]
        for p in posts
        if p.get("category", {}).get("slug", {}).get("current") == "publicaciones-contabilizalo"
    )
    author = next(
        (p.get("author") for p in posts if p.get("author", {}).get("_id") == "author-1"),
        {"_id": "author-1", "name": "wilmer c"},
    )
    body = article_html()
    title = f"Tabla de retención en la fuente {YEAR} en Excel (descarga actualizada)"
    seo_title = f"Descargar tabla retención en la fuente Excel {YEAR} actualizada"
    seo_desc = (
        f"Descarga gratis la tabla de retención en la fuente {YEAR} en Excel: UVT {_cop(UVT_2026)}, "
        f"bases Decreto 572, art. 383 y proyección UVT 2027. Incluye Excel DIAN."
    )[:160]
    keywords = [
        f"tabla retencion en la fuente {YEAR}",
        f"descargar tabla retencion excel {YEAR}",
        f"tabla retefuente {YEAR} actualizada",
        "retencion en la fuente excel gratis",
        f"UVT {YEAR}",
        "tabla retencion salarios art 383",
    ]
    featured = {
        "_type": "image",
        "url": "/media/images/covers/topic-impuestos.jpg",
        "alt": title,
        "width": 1200,
        "height": 630,
    }
    downloadable = [
        {
            "_key": f"f{LEGACY_ID}-0",
            "_type": "downloadableFile",
            "title": f"Tabla retención en la fuente Excel {YEAR}",
            "fileUrl": "/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx",
            "fileType": "excel",
            "downloads": 0,
        }
    ]
    related = []
    for slug in (
        "formato-certificado-retencion-en-la-fuente-excel",
        "formato-carta-retencion-empleados-excel",
        "formato-certificacion-laboral-independiente-excel",
    ):
        rp = next((p for p in posts if p.get("slug", {}).get("current") == slug), None)
        if rp:
            related.append(
                {
                    "_id": rp["_id"],
                    "title": rp["title"],
                    "slug": rp["slug"],
                    "featuredImage": rp.get("featuredImage"),
                }
            )

    new_post = {
        "_id": POST_ID,
        "_type": "post",
        "legacyId": LEGACY_ID,
        "title": title,
        "slug": {"_type": "slug", "current": SLUG},
        "status": "publish",
        "publishedAt": NOW,
        "_updatedAt": NOW,
        "seoTitle": seo_title,
        "seoDescription": seo_desc,
        "seoKeywords": keywords,
        "category": cat,
        "author": author,
        "bodyHtml": body,
        "featuredImage": featured,
        "downloadableFiles": downloadable,
        "relatedPosts": related,
        "videos": [],
    }

    updated = False
    for i, p in enumerate(posts):
        if p.get("slug", {}).get("current") == SLUG or p.get("_id") == POST_ID:
            posts[i] = new_post
            updated = True
            break
    if not updated:
        posts.append(new_post)

    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"OK post → /{SLUG} ({'update' if updated else 'create'})")


def patch_cover_map() -> None:
    data = json.loads(COVER_MAP.read_text(encoding="utf-8"))
    data.setdefault("slugTopics", {})[SLUG] = "impuestos"
    COVER_MAP.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("OK cover-stock-map slugTopics")


def main() -> None:
    build_excel()
    download_dian_complement()
    upsert_post()
    patch_cover_map()


if __name__ == "__main__":
    main()
