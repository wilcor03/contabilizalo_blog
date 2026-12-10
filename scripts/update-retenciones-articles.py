# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
YEAR = datetime.now().year
now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
AG = YEAR - 1

ARTICLES = {
    "formato-certificado-retencion-en-la-fuente-excel": {
        "title": f"Formato certificado de retención en la fuente (Excel) {YEAR}",
        "seoTitle": f"Certificado retención en la fuente Excel {YEAR}",
        "seoDescription": (
            f"Certificado de retención Excel {YEAR}: agente retenedor, base, tarifa "
            "y valor (art. 381 ET). Plantilla de apoyo; no es Formulario 220."
        )[:160],
        "seoKeywords": [
            "certificado retencion en la fuente",
            "certificado retefuente excel",
            "formato certificado retencion",
            f"certificado retención {YEAR}",
        ],
        "body": f"""
<p>Descarga el <strong>certificado de retención en la fuente en Excel</strong> v2.0: plantilla de apoyo con datos del <strong>agente retenedor</strong>, del <strong>sujeto pasivo</strong> y el detalle de concepto, base, tarifa y valor retenido.</p>
<p><em>Actualizado para {YEAR} (año gravable típico del certificado: {AG}).</em></p>
<p><strong>Aviso:</strong> orientado al art. <strong>381 del Estatuto Tributario</strong> (conceptos distintos a relación laboral). Para salarios usa el <strong>Formulario 220</strong> DIAN. No sustituye software ni la declaración de retenciones.</p>
<p>La v1.0 clásica (Word) sigue en el modal. También en <a href="/descargas">/descargas</a>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li>Encabezado con año gravable editable.</li>
<li>Bloques de retenedor y retenido (NIT, dirección, ciudad).</li>
<li>Tabla de conceptos con cálculo de valor retenido (base × tarifa).</li>
<li>Texto de consignación a la DIAN (del formato clásico) y firma.</li>
</ul>
<h2>Cómo usarlo</h2>
<ol>
<li>Indica el año gravable.</li>
<li>Completa agente retenedor y beneficiario del pago.</li>
<li>Llena cada concepto con base y tarifa vigente.</li>
<li>Firma quien corresponda y entrega el certificado.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve para empleados con salario?</h3>
<p>Para relación laboral usa el certificado de ingresos y retenciones (<strong>Formulario 220</strong>). Este Excel es para otros conceptos (servicios, honorarios, etc.).</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong>.</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Para contratistas, revisa también la <a href="/formato-carta-retencion-empleados-excel">carta/checklist art. 329</a>.</p>
""".strip(),
    },
    "formato-carta-retencion-empleados-excel": {
        "title": f"Formato carta de retención en la fuente a empleados {YEAR}",
        "seoTitle": f"Carta retención art. 329 Excel {YEAR} | Contratista",
        "seoDescription": (
            f"Carta/checklist de retención {YEAR}: certificación del independiente "
            "(art. 329 ET) para tablas 383/392/384. Basada en el Word clásico."
        )[:160],
        "seoKeywords": [
            "carta retencion en la fuente",
            "retencion independientes",
            "articulo 329 estatuto tributario",
            f"carta retención {YEAR}",
        ],
        "body": f"""
<p>La plantilla de <strong>carta de retención</strong> v2.0 convierte el Word histórico de Contabilizalo: es la <strong>certificación del trabajador independiente</strong> para definir si aplica la categoría de «empleado» del <strong>art. 329 ET</strong> y practicar retención con las tablas 383, 392 o 384.</p>
<p><em>Actualizado para {YEAR}.</em></p>
<p><strong>Importante:</strong> pese al título antiguo del catálogo («empleados»), el archivo clásico <strong>no es un resumen de nómina</strong>. Es la carta que firma el contratista. El tope de ingresos se deja editable (no inventamos UVT del año).</p>
<p>v1.0 (.doc) disponible en el modal. También en <a href="/descargas">/descargas</a>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li><strong>Checklist</strong> con afirmaciones Sí/No (como el «(NO)» del Word).</li>
<li>Campo de <strong>tope de ingresos</strong> editable.</li>
<li>Hoja <strong>Carta</strong> generada para imprimir y firmar.</li>
<li>Aviso de referencias históricas (Dec. 1070/2013 y 3032/2013).</li>
</ul>
<h2>Cómo usarla</h2>
<ol>
<li>Completa datos del declarante y de la empresa.</li>
<li>Actualiza el tope del año según DIAN.</li>
<li>Responde cada afirmación.</li>
<li>Imprime la hoja Carta y firma.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Es lo mismo que el certificado de retención?</h3>
<p>No. El <a href="/formato-certificado-retencion-en-la-fuente-excel">certificado</a> lo emite el agente retenedor (art. 381). Esta carta la firma el independiente para clasificar la retención.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong>.</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Versión en una sola hoja: <a href="/formato-certificacion-laboral-independiente-excel">certificación independiente</a>.</p>
""".strip(),
    },
    "formato-certificacion-laboral-independiente-excel": {
        "title": f"Formato de certificación laboral / independiente {YEAR}",
        "seoTitle": f"Certificación independiente Excel {YEAR} | Retención",
        "seoDescription": (
            f"Certificación del independiente Excel {YEAR} para retención (art. 329 ET). "
            "Plantilla del Word clásico; no es certificado de contrato laboral."
        )[:160],
        "seoKeywords": [
            "certificacion independiente",
            "certificacion trabajador independiente",
            "retencion contratistas",
            f"certificación independiente {YEAR}",
        ],
        "body": f"""
<p>Descarga la <strong>certificación de trabajador independiente</strong> v2.0: hoja imprimible basada en el .doc histórico, con cláusulas Sí/No para efectos de <strong>retención en la fuente</strong> (art. 329 ET).</p>
<p><em>Actualizado para {YEAR}.</em></p>
<p><strong>Aviso:</strong> el nombre del catálogo habla de «laboral/independiente», pero el documento clásico es <strong>tributario</strong> (no prueba un contrato de trabajo). Misma familia que la <a href="/formato-carta-retencion-empleados-excel">carta de retención</a>.</p>
<p>v1.0 (.doc) en el modal. También en <a href="/descargas">/descargas</a>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li>Encabezado tipo carta (ciudad, fecha, empresa).</li>
<li>Datos del declarante y tope de ingresos editable.</li>
<li>Seis cláusulas con respuesta Sí/No.</li>
<li>Nota art. 329 / tablas 383-392-384 y espacio de firma.</li>
</ul>
<h2>Cómo usarla</h2>
<ol>
<li>Completa declarante y destinatario.</li>
<li>Pon el tope del año (DIAN/UVT).</li>
<li>Marca cada cláusula.</li>
<li>Imprime y firma.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve como certificación laboral de empleo?</h3>
<p><strong>No.</strong> No certifica vínculo laboral. Solo apoya la clasificación para retención.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong>.</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>.</p>
""".strip(),
    },
}

updated = 0
for p in posts:
    slug = (p.get("slug") or {}).get("current")
    if slug not in ARTICLES:
        continue
    a = ARTICLES[slug]
    p["title"] = a["title"]
    p["seoTitle"] = a["seoTitle"]
    p["seoDescription"] = a["seoDescription"]
    p["seoKeywords"] = a["seoKeywords"]
    p["bodyHtml"] = a["body"]
    p["_updatedAt"] = now
    updated += 1
    print("updated", slug)

if updated != 3:
    raise SystemExit(f"expected 3, got {updated}")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
