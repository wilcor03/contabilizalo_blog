# -*- coding: utf-8 -*-
"""Plantilla Excel: dígito de verificación NIT/RUT (sin macros).

- Columna A editable (pegar varios NIT/cédulas).
- Columnas B–D con fórmulas bloqueadas (protección de hoja).
- Salida: public/downloads/ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx
- Actualiza posts.json (categoría Descargas) para /descargas.
"""
from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Protection, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx"
POSTS = ROOT / "public" / "data" / "posts.json"

SLUG = "plantilla-digito-verificacion-nit-excel"
POST_ID = "post-digito-verificacion-nit-excel"
FILE_URL = "/downloads/ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx"
TOOL_URL = "/herramientas/digito-verificacion-nit"
SHEET_PASSWORD = "contabilizalo_dv"
DATA_START = 12
DATA_ROWS = 500  # filas para pegar NIT

NAVY, SKY, SKY_SOFT, SLATE, MUTED, LINE, WHITE, SOFT, GREEN_BG = (
    "0F2744",
    "0369A1",
    "E0F2FE",
    "334155",
    "64748B",
    "CBD5E1",
    "FFFFFF",
    "F8FAFC",
    "ECFDF5",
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


def weights_sum_formula(padded_ref: str) -> str:
    """Suma ponderada MID(padded, pos)*peso — pesos desde la derecha."""
    weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71]
    parts = []
    for i, w in enumerate(weights):
        pos = 15 - i  # 15 = derecha
        parts.append(f"VALUE(MID({padded_ref},{pos},1))*{w}")
    return "+".join(parts)


def clean_formula(a_ref: str) -> str:
    # Solo dígitos: quita puntos, guion, espacios, comas
    return (
        f'IF({a_ref}="","",'
        f'SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(TRIM({a_ref}&""),".",""),"-","")," ",""),",",""))'
    )


def dv_formula(b_ref: str) -> str:
    padded = f'RIGHT(REPT("0",15)&{b_ref},15)'
    s = weights_sum_formula(padded)
    return (
        f'IF({b_ref}="","",'
        f'IF(MOD({s},11)>1,11-MOD({s},11),MOD({s},11)))'
    )


