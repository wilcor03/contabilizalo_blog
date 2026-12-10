# -*- coding: utf-8 -*-
"""
RUES + anexos v2: PDF oficiales rellenables → /downloads, artículos hub Descargas,
catálogo y aviso en artículos Emprendimiento históricos.

Fuente v2 (rellenables AcroForm, Cámara de Comercio de Medellín — formato RUES unificado):
- Formulario RUES
- Anexo 1 establecimiento
- Anexo otras entidades

Ejecutar: python scripts/build-rues-formats-v2.py
"""
from __future__ import annotations

import json
import re
import shutil
from datetime import datetime
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
TMP = ROOT / "public" / "downloads" / "_tmp_rues"
OUT = ROOT / "public" / "downloads"
POSTS = ROOT / "public" / "data" / "posts.json"
CATALOG = ROOT / "lib" / "downloadsCatalog.ts"
DOCS = ROOT / "doc" / "formatos"

YEAR = datetime.now().year
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# v1 históricos (emprendimiento)
V1_RUES = "/media/uploads/files/1/MGQsytSDYg2wFIhmBf3INa8ei2yiROhVXkECOvRbQxI67loRC80M6ZGAq1fr.pdf"
V1_EST = "/media/uploads/files/1/pf4te52bcqQ0YxU4xOH4GdJBgNztAjQC2bZ8cmtCiWy388UMEBCiWMZo9yBz.pdf"
V1_OTRAS = "/media/uploads/files/1/2QjcseLPKsI26AkIogjQ4rx18W4EGww84MPsUVNIWWOSoBNOj3dUsKoSVqbW.pdf"

SPECS = [
    {
        "id": "formulario-rues",
        "postSlug": "formulario-rues-editable-pdf",
        "v2_name": "ConTabilizalo_FORMULARIO_RUES_V2.pdf",
        "src": TMP / "rues-medellin.pdf",
        "v1": V1_RUES,
        "label": "Formulario RUES editable PDF",
        "linkTitle": "Descargar formulario RUES editable PDF gratis",
        "search": "formulario rues editable pdf registro mercantil confecamaras matricula",
        "articleTitle": f"Formulario RUES editable PDF (paso a paso) {YEAR}",
        "seoTitle": f"Formulario RUES editable PDF gratis {YEAR}",
        "seoDesc": (
            f"Descarga el formulario RUES editable {YEAR}: PDF rellenable para matrícula "
            "o renovación mercantil. Guía paso a paso para diligenciarlo."
        )[:160],
        "keywords": [
            "formulario rues editable",
            "descargar formulario rues pdf",
            "rues registro mercantil",
            f"formulario rues {YEAR}",
        ],
        "old_slug": "diligenciar-el-rues-paso-a-paso",
        "min_fields": 100,
    },
    {
        "id": "anexo-rues-establecimiento",
        "postSlug": "anexo-rues-establecimiento-comercio-editable",
        "v2_name": "ConTabilizalo_ANEXO_RUES_ESTABLECIMIENTO_V2.pdf",
        "src": TMP / "anexo1-medellin.pdf",
        "v1": V1_EST,
        "label": "Anexo RUES establecimiento de comercio editable",
        "linkTitle": "Descargar anexo RUES establecimiento de comercio editable",
        "search": "anexo rues establecimiento comercio sucursal agencia editable pdf",
        "articleTitle": f"Anexo RUES establecimiento de comercio editable {YEAR}",
        "seoTitle": f"Anexo RUES establecimiento editable PDF {YEAR}",
        "seoDesc": (
            f"Descarga el Anexo 1 RUES editable {YEAR} para matrícula o renovación de "
            "establecimiento de comercio, sucursal o agencia. Guía de diligenciamiento."
        )[:160],
        "keywords": [
            "anexo rues establecimiento",
            "formulario establecimiento de comercio",
            "rues sucursal agencia",
            f"anexo 1 rues {YEAR}",
        ],
        "old_slug": "diligenciamiento-del-rues-para-establecimiento-de-comercio",
        "min_fields": 50,
    },
    {
        "id": "anexo-otras-entidades",
        "postSlug": "anexo-otras-entidades-rues-editable",
        "v2_name": "ConTabilizalo_ANEXO_OTRAS_ENTIDADES_V2.pdf",
        "src": TMP / "otras-entidades.pdf",
        "v1": V1_OTRAS,
        "label": "Anexo otras entidades RUES editable",
        "linkTitle": "Descargar anexo otras entidades cámara de comercio editable",
        "search": "anexo otras entidades rues camara de comercio rut ica editable",
        "articleTitle": f"Anexo otras entidades (RUES) editable PDF {YEAR}",
        "seoTitle": f"Anexo otras entidades RUES editable {YEAR}",
        "seoDesc": (
            f"Descarga el anexo otras entidades editable {YEAR}: complemento del RUES "
            "para canalizar datos a DIAN / ICA según tu cámara. Guía paso a paso."
        )[:160],
        "keywords": [
            "anexo otras entidades",
            "formulario otras entidades camara de comercio",
            "rues dian ica",
            f"anexo otras entidades {YEAR}",
        ],
        "old_slug": "diligenciar-formulario-otras-entidades",
        "min_fields": 30,
    },
]


