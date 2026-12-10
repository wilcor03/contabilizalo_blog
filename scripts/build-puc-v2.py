# -*- coding: utf-8 -*-
"""PUC comerciantes (catálogo desde v1 Contabilizalo, limpio) — ConTabilizalo_PUC_V2.xlsx

Fuente de cuentas: public/media/.../WAW18YI….xlsx hoja PUC (histórico del sitio).
Correcciones documentadas: typo 5→9395; se omiten filas vacías y rangos «a»; se marca
AJUSTES POR INFLACIÓN como histórico. No se inventan códigos nuevos.

Referencia normativa: Decreto 2650 de 1993 (PUC comerciantes). Bajo NIIF (Ley 1314 /
DUR 2420) el catálogo no es obligatorio genérico: cada entidad adapta (CTCP 2018-0157,
2024-0061). El PUC sigue siendo estructura práctica de uso frecuente en Colombia.
"""
from datetime import datetime
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
ROOT = Path(__file__).resolve().parents[1]
V1 = (
    ROOT
    / "public"
    / "media"
    / "uploads"
    / "files"
    / "1"
    / "WAW18YIru05gfNGJDe9gxtva22h1lL04nDCC7rTPNEAiKGfpsN2G3DtcPkPl.xlsx"
)
OUT = ROOT / "public" / "downloads" / "ConTabilizalo_PUC_V2.xlsx"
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

CLASE_NOMBRE = {
    "1": "Activo",
    "2": "Pasivo",
    "3": "Patrimonio",
    "4": "Ingresos",
    "5": "Gastos",
    "6": "Costos de ventas",
    "7": "Costos de producción o de operación",
    "8": "Cuentas de orden deudoras",
    "9": "Cuentas de orden acreedoras",
}

# Cuentas frecuentes para pyme (solo códigos que existen en el catálogo limpio)
PYME_CODES = {
    "1105",
    "110505",
    "110510",
    "1110",
    "111005",
    "1305",
    "130505",
    "1330",
    "133005",
    "1355",
    "135515",
    "1365",
    "136505",
    "1380",
    "138020",
    "1435",
    "143501",
    "1504",
    "1524",
    "1528",
    "1540",
    "1592",
    "2205",
    "220505",
    "2335",
    "233525",
    "2365",
    "236505",
    "2367",
    "236705",
    "2370",
    "237005",
    "2380",
    "238020",
    "2408",
    "240801",
    "2505",
    "3105",
    "3115",
    "3605",
    "3705",
    "4135",
    "4175",
    "4210",
    "4295",
    "5105",
    "5110",
    "5120",
    "5135",
    "5140",
    "5195",
    "5305",
    "6135",
    "613505",
}

# Typo conocido en v1 Contabilizalo (fila bajo 9305 / antes de 939505)
FIX_CODES = {
    ("5", "OTRAS CUENTAS DE ORDEN ACREEDORAS DE CONTROL"): "9395",
}


def fill(c: str) -> PatternFill:
    return PatternFill("solid", fgColor=c)


def font(size=11, bold=False, color=SLATE, italic=False) -> Font:
    return Font(name="Calibri", size=size, bold=bold, color=color, italic=italic)


def bar(ws, row, a, b, text, bg=NAVY):
    ws.merge_cells(f"{a}{row}:{b}{row}")
    c = ws[f"{a}{row}"]
    c.value = text
    c.font = font(10, True, WHITE)
    c.fill = fill(bg)
    c.alignment = Alignment(vertical="center", indent=1)


def normalize_code(raw) -> str:
    if raw is None:
        return ""
    if isinstance(raw, float) and raw == int(raw):
        return str(int(raw))
    if isinstance(raw, int):
        return str(raw)
    s = str(raw).strip()
    return s


def nivel_from_code(code: str) -> str:
    if code.isdigit():
        return {1: "CLASE", 2: "GRUPO", 4: "CUENTA", 6: "SUBCUENTA"}.get(
            len(code), f"AUX-{len(code)}"
        )
    return "RANGO/OTRO"


def naturaleza(code: str, name: str) -> str:
    up = name.upper()
    if "POR CONTRA (CR)" in up or up.endswith("(CR)"):
        return "Crédito"
    if "POR CONTRA (DB)" in up or up.endswith("(DB)"):
        return "Débito"
    if not code or not code[0].isdigit():
        return ""
    return "Débito" if code[0] in "15678" else "Crédito"


