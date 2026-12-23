#!/usr/bin/env python3
"""Regenera doc/ops/yt-packaging-lote1.json con descripciones largas + capítulos."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "doc" / "ops" / "yt-packaging-lote1.json"
MD = ROOT / "doc" / "ops" / "yt-packaging-lote1.md"

FOOT = (
    "\n🔗 Contabilizalo: https://contabilizalo.com\n"
    "📥 Formatos y descargas: https://contabilizalo.com/descargas\n"
)


def chapters_block(rows: list[tuple[str, str]]) -> str:
    lines = ["", "⏱️ Capítulos", ""]
    for t, label in rows:
        lines.append(f"{t} {label}")
    return "\n".join(lines) + "\n"


def desc(body: str, ch: list[tuple[str, str]], tags_line: str) -> str:
    return (body.strip() + "\n" + chapters_block(ch) + FOOT + "\n" + tags_line).strip() + "\n"


videos = [
    {
        "videoId": "pDWBtoPf1xY",
        "newTitle": "Cómo poner contraseña a un archivo de Excel",
        "titleEvidence": "YT Search #1: «como poner contraseña a un archivo de excel» (96% Search)",
        "applyTitle": True,
        "newTags": [
            "proteger excel con contraseña",
            "contraseña archivo excel",
            "proteger libro excel",
            "password excel",
            "proteger archivo excel al abrir",
            "desproteger excel",
        ],
        "ch": [
            ("0:00", "Introducción"),
            ("0:12", "Cómo poner la contraseña"),
            ("0:38", "Cómo quitarla y tips"),
        ],
        "body": """Cómo proteger un archivo de Excel con contraseña al abrir el libro — y cómo quitarla cuando ya no la necesites.

Si buscas “poner contraseña a Excel”, “proteger libro” o “password archivo Excel”, este tutorial corto te muestra el flujo completo en la práctica.

En este video aprendes a:
• Proteger el libro para que pida clave al abrirlo
• Abrir un archivo ya protegido
• Desproteger / eliminar la contraseña con seguridad

Ideal para archivos con datos sensibles (nómina, clientes, inventarios) antes de compartirlos por correo o Drive.""",
        "hash": "#Excel #Contraseña #Contabilizalo",
    },
    {
        "videoId": "8t4N5X79jkI",
        "newTitle": "Cómo separar datos de una celda en Excel (texto en columnas)",
        "titleEvidence": "YT Search #1+#2: separar datos de una celda / texto en columnas (84% Search)",
        "applyTitle": True,
        "newTags": [
            "texto en columnas excel",
            "separar texto en columnas",
            "separar datos en excel",
            "texto delimitado excel",
            "dividir celdas excel",
            "datos texto en columnas",
        ],
        "ch": [
            ("0:00", "Introducción"),
            ("0:35", "Abrir Texto en columnas"),
            ("1:30", "Separar por delimitador"),
            ("2:40", "Revisar resultado y tips"),
        ],
        "body": """Cómo usar la herramienta Texto en columnas de Excel para separar textos o datos pegados en una sola celda y dejarlos en columnas distintas.

Muy útil cuando pegaste listados separados por coma, punto y coma, espacio o ancho fijo y necesitas filtrar, ordenar o hacer tablas dinámicas.

En este video verás:
• Dónde está Datos → Texto en columnas
• Separar por delimitadores (coma, espacio, etc.)
• Opción de ancho fijo
• Cómo dejar cada valor listo en su celda