def assert_fillable(path: Path, min_fields: int) -> int:
    r = PdfReader(str(path))
    n = len(r.get_fields() or {})
    if n < min_fields:
        raise SystemExit(f"{path.name}: solo {n} campos AcroForm (mínimo {min_fields})")
    return n


def copy_v2(spec: dict) -> Path:
    src: Path = spec["src"]
    if not src.exists():
        raise SystemExit(f"Falta fuente {src}. Descarga previa a public/downloads/_tmp_rues/")
    fields = assert_fillable(src, spec["min_fields"])
    dest = OUT / spec["v2_name"]
    OUT.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dest)
    print(f"v2 {spec['v2_name']} fields={fields} size={dest.stat().st_size}")
    return dest


def body_rues() -> str:
    return f"""
<p>Si buscas <strong>descargar el formulario RUES editable</strong> para matrícula o renovación mercantil en Colombia, aquí tienes el <strong>PDF rellenable v2.0</strong> (campos para llenar en el computador) y la guía paso a paso.</p>
<p><em>Actualizado {YEAR}.</em> El RUES (Registro Único Empresarial y Social) es el formulario unificado de las cámaras de comercio / Confecámaras.</p>
<p><strong>Aviso:</strong> este archivo es una republicación del formato oficial con campos editables para practicar o radicar cuando tu cámara lo permita en PDF. <strong>Confirma siempre</strong> en la cámara de tu municipio: muchos trámites ya son 100&nbsp;% virtuales y el anexo o la versión pueden variar. No admite tachones; imprime limpio si debes firmar a mano.</p>
<p>También en <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. La v1.0 clásica (2014) queda en el modal por si la necesitabas.</p>
<h2>Qué es el formulario RUES</h2>
<p>Sirve para <strong>matrícula, renovación, traslado de domicilio o ajuste de información financiera</strong> del registro mercantil (persona natural o jurídica), entidades sin ánimo de lucro y otros registros que administran las cámaras.</p>
<h2>Cómo diligenciarlo paso a paso</h2>
<ol>
<li><strong>Descarga la v2.0</strong> y ábrela en Adobe Reader, Edge o un lector que respete campos de formulario.</li>
<li>En la hoja 1 marca el <strong>tipo de trámite</strong> (matrícula / renovación / traslado / ajuste) y el registro que aplica (mercantil, ESAL, proponentes, etc.).</li>
<li>Completa <strong>identificación</strong>: razón social o nombres, NIT o documento, DV, género si aplica.</li>
<li>Llena <strong>dirección comercial y de notificación</strong>, teléfonos, correo y municipio (códigos DIVIPOLA / DANE cuando te los pidan).</li>
<li>Indica <strong>actividad económica CIIU</strong> principal (y secundarias si aplica) y describe la actividad en el espacio indicado.</li>
<li>Diligencia <strong>información financiera</strong> y activos según instrucciones del formulario (sin decimales cuando así lo indique).</li>
<li>Si tienes establecimiento de comercio, usa además el <a href="/anexo-rues-establecimiento-comercio-editable">Anexo 1 establecimiento</a>.</li>
<li>Para canalizar datos a DIAN u otras entidades, revisa el <a href="/anexo-otras-entidades-rues-editable">anexo otras entidades</a> de tu cámara.</li>
<li>Revisa que no queden campos obligatorios vacíos, <strong>guarda el PDF</strong>, imprime si debes firmar y radica según el canal de tu cámara.</li>
</ol>
<h2>Consejos para que te acepten el trámite</h2>
<ul>
<li>Usa letra clara; en PDF editable evita dejar campos a medias.</li>
<li>El nombre comercial y el CIIU deben coincidir con lo que harás realmente.</li>
<li>Si ya existe matrícula, ten a mano el número y el año a renovar.</li>
<li>Consulta si tu cámara exige anexos locales (grupo étnico, activos Decreto 045, etc.).</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Este PDF reemplaza el trámite virtual?</h3>
<p>No. Si tu cámara ofrece matrícula o renovación en línea, úsala. El PDF sirve cuando el canal lo pide o para preparar la información.</p>
<h3>¿Sirve en cualquier ciudad?</h3>
<p>El formulario RUES es unificado a nivel nacional, pero <strong>cada cámara</strong> puede pedir anexos propios y validar jurisdicción. Verifica en la página de tu cámara o en <a href="https://www.rues.org.co/" rel="noopener noreferrer" target="_blank">rues.org.co</a>.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> de este artículo o en <a href="/descargas">/descargas</a> → elige <strong>v2.0</strong>.</p>
<h2>Descarga el formulario RUES editable</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> (recomendada) y guarda el archivo. Más formatos en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()


def body_establecimiento() -> str:
    return f"""