def build_workbook() -> Workbook:
    wb = Workbook()
    ws = wb.active
    ws.title = "DV NIT"

    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "portrait"
    ws.page_setup.fitToPage = True
    ws.page_margins.left = 0.5
    ws.page_margins.right = 0.5

    widths = {"A": 28, "B": 22, "C": 10, "D": 26, "E": 3, "F": 48}
    for col, w in widths.items():
        ws.column_dimensions[col].width = w

    # Cabecera
    ws.merge_cells("A1:D1")
    ws["A1"] = "ConTabilizalo — Dígito de verificación NIT / RUT"
    ws["A1"].font = font(16, bold=True, color=WHITE)
    ws["A1"].fill = fill(NAVY)
    ws["A1"].alignment = Alignment(vertical="center", indent=1)
    ws.row_dimensions[1].height = 28
    for col in range(1, 5):
        ws.cell(1, col).fill = fill(NAVY)

    ws.merge_cells("A2:D2")
    ws["A2"] = (
        "Pega varios NIT o cédulas en la columna A (sin el dígito de verificación). "
        "Las columnas B–D calculan solas. Sin macros. Fórmulas protegidas."
    )
    ws["A2"].font = font(10, color=SLATE)
    ws["A2"].fill = fill(SKY_SOFT)
    ws["A2"].alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 36
    for col in range(1, 5):
        ws.cell(2, col).fill = fill(SKY_SOFT)

    ws.merge_cells("A3:D3")
    ws["A3"] = (
        f"Calculadora online: contabilizalo.com{TOOL_URL}  ·  "
        f"Plantilla sin macros  ·  Revisado {datetime.now().strftime('%Y-%m-%d')}"
    )
    ws["A3"].font = font(9, color=MUTED, italic=True)

    # Instrucciones
    tips = [
        "1. En la columna A escribe o pega el NIT / cédula SIN el dígito de verificación (casilla 5 del RUT).",
        "2. El DV (casilla 6) aparece en la columna C. La columna D arma NIT-DV listo para copiar.",
        "3. Formato recomendado de la columna A: Texto (así no se comen ceros a la izquierda).",
        "4. Ejemplo: si el RUT muestra 900.123.456-8, en A pega 900123456 → DV = 8.",
        "5. Las fórmulas están bloqueadas. Solo puedes editar la columna A (celdas de color claro).",
    ]
    for i, tip in enumerate(tips):
        r = 5 + i
        ws.merge_cells(f"A{r}:D{r}")
        ws[f"A{r}"] = tip
        ws[f"A{r}"].font = font(10, color=SLATE)

    # Encabezados tabla
    headers = [
        (11, 1, "NIT / cédula (sin DV)"),
        (11, 2, "NIT limpio"),
        (11, 3, "DV"),
        (11, 4, "NIT con DV"),
    ]
    for r, c, text in headers:
        cell = ws.cell(r, c, text)
        cell.font = font(11, bold=True, color=WHITE)
        cell.fill = fill(SKY)
        cell.alignment = Alignment(horizontal="center", vertical="center")
        cell.border = thin

    ws.row_dimensions[11].height = 22

    # Filas de datos
    for i in range(DATA_ROWS):
        row = DATA_START + i
        a = f"A{row}"
        b = f"B{row}"

        # A — editable
        cell_a = ws[a]
        cell_a.number_format = "@"
        cell_a.protection = Protection(locked=False)
        cell_a.fill = fill(WHITE)
        cell_a.border = thin
        cell_a.alignment = Alignment(horizontal="left")

        # B — limpio (bloqueado)
        cell_b = ws[b]
        cell_b.value = f"={clean_formula(a)}"
        cell_b.protection = Protection(locked=True)
        cell_b.fill = fill(SOFT)
        cell_b.border = thin
        cell_b.number_format = "@"

        # C — DV
        cell_c = ws.cell(row, 3)
        cell_c.value = f"={dv_formula(b)}"
        cell_c.protection = Protection(locked=True)
        cell_c.fill = fill(GREEN_BG)
        cell_c.border = thin
        cell_c.alignment = Alignment(horizontal="center")
        cell_c.font = font(12, bold=True, color=NAVY)

        # D — formateado
        cell_d = ws.cell(row, 4)
        cell_d.value = f'=IF(OR(B{row}="",C{row}=""),"",B{row}&"-"&C{row})'
        cell_d.protection = Protection(locked=True)
        cell_d.fill = fill(SOFT)
        cell_d.border = thin
        cell_d.number_format = "@"

    # Ejemplos en las primeras filas (solo valores A; el resto son fórmulas)
    examples = ["900123456", "860324218", "800197268"]
    for i, ex in enumerate(examples):
        ws.cell(DATA_START + i, 1).value = ex

    # Nota pie
    foot = DATA_START + DATA_ROWS + 1
    ws.merge_cells(f"A{foot}:D{foot}")
    ws[f"A{foot}"] = (
        "Algoritmo DIAN (módulo 11, pesos 3…71). Orientativo: confirma siempre contra el RUT oficial. "
        "Sin macros. Contabilizalo.com"
    )
    ws[f"A{foot}"].font = font(8, color=MUTED, italic=True)

    # Hoja ayuda (bloqueada)
    help_ws = wb.create_sheet("Cómo usar")
    help_ws["A1"] = "Cómo usar esta plantilla"
    help_ws["A1"].font = font(14, bold=True, color=NAVY)
    help_lines = [
        "",
        "Esta hoja es solo guía. Trabaja en «DV NIT».",
        "",
        "• No requiere habilitar macros.",
        "• Pega una lista de NIT/cédulas en la columna A.",
        "• Si Excel muestra el NIT en notación científica, formatea A como Texto antes de pegar.",
        "• Para muchos NIT: copia desde otra hoja o CSV y pega solo valores en A.",
        f"• Calculadora web (uno por uno): https://contabilizalo.com{TOOL_URL}",
        "",
        "Protección: las fórmulas están bloqueadas para que no se borren por accidente.",
        "Si necesitas desproteger (avanzado), la contraseña de hoja está en el script de build del proyecto.",
    ]
    for i, line in enumerate(help_lines, start=2):
        help_ws[f"A{i}"] = line
        help_ws[f"A{i}"].font = font(11, color=SLATE)
    help_ws.column_dimensions["A"].width = 92
    help_ws.protection.sheet = True
    help_ws.protection.password = SHEET_PASSWORD
    help_ws.protection.enable()

    # Proteger hoja principal: solo A editable
    ws.protection.sheet = True
    ws.protection.password = SHEET_PASSWORD
    ws.protection.enable()
    # Permitir seleccionar celdas bloqueadas/desbloqueadas y formatear columnas A
    ws.protection.enable()

    return wb