def extract_accounts():
    if not V1.exists():
        raise SystemExit(f"No se encuentra v1 PUC: {V1}")
    wb = load_workbook(V1, data_only=False)
    ws = wb["PUC"]
    accounts = []
    skipped_empty = skipped_range = fixed = 0

    for r in range(4, ws.max_row + 1):
        code = normalize_code(ws[f"D{r}"].value)
        name_raw = ws[f"E{r}"].value
        name = (str(name_raw).strip() if name_raw is not None else "")
        name = " ".join(name.split())  # collapse spaces
        if not code:
            continue

        # Fix typo 5 → 9395
        key = (code, name.upper().rstrip("."))
        for (fc, fn), new_code in FIX_CODES.items():
            if code == fc and fn in key[1]:
                code = new_code
                fixed += 1
                break

        # Skip range placeholders without useful name
        if " a " in code.lower() or " a " in name.lower():
            skipped_range += 1
            continue
        if not name:
            skipped_empty += 1
            continue

        nivel = nivel_from_code(code)
        if nivel == "RANGO/OTRO" and not code.isdigit():
            skipped_range += 1
            continue

        clase = code[0] if code and code[0].isdigit() else ""
        hist = "Sí" if "INFLACION" in name.upper() or "INFLACIÓN" in name.upper() else "No"
        accounts.append(
            {
                "codigo": code,
                "nombre": name,
                "nivel": nivel,
                "clase": clase,
                "clase_nombre": CLASE_NOMBRE.get(clase, ""),
                "naturaleza": naturaleza(code, name),
                "historico_inflacion": hist,
                "pyme": "Sí" if code in PYME_CODES else "No",
            }
        )

    # de-dupe by code keeping first non-empty (after fix, codes should be unique)
    seen = {}
    for a in accounts:
        if a["codigo"] not in seen:
            seen[a["codigo"]] = a
    accounts = list(seen.values())
    # sort: numeric codes by int, else string
    def sort_key(a):
        c = a["codigo"]
        return (0, int(c)) if c.isdigit() else (1, c)

    accounts.sort(key=sort_key)
    print(
        f"extracted {len(accounts)} accounts "
        f"(fixed={fixed}, skip_empty={skipped_empty}, skip_range={skipped_range})"
    )
    return accounts