<p>Descarga el <strong>Anexo 1 del RUES editable</strong> para <strong>matrícula o renovación de establecimiento de comercio, sucursal o agencia</strong>. PDF rellenable v2.0 con guía paso a paso.</p>
<p><em>Actualizado {YEAR}.</em></p>
<p><strong>Aviso:</strong> republicación del anexo oficial con campos editables. Confirma la versión vigente en tu cámara de comercio; la jurisdicción y los anexos locales pueden cambiar. No reemplaza el formulario RUES principal.</p>
<p>Empieza por el <a href="/formulario-rues-editable-pdf">formulario RUES editable</a>. También en <a href="/descargas">/descargas</a>.</p>
<h2>Cuándo usar este anexo</h2>
<p>Cuando matriculas o renuevas un <strong>establecimiento de comercio</strong> (local, punto de venta), una <strong>sucursal</strong> o una <strong>agencia</strong>, además del RUES del comerciante o de la sociedad.</p>
<h2>Cómo diligenciarlo paso a paso</h2>
<ol>
<li>Descarga la <strong>v2.0</strong> y ábrela en un lector con soporte de formularios PDF.</li>
<li>Marca si el trámite es de <strong>establecimiento / sucursal / agencia</strong> y si es <strong>matrícula o renovación</strong> (número de matrícula y año si renuevas).</li>
<li>Completa <strong>nombre del establecimiento</strong>, dirección comercial, código postal, barrio, teléfonos, municipio, departamento y correo.</li>
<li>Indica tipo de ubicación (local, oficina, fábrica, vivienda, etc.) y, si aplica, datos de notificación judicial.</li>
<li>Registra <strong>número de trabajadores</strong> y <strong>activos vinculados</strong> al establecimiento (en pesos, sin decimales si el formato lo pide).</li>
<li>Clasifica la <strong>actividad económica CIIU</strong> (principal y hasta tres secundarias) y describe la actividad (máx. caracteres del formulario).</li>
<li>Marca si el propietario es único, sociedad de hecho o copropietario, y si el local es propio o ajeno.</li>
<li>Diligencia los datos del <strong>propietario</strong> (nombre, identificación, matrícula mercantil y cámara).</li>
<li>Guarda, imprime si debes firmar y anexa el PDF al radicado junto con el RUES.</li>
</ol>
<h2>Códigos de municipio (DANE / DIVIPOLA)</h2>
<p>Si el formulario pide código de municipio, usa la tabla oficial <strong>DIVIPOLA</strong> del DANE (no inventes códigos). La versión clásica de Contabilizalo incluía un listado de referencia; siempre valida contra DANE antes de radicar.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Puedo radicar solo este anexo?</h3>
<p>No: normalmente acompaña al <a href="/formulario-rues-editable-pdf">formulario RUES</a> del comerciante o sociedad propietaria.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong>.</p>
<h2>Descarga el anexo editable</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Si tu cámara canaliza RUT/ICA, revisa también el <a href="/anexo-otras-entidades-rues-editable">anexo otras entidades</a>.</p>
""".strip()


def body_otras() -> str:
    return f"""