📄 Artículo y práctica:
https://contabilizalo.com/separar-texto-de-una-celda-en-diferentes-columnas-de-excel""",
        "hash": "#Excel #TextoEnColumnas #Contabilizalo",
    },
    {
        "videoId": "Jcfzt_Cw6pw",
        "newTitle": "Plantilla de inventario en Excel gratis (ADMIX)",
        "titleEvidence": "YT Search #1: «plantilla de inventario en excel gratis» (88% Search); desbloquear va en descripción",
        "applyTitle": True,
        "newTags": [
            "plantilla inventarios excel",
            "control de inventarios excel",
            "desbloquear plantilla excel",
            "ADMIX inventarios",
            "inventarios en excel",
            "kardex excel",
        ],
        "ch": [
            ("0:00", "Qué es ADMIX"),
            ("0:25", "Desbloquear la plantilla"),
            ("1:05", "Primeros pasos"),
        ],
        "body": """Cómo desbloquear y empezar a usar la plantilla Excel ADMIX para control de inventarios (entradas, salidas y saldos).

Si descargaste ADMIX y Excel o Windows te bloquea el archivo, aquí ves el paso a paso para habilitarla y comenzar a registrar movimientos.

En el video:
• Qué es ADMIX y para qué sirve
• Cómo desbloquear / habilitar la plantilla
• Primeros pasos para usarla en inventarios

En la práctica también verás cómo desbloquear/habilitar la plantilla si Excel la bloquea al descargar.

📥 Descargar ADMIX:
https://contabilizalo.com/admix""",
        "hash": "#Excel #Inventarios #Contabilizalo",
    },
    {
        "videoId": "KlGfKsz5xGQ",
        "newTitle": "Nómina 2026 Colombia — curso gratis en video",
        "titleEvidence": "YT Search: «nomina», «nomina 2026 colombia», «nomina 2026» (83% Search)",
        "applyTitle": True,
        "newTags": [
            "curso nómina colombia",
            "curso laboral gratis",
            "nómina colombia",
            "ley laboral colombia",
            "devengos nómina",
            "taller de nómina",
        ],
        "ch": [
            ("0:00", "Introducción al curso"),
            ("0:10", "De qué trata la serie"),
            ("0:18", "Cómo seguir los videos"),
        ],
        "body": """Presentación del curso gratis de nómina y derecho laboral colombiano en Contabilizalo.

En la serie veremos temas como: qué constituye salario, devengos, licencias, auxilios, retención en la fuente a trabajadores y liquidaciones básicas — siempre con enfoque práctico para Colombia.

Empieza aquí y continúa con la playlist / índice:
https://contabilizalo.com/curso-nomina-y-laboral-gratis-en-video-online

También te sirve:
• Salario mínimo: https://contabilizalo.com/salario-minimo-colombia
• Formatos de nómina: https://contabilizalo.com/descargas""",
        "hash": "#Nómina #Laboral #Contabilizalo",
    },
    {
        "videoId": "DIeHlsWMZZQ",
        "newTitle": "Cómo desbloquear macros en Excel (riesgo de seguridad)",
        "titleEvidence": "YT Search #1+#2: desbloquear macros / mensaje Microsoft bloqueó ejecución (81% Search)",
        "applyTitle": True,
        "newTags": [
            "riesgo de seguridad excel",
            "desbloquear macros excel",
            "habilitar macros excel",
            "excel archivo bloqueado",
            "macros descargadas internet",
            "desbloquear archivo excel",
        ],
        "ch": [
            ("0:00", "El mensaje Riesgo de seguridad"),
            ("0:45", "Desbloquear en Propiedades"),
            ("2:00", "Habilitar macros"),
            ("3:30", "Cierre y tips"),
        ],
        "body": """Cómo quitar el aviso “Riesgo de seguridad: Microsoft ha bloqueado las macros” cuando abres un Excel descargado de internet.

Windows marca muchos archivos de la red como no seguros; por eso Excel bloquea macros aunque la plantilla sea legítima (por ejemplo formatos de Contabilizalo).

Paso a paso verás:
• Por qué aparece el bloqueo
• Cómo desbloquear el archivo en Propiedades
• Cómo habilitar macros cuando confías en el origen

⚠️ Solo desbloquea archivos de fuentes de confianza.

📥 Plantillas Contabilizalo: https://contabilizalo.com/descargas""",
        "hash": "#Excel #Macros #Contabilizalo",
    },
    {
        "videoId": "c8SmyZrLkHE",
        "newTitle": "Clasificación de las empresas (contabilidad)",
        "titleEvidence": "YT Search: «clasificacion de las empresas» (solo 8% Search → bajo impacto; opcional)",
        "applyTitle": True,
        "newTags": [
            "clasificación de empresas colombia",
            "tipos de empresa",
            "clasificación por tamaño empresa",
            "mipymes colombia",
            "contabilidad básica",
            "curso contabilidad gratis",
        ],
        "ch": [
            ("0:00", "Introducción"),
            ("1:30", "Clasificación por actividad"),
            ("3:00", "Clasificación por tamaño"),
            ("6:00", "Cooperativas y otras formas"),
            ("8:00", "Resumen"),
        ],
        "body": """Cómo se clasifican las empresas: por actividad económica, por tamaño (micro, pequeña, mediana…), por número de propietarios, por ánimo de lucro y otras formas que verás en el video.

Es una base del curso de contabilidad de Contabilizalo: sirve para entender reportes, obligaciones y el lenguaje que usan DIAN, cámaras de comercio y estados financieros.

Al terminar sabrás distinguir criterios de clasificación y por qué importan en la práctica contable y empresarial en Colombia.""",
        "hash": "#Contabilidad #Empresas #Contabilizalo",
    },
    {
        "videoId": "ERObuaQ2fuo",
        "newTitle": "Qué es la cuenta T en contabilidad",
        "titleEvidence": "YT Search: «cuenta t» (pocas vistas Search; título limpio OK)",
        "applyTitle": True,
        "newTags": [
            "cuenta t contabilidad",
            "qué es la cuenta t",
            "esquema cuenta t",
            "ejemplo cuenta t",
            "débito y crédito",
            "debe y haber",
        ],
        "ch": [
            ("0:00", "Qué es la cuenta T"),
            ("0:45", "Elementos: debe y haber"),
            ("1:50", "Ejemplo y cierre"),
        ],
        "body": """Qué es la cuenta T en contabilidad, cómo se dibuja y qué significan el debe (débito) y el haber (crédito).

Si estás empezando contabilidad, la cuenta T es el esquema más simple para entender movimientos antes de pasar al libro diario o al software.

En este video:
• Definición de la cuenta T
• Partes que la conforman
• Cómo se usa para analizar aumentos y disminuciones""",
        "hash": "#Contabilidad #CuentaT #Contabilizalo",
    },
    {
        "videoId": "EPgV5mNoWew",
        "newTitle": "Cómo diligenciar el formulario 300 de IVA DIAN (paso a paso)",
        "titleEvidence": "SIN término Search API pese a 66% Search (umbral/privacidad). Título propuesto = limpieza del actual; aplicar solo si aceptas hipótesis.",
        "applyTitle": False,
        "newTags": [
            "formulario 300 dian",
            "diligenciar formulario iva",
            "cómo llenar formulario 300",
            "iva colombia",
            "formulario iva excel",
            "liquidar iva dian",
        ],
        "ch": [
            ("0:00", "Liquidar IVA — presentación"),
            ("2:00", "Periodos y marco del formulario"),
            ("4:00", "Datos y pestaña detalle"),
            ("8:00", "Ingresos, exclusiones y generados"),
            ("10:00", "Balance de comprobación"),
            ("14:00", "Casillas e IVA generado"),
            ("18:00", "IVA descontable"),
            ("22:00", "Renglones de compras / 71"),
            ("26:00", "Redondeo, firma y cierre"),
        ],
        "body": """Cómo diligenciar el formulario 300 de IVA (DIAN) paso a paso, usando Excel y partiendo de un balance de comprobación y el detalle de operaciones.

Ideal si buscas “cómo llenar el formulario 300”, “liquidar IVA Colombia” o un ejemplo claro con renglones y redondeos.

En el recorrido verás:
• Periodos y estructura del formulario
• Ingresos gravados, exclusiones y devoluciones
• IVA generado vs IVA descontable
• Compras a distintas tarifas
• Redondeos y revisión final

📄 Guía en el sitio:
https://contabilizalo.com/como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso

Nota: verifica siempre la versión vigente del formulario y las tarifas del periodo en la DIAN.""",
        "hash": "#IVA #DIAN #Formulario300 #Contabilizalo",
    },
    {
        "videoId": "0zlGzKh-SD0",
        "newTitle": "Qué son las sociedades comerciales en Colombia",
        "titleEvidence": "YT Search: «sociedades comerciales en colombia»",
        "applyTitle": True,
        "newTags": [
            "sociedades comerciales",
            "sociedades mercantiles",
            "tipos de sociedad",
            "sociedad de capital",
            "sociedad por acciones simplificada",
            "SAS colombia",
        ],
        "ch": [
            ("0:00", "Introducción"),
            ("1:30", "Tipos y panorama"),
            ("3:00", "Constitución de una sociedad"),
            ("4:30", "Socios y estructuras"),
            ("7:30", "Beneficios de la SAS"),
            ("9:00", "Formales e informales"),
            ("10:30", "Cierre"),
        ],
        "body": """Qué son las sociedades comerciales (mercantiles): diferencia entre sociedades de capital y de personas, constitución, número de socios y causales de liquidación — en lenguaje claro.

También tocamos formas frecuentes en Colombia (incluida la SAS) y por qué la formalidad importa frente a negocios informales.

Pensado para estudiantes de contabilidad y para quienes están creando empresa.""",
        "hash": "#Contabilidad #Sociedades #Contabilizalo",
    },
    {
        "videoId": "EPcdRqyKivg",
        "newTitle": "Integrar HTML con Excel (Script Lab) — Excel con superpoderes",
        "titleEvidence": "SIN término Search API (44% Search). No retitular hasta tener query.",
        "applyTitle": False,
        "newTags": [
            "html con excel",
            "script lab excel",
            "excel html css",
            "integrar html excel",
            "excel avanzado",
            "office add-ins",
        ],
        "ch": [
            ("0:00", "Introducción al vivo"),
            ("8:00", "Primeros pasos con Script Lab"),
            ("20:00", "HTML básico dentro de Excel"),
            ("35:00", "CSS e interfaz"),
            ("50:00", "Ejemplos prácticos"),
            ("1:00:00", "Tips y preguntas"),
            ("1:05:00", "Cierre"),
        ],
        "body": """Clase en vivo: cómo integrar HTML y CSS con Excel usando Script Lab para crear interfaces y contenido que interactúa con los datos del libro.

Si Excel se te queda corto para pantallas o prototipos, esta sesión muestra el camino para combinar la hoja de cálculo con web básica.

Recorrido aproximado:
• Qué es Script Lab y cómo instalarlo/usarlo
• HTML/CSS aplicado al entorno de Excel
• Ideas prácticas y ejemplos
• Tips de la sesión en vivo

🔗 Contabilizalo y más Excel: https://contabilizalo.com""",
        "hash": "#Excel #HTML #ScriptLab #Contabilizalo",
    },
    {
        "videoId": "QRnzxWO6uok",
        "newTitle": "Curso de contabilidad gratis desde cero",
        "titleEvidence": "YT Search: «curso contabilidad» / «curso de contabilidad desde cero»",
        "applyTitle": True,
        "newTags": [
            "curso de contabilidad gratis",
            "aprender contabilidad",
            "contabilidad básica",
            "curso contabilidad online",
            "contabilidad colombia",
            "taller de contabilidad",
        ],
        "ch": [
            ("0:00", "Bienvenida al curso"),
            ("0:35", "Qué vas a aprender"),
            ("1:15", "Cómo seguir la serie"),
        ],
        "body": """Presentación del curso gratis de contabilidad de Contabilizalo: videos claros para aprender desde cero.

La ruta típica en el canal incluye: cuenta T, cuentas contables, clasificación de empresas, sociedades, asientos y temas tributarios/laborales.

Si llegaste buscando “curso de contabilidad gratis” o “aprender contabilidad online”, empieza aquí y continúa con los siguientes números de la serie en el canal.""",
        "hash": "#Contabilidad #CursoGratis #Contabilizalo",
    },
    {
        "videoId": "1VFhL052RzI",
        "newTitle": "Qué pagos constituyen salario según la ley (Colombia)",
        "titleEvidence": "SIN término Search API (4% Search). Bajo impacto; no priorizar retítulo.",
        "applyTitle": False,
        "newTags": [
            "qué constituye salario",
            "pagos salariales colombia",
            "salario según la ley",
            "nómina colombia",
            "factor prestacional",
            "ley laboral colombia",
        ],
        "ch": [
            ("0:00", "Qué es salario para la ley"),
            ("1:30", "Pagos que sí constituyen salario"),
            ("3:30", "Matices y pagos especiales"),
            ("5:30", "Por qué importa en nómina"),
            ("6:30", "Cierre"),
        ],
        "body": """Qué pagos constituyen salario según la ley laboral en Colombia y por qué es clave para liquidar nómina, prestaciones, seguridad social y retenciones.

Entender el factor salarial evita errores al clasificar bonos, auxilios y pagos no salariales.

Complementa con:
• Curso nómina: https://contabilizalo.com/curso-nomina-y-laboral-gratis-en-video-online
• Salario mínimo: https://contabilizalo.com/salario-minimo-colombia
• Formatos: https://contabilizalo.com/descargas

Verifica siempre la norma vigente y tu caso particular (puede haber matices según el pago).""",
        "hash": "#Nómina #Laboral #Salario #Contabilizalo",
    },
    {
        "videoId": "p7v6RjcSKQs",
        "newTitle": "Quiénes deben aplicar NIIF en Colombia (grupos 1, 2 y 3)",
        "titleEvidence": "SIN término Search API. Mantener título actual hasta tener query.",
        "applyTitle": False,
        "newTags": [
            "niif colombia",
            "quiénes aplican niif",
            "grupos niif 1 2 3",
            "niif para pymes",
            "normas internacionales contabilidad",
            "contabilidad colombia",
        ],
        "ch": [
            ("0:00", "Introducción NIIF en Colombia"),
            ("3:00", "Marco general"),
            ("8:00", "Criterios de clasificación"),
            ("12:00", "Grupo 1"),
            ("15:00", "Grupo 2"),
            ("17:00", "Grupo 3 / PYMES"),
            ("20:00", "Cómo ubicar tu grupo"),
            ("23:00", "Cierre"),
        ],
        "body": """Quiénes deben aplicar NIIF en Colombia y cómo se dividen los grupos 1, 2 y 3: criterios para saber en qué grupo estás y qué marco te aplica.

Si buscas “NIIF Colombia”, “grupos NIIF” o “NIIF para PYMES”, este video ordena el panorama sin jerga innecesaria.

Verás:
• Por qué existen grupos
• Diferencias generales entre 1, 2 y 3
• Pistas prácticas para clasificar la entidad

Nota: la clasificación puede depender de normas y decretos vigentes; confirma con tu contador el grupo exacto.""",
        "hash": "#NIIF #Contabilidad #Contabilizalo",
    },
    {
        "videoId": "qyS7R_yhV1Q",
        "newTitle": "Provisión de cartera: qué es y tipos (contabilidad)",
        "titleEvidence": "SIN término Search API pese a 81% Search. No retitular a ciegas; limpia numeración «61-» solo con OK tuyo.",
        "applyTitle": False,
        "newTags": [
            "provisión de cartera",
            "tipos de provisión de cartera",
            "deterioro de cartera",
            "cuentas por cobrar",
            "contabilidad cartera",
            "provisiones contables",
        ],
        "ch": [
            ("0:00", "Cuentas por cobrar y riesgo"),
            ("1:30", "Cuenta de provisión"),
            ("3:00", "Métodos y porcentajes"),
            ("6:00", "Ejemplo de cálculo"),
            ("8:00", "Cierre"),
        ],
        "body": """Qué es la provisión de cartera (deterioro de cuentas por cobrar), por qué se reconoce y qué enfoques/tipos se usan en la práctica contable.

Incluye la lógica de la cuenta de provisión, criterios porcentuales y un ejemplo de cálculo para aterrizar el asiento.

Útil para estudiantes y para contabilidades de pymes con clientes a crédito.""",
        "hash": "#Contabilidad #Cartera #Provisión #Contabilizalo",
    },
    {
        "videoId": "WRcYWbKafTg",
        "newTitle": "Cuentas contables: qué son y cómo se clasifican",
        "titleEvidence": "SIN término Search API (2% Search). Bajo impacto.",
        "applyTitle": False,
        "newTags": [
            "cuentas contables",
            "qué son las cuentas contables",
            "clasificación cuentas contables",
            "plan de cuentas",
            "PUC colombia",
            "contabilidad básica",
        ],
        "ch": [
            ("0:00", "Qué es una cuenta contable"),
            ("1:30", "Clases del plan de cuentas"),
            ("4:30", "Activo, pasivo y patrimonio"),
            ("7:30", "Ingresos y gastos"),
            ("10:30", "Subcuentas y estructura"),
            ("13:00", "Cierre"),
        ],
        "body": """Qué son las cuentas contables y cómo se clasifican dentro del plan de cuentas: la base para entender asientos, balances y el lenguaje del PUC.

En el video:
• Definición de cuenta contable
• Clases / estructura del plan
• Activo, pasivo, patrimonio, ingresos y gastos
• Nivel de cuenta y subcuenta

Parte del curso Contabilizalo — combina bien con el video de la cuenta T.""",
        "hash": "#Contabilidad #CuentasContables #Contabilizalo",
    },
]