def style_header(ws, row, cols, bg=SKY):
    for i, h in enumerate(cols, start=1):
        cell = ws.cell(row, i, h)
        cell.font = font(9, True, WHITE)
        cell.fill = fill(bg)
        cell.border = thin
        cell.alignment = Alignment(horizontal="center", wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 28


def build() -> None:
    accounts = extract_accounts()
    wb = Workbook()

    # ── Estructura ──
    e = wb.active
    e.title = "Estructura"
    e.sheet_view.showGridLines = False
    e.column_dimensions["A"].width = 3
    e.column_dimensions["B"].width = 14
    e.column_dimensions["C"].width = 42
    e.column_dimensions["D"].width = 48

    bar(e, 1, "B", "D", f"ConTabilizalo.com  ·  Plan de cuentas (PUC comerciantes)  ·  v2.0 · {YEAR}")
    e["B3"] = "¿Qué es?"
    e["B3"].font = font(14, True, NAVY)
    e.merge_cells("B4:D5")
    e["B4"] = (
        "Catálogo de cuentas contables usado históricamente por comerciantes en Colombia "
        "(estructura del Decreto 2650 de 1993). "
        "Bajo NIIF (Ley 1314 de 2009 / DUR 2420 de 2015) cada entidad puede definir su propio "
        "catálogo (CTCP conceptos 2018-0157 y 2024-0061). Este archivo es una base práctica "
        "tomada del PUC clásico Contabilizalo, limpia y lista para filtrar/adaptar."
    )
    e["B4"].font = font(9)
    e["B4"].alignment = Alignment(wrap_text=True, vertical="top")
    e["B4"].fill = fill(SOFT)

    e.merge_cells("B7:D8")
    e["B7"] = (
        "AVISO: no inventamos códigos nuevos. Las cuentas vienen del archivo v1 del sitio. "
        "Se corrigió un typo (código 5 → 9395 en «Otras cuentas de orden acreedoras de control»). "
        "Se omitieron filas sin nombre y rangos tipo «xxxx01 a xxxx98». "
        "Cuentas de «AJUSTES POR INFLACIÓN» quedan marcadas como históricas (poco usadas bajo NIIF)."
    )
    e["B7"].font = font(8, False, AMBER_TXT, True)
    e["B7"].fill = fill(AMBER)
    e["B7"].alignment = Alignment(wrap_text=True, vertical="top")

    e["B10"] = "Estructura del código"
    e["B10"].font = font(12, True, SKY)
    for i, (dig, lab, ej) in enumerate(
        [
            ("1 dígito", "CLASE", "1 Activo"),
            ("2 dígitos", "GRUPO", "11 Disponible"),
            ("4 dígitos", "CUENTA", "1105 Caja"),
            ("6 dígitos", "SUBCUENTA", "110505 Caja general"),
            ("8+ dígitos", "AUXILIAR (opcional)", "11050501 …"),
        ],
        start=11,
    ):
        e[f"B{i}"] = dig
        e[f"C{i}"] = lab
        e[f"D{i}"] = ej
        for col in "BCD":
            e[f"{col}{i}"].border = thin
            e[f"{col}{i}"].fill = fill(SOFT)

    e["B17"] = "Clases"
    e["B17"].font = font(12, True, SKY)
    e["B18"] = "Código"
    e["C18"] = "Nombre"
    e["D18"] = "Naturaleza típica"
    for col in "BCD":
        e[f"{col}18"].font = font(8, True, WHITE)
        e[f"{col}18"].fill = fill(SKY)
        e[f"{col}18"].border = thin
    for i, (c, n) in enumerate(CLASE_NOMBRE.items(), start=19):
        e[f"B{i}"] = c
        e[f"C{i}"] = n
        e[f"D{i}"] = "Débito" if c in "15678" else "Crédito"
        for col in "BCD":
            e[f"{col}{i}"].border = thin

    e["B29"] = "Grupos del activo (referencia pedagógica v1)"
    e["B29"].font = font(12, True, SKY)
    grupos = [
        (11, "Disponible"),
        (12, "Inversiones"),
        (13, "Deudores"),
        (14, "Inventarios"),
        (15, "Propiedades, planta y equipo"),
        (16, "Intangibles"),
        (17, "Diferidos"),
        (18, "Otros activos"),
        (19, "Valorizaciones"),
    ]
    e["B30"] = "Grupo"
    e["C30"] = "Nombre"
    e["B30"].font = font(8, True, WHITE)
    e["C30"].font = font(8, True, WHITE)
    e["B30"].fill = fill(SKY)
    e["C30"].fill = fill(SKY)
    for i, (g, n) in enumerate(grupos, start=31):
        e[f"B{i}"] = g
        e[f"C{i}"] = n
        e[f"B{i}"].border = thin
        e[f"C{i}"].border = thin
        e[f"B{i}"].fill = fill(SOFT)
        e[f"C{i}"].fill = fill(SOFT)

    e.merge_cells("B41:D42")
    e["B41"] = (
        f"Catálogo v2.0: {len(accounts)} cuentas con nombre. "
        "Hoja Catalogo = listado completo filtrable. "
        "Hoja PyME_sugerido = subconjunto marcado para empresas pequeñas (editable)."
    )
    e["B41"].font = font(9, False, MUTED, True)
    e["B41"].alignment = Alignment(wrap_text=True)

    # ── Catalogo ──
    cat = wb.create_sheet("Catalogo")
    headers = [
        "Código",
        "Nombre",
        "Nivel",
        "Clase",
        "Clase (nombre)",
        "Naturaleza",
        "Histórico inflación",
        "Sugerida PyME",
        "Usar en mi empresa (Sí/No)",
        "Nota interna",
    ]
    for col, w in enumerate([12, 55, 12, 8, 28, 12, 14, 12, 16, 28], start=1):
        cat.column_dimensions[get_column_letter(col)].width = w

    bar(cat, 1, "A", "J", f"Catálogo PUC comerciantes · limpio desde v1 Contabilizalo · {YEAR}")
    cat.merge_cells("A2:J2")
    cat["A2"] = (
        "Filtra por nivel/clase. Marca «Usar en mi empresa». "
        "Referencia Dec. 2650/1993 (estructura). Adapta a tu política NIIF / supervisor."
    )
    cat["A2"].font = font(8, False, MUTED, True)

    style_header(cat, 3, headers)
    for i, a in enumerate(accounts):
        row = 4 + i
        vals = [
            a["codigo"],
            a["nombre"],
            a["nivel"],
            a["clase"],
            a["clase_nombre"],
            a["naturaleza"],
            a["historico_inflacion"],
            a["pyme"],
            "Sí" if a["pyme"] == "Sí" else "",
            "Revisar: ajuste por inflación (histórico)" if a["historico_inflacion"] == "Sí" else "",
        ]
        for col, val in enumerate(vals, start=1):
            cell = cat.cell(row, col, val)
            cell.border = thin
            cell.font = font(9)
            if a["nivel"] == "CLASE":
                cell.font = font(9, True, NAVY)
                cell.fill = fill(SKY_SOFT)
            elif a["nivel"] == "GRUPO":
                cell.font = font(9, True)
                cell.fill = fill(SOFT)
            if a["historico_inflacion"] == "Sí" and col == 7:
                cell.fill = fill(AMBER)

    last = 3 + len(accounts)
    cat.auto_filter.ref = f"A3:J{last}"
    cat.freeze_panes = "A4"

    # ── PyME sugerido ──
    py = wb.create_sheet("PyME_sugerido")
    for col, w in enumerate([12, 55, 12, 12, 28], start=1):
        py.column_dimensions[get_column_letter(col)].width = w
    bar(py, 1, "A", "E", f"Subconjunto sugerido para PyME · {YEAR}")
    py.merge_cells("A2:E2")
    py["A2"] = (
        "Solo cuentas del catálogo oficial marcadas como frecuentes. "
        "No es un PUC distinto: es un filtro para arrancar. Completa auxiliares según tu operación."
    )
    py["A2"].font = font(8, False, MUTED, True)
    style_header(py, 3, ["Código", "Nombre", "Nivel", "Naturaleza", "Clase (nombre)"], GREEN)
    pyme_rows = [a for a in accounts if a["pyme"] == "Sí"]
    for i, a in enumerate(pyme_rows):
        row = 4 + i
        for col, val in enumerate(
            [a["codigo"], a["nombre"], a["nivel"], a["naturaleza"], a["clase_nombre"]],
            start=1,
        ):
            cell = py.cell(row, col, val)
            cell.border = thin
            cell.fill = fill(GREEN_BG)
            cell.font = font(9)
    py.auto_filter.ref = f"A3:E{3 + len(pyme_rows)}"
    py.freeze_panes = "A4"

    # ── Instrucciones ──
    ins = wb.create_sheet("Instrucciones")
    for col, w in zip("ABCD", [3, 26, 60, 10]):
        ins.column_dimensions[col].width = w
    ins.sheet_view.showGridLines = False
    bar(ins, 1, "B", "C", f"Cómo usar el PUC v2.0 · Contabilizalo {YEAR}")
    blocks = [
        (
            3,
            "1. Origen de las cuentas",
            "Se copiaron del PUC v1 publicado en Contabilizalo (estructura Decreto 2650/1993). "
            "No se agregaron códigos inventados. Se limpiaron rangos vacíos y un typo (9395).",
        ),
        (
            7,
            "2. Vigencia / NIIF",
            "El plan único obligatorio del Dec. 2650 ya no rige como norma de presentación NIIF. "
            "Puedes usar este catálogo como base y adaptarlo (CTCP). Entidades vigiladas pueden "
            "tener catálogo obligatorio de su supervisor.",
        ),
        (
            11,
            "3. Pasos",
            "1) Lee Estructura. 2) En Catalogo filtra por clase/nivel. "
            "3) Marca «Usar en mi empresa». 4) Revisa PyME_sugerido. "
            "5) Exporta o copia a tu software. 6) Desactiva inflación histórica si no aplica.",
        ),
        (
            15,
            "4. Relacionados",
            "Más formatos en https://contabilizalo.com/descargas",
        ),
    ]
    for start, title, text in blocks:
        ins[f"B{start}"] = title
        ins[f"B{start}"].font = font(12, True, SKY)
        ins.merge_cells(f"B{start+1}:C{start+2}")
        ins[f"B{start+1}"] = text
        ins[f"B{start+1}"].font = font(9)
        ins[f"B{start+1}"].alignment = Alignment(wrap_text=True, vertical="top")

    wb._sheets = [e, cat, py, ins]
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print("saved", OUT, "accounts", len(accounts), "pyme", len(pyme_rows))


if __name__ == "__main__":
    build()