<p>Descarga el <strong>anexo otras entidades editable</strong> (complemento del RUES) para canalizar información hacia la <strong>DIAN</strong> (RUT) y, según convenio de tu cámara, hacia secretarías de hacienda (ICA) u otras entidades.</p>
<p><em>Actualizado {YEAR}.</em></p>
<p><strong>Aviso importante:</strong> el PDF v2.0 se basa en el anexo publicado por la <strong>Cámara de Comercio de Medellín</strong> (campos rellenables). <strong>Otras cámaras</strong> usan formatos propios o el mismo convenio con textos distintos. Úsalo como guía y descarga siempre el anexo oficial de <em>tu</em> cámara antes de radicar.</p>
<p>Ve el <a href="/formulario-rues-editable-pdf">formulario RUES</a> y el hub <a href="/descargas">/descargas</a>.</p>
<h2>Para qué sirve</h2>
<p>Completa datos que el RUES no trae y que otras entidades necesitan: inscripción o actualización de <strong>RUT</strong>, actividad CIIU, datos del contador (si aplica) y autorizaciones de industria y comercio cuando el convenio lo permita.</p>
<h2>Cómo diligenciarlo paso a paso</h2>
<ol>
<li>Confirma en tu cámara si este anexo aplica a tu trámite (matrícula, renovación, ESAL, etc.).</li>
<li>Descarga la <strong>v2.0</strong> o el PDF oficial de tu jurisdicción.</li>
<li>Marca si es <strong>inscripción RUT por primera vez</strong> o <strong>actualización</strong>.</li>
<li>Escribe el <strong>nombre</strong> (persona natural o jurídica). El NIT solo si actualizas RUT; incluye DV.</li>
<li>Indica el <strong>nombre del establecimiento</strong> (si aplica) y el <strong>CIIU</strong> principal.</li>
<li>Si eres persona jurídica, ESAL o estás obligado, completa <strong>datos del contador</strong> (documento, tarjeta profesional, NIT de la firma).</li>
<li>Responde las autorizaciones de <strong>industria y comercio / avisos</strong> y el promedio de ingresos si el formato lo solicita (en Medellín y municipios en convenio).</li>
<li>Firma certificando veracidad, guarda el PDF y adjúntalo al radicado.</li>
</ol>
<h2>Errores frecuentes</h2>
<ul>
<li>Usar el anexo de otra ciudad sin revisar el de tu cámara.</li>
<li>Dejar el promedio de ingresos en cero cuando el convenio exige base &gt; 0 para inscripción ICA en línea.</li>
<li>Olvidar que el RUT definitivo se gestiona ante la <strong>DIAN</strong>; este anexo no reemplaza MUISCA.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve fuera de Medellín?</h3>
<p>Como referencia de campos, sí; como formulario a radicar, <strong>solo si tu cámara publica el mismo anexo</strong>. Si no, descarga el de tu cámara.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong>.</p>
<h2>Descarga el anexo editable</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Continúa con el <a href="/formulario-rues-editable-pdf">RUES</a> y, si aplica, el <a href="/anexo-rues-establecimiento-comercio-editable">anexo de establecimiento</a>.</p>
""".strip()


BODIES = {
    "formulario-rues": body_rues,
    "anexo-rues-establecimiento": body_establecimiento,
    "anexo-otras-entidades": body_otras,
}


def catalog_block(spec: dict) -> str:
    v2 = f"/downloads/{spec['v2_name']}"
    return f"""  {{
    id: '{spec["id"]}',
    postSlug: '{spec["postSlug"]}',
    articleTitle: '{spec["articleTitle"].replace("'", "\\'")}',
    fileUrl: '{spec["v1"]}',
    label: '{spec["label"].replace("'", "\\'")}',
    linkTitle: '{spec["linkTitle"].replace("'", "\\'")}',
    search: '{spec["search"]}',
    hubSection: 'plantillas',
    versions: [
      {{
        id: '{spec["id"]}-v2',
        version: '2.0',
        label: 'PDF editable vigente',
        description:
          'Formulario oficial republicado con campos rellenables. Confirma siempre la versión en tu cámara de comercio.',
        fileUrl: '{v2}',
        fileType: 'pdf',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: '{spec["linkTitle"].replace("'", "\\'")} v2.0',
      }},
      {{
        id: '{spec["id"]}-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo (campos editables antiguos). Preferir v2.0.',
        fileUrl: '{spec["v1"]}',
        fileType: 'pdf',
        linkTitle: '{spec["linkTitle"].replace("'", "\\'")} versión 1.0',
      }},
    ],
  }},