def upsert_post() -> None:
    posts: list = json.loads(POSTS.read_text(encoding="utf-8"))
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    title = "Plantilla Excel dígito de verificación NIT (RUT)"
    body = f"""
<p>La <strong>plantilla Excel del dígito de verificación del NIT</strong> calcula el DV de muchos NIT o cédulas a la vez. Pegas el número sin el dígito y la hoja aplica el algoritmo de módulo 11 que usa la DIAN en el RUT.</p>
<p>Para un solo número usa la <a href="{TOOL_URL}">calculadora del dígito de verificación del NIT</a>. El listado completo de formatos está en <a href="/descargas">/descargas</a>.</p>
<p><em>Actualizado para 2026. Fórmulas de la plantilla vigente.</em></p>
<h2>Qué calcula la plantilla</h2>
<ul>
<li>Columna A: NIT o cédula <strong>sin</strong> dígito de verificación.</li>
<li>Columna C: dígito de verificación (casilla 6 del RUT).</li>
<li>Columna D: número completo con guion, listo para copiar.</li>
</ul>
<p>Las fórmulas están protegidas para que no se borren al pegar un listado. La hoja no tiene macros.</p>
<h2>Cómo calcular el DV en lote</h2>
<ol>
<li>Descarga el Excel y habilita edición si tu equipo lo pide.</li>
<li>Pega en la columna A los números sin puntos, sin guion y sin el DV.</li>
<li>Revisa que la columna C muestre un dígito entre 0 y 9.</li>
<li>Copia la columna D al maestro de terceros o al formato que estés armando.</li>
<li>Confirma contra el RUT o el certificado de la DIAN antes de facturar o reportar.</li>
</ol>
<h2>Cómo funciona el dígito de verificación</h2>
<p>El algoritmo pondera cada dígito del NIT, suma esos productos y obtiene el residuo de dividir entre 11. Según ese residuo, el DV es 0, 1 o el complemento a 11. Por eso un dígito mal digitado casi siempre cambia el DV y se puede detectar antes de un envío.</p>
<p><strong>Aviso:</strong> el resultado es orientativo. La fuente válida es el RUT de la DIAN. Esta plantilla no consulta bases oficiales ni valida si el NIT existe.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿La plantilla tiene macros?</h3>
<p>No. Solo fórmulas. Puedes usarla aunque el equipo bloquee archivos .xlsm.</p>
<h3>¿Sirve para cédula y para NIT?</h3>
<p>Sí. El dígito de verificación se calcula igual sobre el número base, sin el DV.</p>
<h3>¿Qué hago si el DV no coincide con el RUT?</h3>
<p>Revisa si pegaste el número con el dígito incluido, con puntos o con un espacio. Si sigue distinto, prevalece el RUT.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> de este artículo o <a href="/descargas">/descargas</a>.</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y guarda el archivo como <code>ConTabilizalo_DIGITO_VERIFICACION_NIT_…</code>.</p>
""".strip()

    entry = {
        "_id": POST_ID,
        "_type": "post",
        "legacyId": 9101,
        "title": title,
        "slug": {"_type": "slug", "current": SLUG},
        "status": "publish",
        "publishedAt": now,
        "_updatedAt": now,
        "seoTitle": "Plantilla Excel dígito de verificación NIT",
        "seoDescription": (
            "Descarga la plantilla Excel para calcular el dígito de verificación de varios "
            "NIT o cédulas del RUT. Sin macros y con fórmulas protegidas."
        ),
        "seoKeywords": [
            "plantilla digito verificacion nit excel",
            "calcular dv nit excel",
            "digito verificacion rut excel",
            "lista nit digito verificacion",
        ],
        "category": {
            "_id": "category-descargas",
            "title": "Descargas",
            "slug": {"_type": "slug", "current": "descargas"},
        },
        "author": {"_id": "author-1", "name": "wilmer c"},
        "featuredImage": {
            "_type": "image",
            "url": "/media/images/covers/cover-plantilla-digito-verificacion-nit-excel-4738a1e2da.jpg",
            "alt": "Plantilla Excel dígito de verificación NIT",
            "width": 1200,
            "height": 630,
        },
        "bodyHtml": body,
        "videos": [],
        "downloadableFiles": [
            {
                "_key": f"{POST_ID}-dl0",
                "_type": "downloadableFile",
                "title": "Plantilla Excel dígito de verificación NIT",
                "fileUrl": FILE_URL,
                "fileType": "excel",
                "downloads": 0,
            }
        ],
        "relatedPosts": [],
    }

    idx = next((i for i, p in enumerate(posts) if p.get("_id") == POST_ID or (p.get("slug") or {}).get("current") == SLUG), None)
    if idx is None:
        posts.append(entry)
        print("post inserted", SLUG)
    else:
        posts[idx] = {**posts[idx], **entry}
        print("post updated", SLUG)

    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb = build_workbook()
    wb.save(OUT)
    print("wrote", OUT)
    upsert_post()


if __name__ == "__main__":
    main()