pack_videos = []
for v in videos:
    pack_videos.append(
        {
            "videoId": v["videoId"],
            "newTitle": v["newTitle"],
            "applyTitle": bool(v.get("applyTitle", False)),
            "titleEvidence": v.get("titleEvidence") or "",
            "newTags": v["newTags"],
            "chapters": [{"t": t, "label": lab} for t, lab in v["ch"]],
            "newDescription": desc(v["body"], v["ch"], v["hash"]),
        }
    )

pack = {
    "version": 3,
    "channel": "UCHsu6s6tHBJFhtmYzKgnEFg",
    "note": (
        "Lote 1 v3 — títulos alineados a YT Search terms (90d) donde hay evidencia. "
        "applyTitle=false → no cambiar título por API (sí se puede aplicar desc/tags). "
        "Base: doc/ops/report-youtube-search-terms-latest.md"
    ),
    "videos": pack_videos,
}
OUT.write_text(json.dumps(pack, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

# Markdown review
rows = []
for i, v in enumerate(pack_videos, 1):
    flag = "SÍ" if v["applyTitle"] else "NO"
    rows.append(
        f"| {i} | `{v['videoId']}` | {flag} | {v['newTitle']} | {v.get('titleEvidence','')} |"
    )

MD.write_text(
    f"""# YouTube packaging — lote 1 (v3, con base Search)

Descripciones largas + capítulos. **Títulos** solo donde hay evidencia de YT Search (90d).  
Evidencia: [`report-youtube-search-terms-latest.md`](./report-youtube-search-terms-latest.md)  
JSON: [`yt-packaging-lote1.json`](./yt-packaging-lote1.json)

## Aplicar por API

```powershell
# Dry-run
python scripts/metrics/youtube_update_packaging.py

# Solo títulos con applyTitle=true + desc/tags/capítulos
python scripts/metrics/youtube_update_packaging.py --apply

# Forzar también títulos sin evidencia (no recomendado)
python scripts/metrics/youtube_update_packaging.py --apply --force-titles
```

## Matriz título (evidencia Search)

| # | ID | ¿Cambiar título? | Título propuesto | Evidencia |
| ---: | --- | --- | --- | --- |
{chr(10).join(rows)}

## Notas

- `applyTitle=NO`: se puede actualizar descripción/capítulos/tags **sin** retitular.
- Form 300 / provisión tienen alto % Search pero la API no devolvió términos (umbral) → no retitular a ciegas.
- Capítulos HTML/NIIF son aproximados por bloques.
""",
    encoding="utf-8",
)
print(f"Wrote {OUT}")
print(f"Wrote {MD}")
for v in pack_videos:
    print(v["videoId"], len(v["newDescription"]), "chars,", len(v["chapters"]), "ch")