"""


def upsert_catalog(specs: list[dict]) -> None:
    text = CATALOG.read_text(encoding="utf-8")
    for spec in specs:
        # remove existing block by id if present
        text = re.sub(
            rf"  \{{\n    id: '{re.escape(spec['id'])}',[\s\S]*?\n  \}},\n",
            "",
            text,
            count=1,
        )
    # insert after opening of DOWNLOADS_CATALOG array (after admix block end is better for SEO: near top)
    # Place right after `export const DOWNLOADS_CATALOG... = [` 
    blocks = "".join(catalog_block(s) for s in specs)
    # Al final del catálogo (menor relevancia en /descargas)
    closing = "] as const;"
    if closing not in text:
        raise SystemExit("No se encontró cierre DOWNLOADS_CATALOG")
    text = text.replace(closing, blocks + closing, 1)
    CATALOG.write_text(text, encoding="utf-8")
    print("catalog ok")


def upsert_posts(specs: list[dict]) -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    by_slug = {(p.get("slug") or {}).get("current"): p for p in posts}
    author = next(p["author"] for p in posts if p.get("author"))
    cat = next(
        p["category"]
        for p in posts
        if ((p.get("category") or {}).get("slug") or {}).get("current") == "descargas"
    )
    # Preferir covers semánticos (scripts/generate-featured-covers.py); fallback genérico.
    featured_url = "/media/images/86d50748cdc671a81f57ac8fd7c16c81.jpg"
    max_legacy = max((p.get("legacyId") or 0) for p in posts)

    for spec in specs:
        body = BODIES[spec["id"]]()
        slug = spec["postSlug"]
        existing = by_slug.get(slug)
        dl = {
            "_key": f"{slug}-dl0",
            "_type": "downloadableFile",
            "title": spec["label"],
            "fileUrl": spec["v1"],
            "fileType": "pdf",
            "downloads": 0,
        }
        if existing:
            existing["title"] = spec["articleTitle"]
            existing["seoTitle"] = spec["seoTitle"][:60]
            existing["seoDescription"] = spec["seoDesc"][:160]
            existing["seoKeywords"] = spec["keywords"]
            existing["bodyHtml"] = body
            existing["category"] = cat
            existing["status"] = "publish"
            existing["_updatedAt"] = NOW
            existing["downloadableFiles"] = [dl]
            print("updated post", slug)
        else:
            max_legacy += 1
            post = {
                "_id": f"post-{max_legacy}",
                "_type": "post",
                "legacyId": max_legacy,
                "title": spec["articleTitle"],
                "slug": {"_type": "slug", "current": slug},
                "status": "publish",
                "publishedAt": NOW,
                "_updatedAt": NOW,
                "seoTitle": spec["seoTitle"][:60],
                "seoDescription": spec["seoDesc"][:160],
                "seoKeywords": spec["keywords"],
                "category": cat,
                "author": author,
                "featuredImage": {
                    "_type": "image",
                    "url": featured_url,
                    "alt": spec["articleTitle"],
                },
                "bodyHtml": body,
                "downloadableFiles": [dl],
                "videos": [],
                "relatedPosts": [],
            }
            posts.append(post)
            by_slug[slug] = post
            print("created post", slug, max_legacy)

        # Soft update old emprendimiento article
        old = by_slug.get(spec["old_slug"])
        if old:
            notice = (
                f'<p><strong>Actualización {YEAR}:</strong> la versión editable vigente del formato '
                f'está en el hub Descargas: '
                f'<a href="/{slug}" title="{spec["linkTitle"]}">{spec["label"]} v2.0</a>. '
                f'Ahí encuentras la guía paso a paso y la descarga recomendada.</p>\n'
            )
            body_old = old.get("bodyHtml") or ""
            if f"/{slug}" not in body_old[:800]:
                old["bodyHtml"] = notice + body_old
                old["_updatedAt"] = NOW
                print("linked old", spec["old_slug"], "→", slug)

    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("posts ok")


def write_docs(specs: list[dict]) -> None:
    DOCS.mkdir(parents=True, exist_ok=True)
    for spec in specs:
        path = DOCS / f"{spec['id']}.md"
        path.write_text(
            f"""# Formato: `{spec["id"]}`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `{spec["id"]}` |
| Label UI | {spec["label"]} |
| Artículo slug | `{spec["postSlug"]}` |
| Intención SEO | {spec["linkTitle"]} |
| Prioridad | alta |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `{spec["v1"]}` | Histórico Contabilizalo (2014, AcroForm) |
| 2.0 | `/downloads/{spec["v2_name"]}` | Oficial rellenable (fuente CC Medellín / RUES unificado) |

## Propósito

- Emprendedores y contadores que necesitan el PDF editable para matrícula/renovación.
- **No** sustituye el canal virtual de cada cámara ni el RUT DIAN (MUISCA).

## Normativa / referencias

| Tema | Fuente | Fecha revisión |
| --- | --- | --- |
| Formulario RUES unificado | Confecámaras / Cámaras de Comercio | {YEAR}-12-09 |
| Republicación v2 | CC Medellín (PDF con campos) | {YEAR}-12-09 |

## Disclaimer

Verificar siempre la versión y anexos en la cámara de la jurisdicción del domicilio.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | {YEAR}-12-09 | PDF oficial rellenable + artículo hub |
| 1.0 | ~2014 | Editable histórico en media |
""",
            encoding="utf-8",
        )
    changelog = DOCS / "CHANGELOG.md"
    entry = f"""## {YEAR}-12-09

### RUES + anexos → v2.0 (PDF editables)

- `formulario-rues`, `anexo-rues-establecimiento`, `anexo-otras-entidades`.
- Fuente: PDF oficiales con AcroForm (CC Medellín / RUES unificado).
- Artículos hub Descargas + cards en `/descargas`; aviso en posts Emprendimiento antiguos.
- Script: `scripts/build-rues-formats-v2.py`.

"""
    if changelog.exists():
        text = changelog.read_text(encoding="utf-8")
        if "RUES + anexos → v2.0" not in text:
            # insert after first heading block
            text = text.replace("# Changelog de formatos descargables\n\nRegistro cronológico. Entradas más recientes arriba.\n\n", 
                                "# Changelog de formatos descargables\n\nRegistro cronológico. Entradas más recientes arriba.\n\n" + entry, 1)
            changelog.write_text(text, encoding="utf-8")
    pendientes = DOCS / "pendientes.md"
    if pendientes.exists():
        p = pendientes.read_text(encoding="utf-8")
        p = p.replace(
            "## PDFs editables (emprendimiento / RUES) — cola SEO «descargar formato … editable»",
            "## PDFs editables (emprendimiento / RUES) — ✅ hecho 2026-12-09 (v2 en hub)\n\n"
            "Cola original (referencia). Detalle en fichas `formulario-rues.md`, etc.\n\n"
            "### Archivo — cola histórica «descargar formato … editable»",
            1,
        )
        pendientes.write_text(p, encoding="utf-8")
    print("docs ok")


def main() -> None:
    for spec in SPECS:
        copy_v2(spec)
    upsert_catalog(SPECS)
    upsert_posts(SPECS)
    write_docs(SPECS)
    # cleanup tmp optional — keep for audit
    print("done")


if __name__ == "__main__":
    main()
