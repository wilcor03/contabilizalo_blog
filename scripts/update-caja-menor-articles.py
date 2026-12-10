# -*- coding: utf-8 -*-
"""Actualiza los 3 artículos SEO del paquete caja menor."""
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
YEAR = datetime.now().year
now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

ARTICLES = {
    "formato-recibo-caja-menor-excel-gratis": {
        "title": f"Formato recibo de caja menor en Excel {YEAR}",
        "seoTitle": f"Recibo de caja menor Excel {YEAR} | Fondo fijo",
        "seoDescription": (
            f"Recibo de caja menor Excel {YEAR}: desembolso del fondo fijo, "
            "consecutivo, concepto y firmas. Descarga gratis v2.0."
        )[:160],
        "seoKeywords": [
            "recibo caja menor excel",
            "formato recibo caja menor",
            "fondo fijo caja menor",
            f"recibo caja menor {YEAR}",
        ],
        "body": f"""
<p>Si buscas un <strong>formato de recibo de caja menor en Excel</strong>, la <strong>v2.0</strong> documenta cada desembolso del <strong>fondo fijo</strong>: beneficiario, valor, concepto, soporte y firmas.</p>
<p><em>Actualizado para {YEAR}. Misma guía; plantilla vigente.</em></p>
<p>Descárgalo aquí o en <a href="/descargas">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li><strong>Recibo</strong> imprimible con consecutivo, pagado a, valor, concepto y firmas.</li>
<li><strong>Registro</strong> auxiliar de recibos del periodo.</li>
<li><strong>Empresa</strong>: fondo fijo, prefijo y próximo consecutivo.</li>
<li><strong>Instrucciones</strong>: diferencia con el recibo de caja de ingresos.</li>
</ul>
<p><strong>Aviso:</strong> soporte interno de caja menor. Adjunta factura o tiquete. <strong>No</strong> es recibo de ingresos ni factura electrónica.</p>
<h2>Cómo usarlo</h2>
<ol>
<li>Configura empresa, monto del fondo y consecutivo.</li>
<li>Completa beneficiario, valor, concepto y número de soporte.</li>
<li>Firma recibido, aprobado y responsable de caja menor.</li>
<li>Anota el movimiento en <em>Registro</em> y guarda el soporte.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Es lo mismo que el recibo de caja?</h3>
<p>No. El <a href="/formato-recibo-de-caja-excel-gratis">recibo de caja / ingreso</a> documenta dinero que <strong>entra</strong>. Este recibo documenta dinero que <strong>sale</strong> del fondo de caja menor.</p>
<h3>¿Qué hago al reponer el fondo?</h3>
<p>Usa el <a href="/formato-arqueo-caja-menor-excel-gratis">arqueo</a> (conteo) y el <a href="/formato-arqueo-reembolso-caja-menor-excel">arqueo y reembolso</a> (lista de gastos + total a reintegrar).</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> de este artículo o <a href="/descargas">/descargas</a>. Elige <strong>v2.0</strong> (<code>ConTabilizalo_RECIBO_CAJA_MENOR_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>.</p>
""".strip(),
    },
    "formato-arqueo-caja-menor-excel-gratis": {
        "title": f"Formato de arqueo de caja menor en Excel {YEAR}",
        "seoTitle": f"Arqueo de caja menor Excel {YEAR} | Conteo",
        "seoDescription": (
            f"Arqueo caja menor Excel {YEAR}: billetes, monedas, cuadre vs fondo "
            "fijo y diferencia. Descarga gratis v2.0."
        )[:160],
        "seoKeywords": [
            "arqueo caja menor excel",
            "formato arqueo caja menor",
            "conteo efectivo caja menor",
            f"arqueo caja menor {YEAR}",
        ],
        "body": f"""
<p>El <strong>arqueo de caja menor en Excel</strong> v2.0 sirve para <strong>contar</strong> billetes y monedas y <strong>cuadrar</strong> el fondo fijo (efectivo + recibos vs monto autorizado).</p>
<p><em>Actualizado para {YEAR}. Misma guía; plantilla vigente.</em></p>
<p>Descárgalo aquí o en <a href="/descargas">/descargas</a>. La v1 histórica (.xls) se conserva en el modal.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li>Conteo de <strong>billetes y monedas</strong> (denominaciones Colombia).</li>
<li><strong>Cuadre</strong>: efectivo + recibos definitivos + provisionales + ajuste − fondo.</li>
<li>Mensaje de sobrante / faltante / cuadre OK.</li>
<li>Firmas de responsable de caja, quien arquea y Vo.Bo.</li>
</ul>
<p><strong>Aviso:</strong> control interno. Los totales de recibos se resumen aquí; el detalle con IVA y beneficiarios está en el formato de <a href="/formato-arqueo-reembolso-caja-menor-excel">reembolso</a>.</p>
<h2>Cómo usarlo</h2>
<ol>
<li>Indica sede, fecha, responsable y monto del fondo.</li>
<li>Cuenta billetes y monedas (subtotales automáticos).</li>
<li>Digita totales de recibos definitivos y provisionales.</li>
<li>Revisa la diferencia vs fondo y firma el arqueo.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Qué significa diferencia distinta de cero?</h3>
<p>Sobrante o faltante. Investiga según tu política interna antes de registrar el ajuste.</p>
<h3>¿Dónde listo cada factura?</h3>
<p>En el <a href="/formato-arqueo-reembolso-caja-menor-excel">arqueo y reembolso</a>. Aquí solo resume los totales para el cuadre rápido.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong> (<code>ConTabilizalo_ARQUEO_CAJA_MENOR_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Complementa con el <a href="/formato-recibo-caja-menor-excel-gratis">recibo de caja menor</a>.</p>
""".strip(),
    },
    "formato-arqueo-reembolso-caja-menor-excel": {
        "title": f"Formato de arqueo y reembolso de caja menor {YEAR}",
        "seoTitle": f"Reembolso caja menor Excel {YEAR} | Reintegro",
        "seoDescription": (
            f"Arqueo y reembolso caja menor Excel {YEAR}: lista de gastos, IVA, "
            "provisionales y total a reintegrar. Descarga v2.0."
        )[:160],
        "seoKeywords": [
            "reembolso caja menor excel",
            "arqueo reembolso caja menor",
            "reintegro fondo fijo",
            f"reembolso caja menor {YEAR}",
        ],
        "body": f"""
<p>La plantilla de <strong>arqueo y reembolso de caja menor</strong> v2.0 lista los <strong>gastos del periodo</strong> (definitivos y provisionales) y calcula el <strong>total a reintegrar</strong> para reponer el fondo fijo.</p>
<p><em>Actualizado para {YEAR}. Misma guía; plantilla vigente.</em></p>
<p>Nota: en la v1 histórica, el archivo de «arqueo» y el de «reembolso» eran el <strong>mismo .xls</strong>. En v2.0 cada descarga tiene foco propio (conteo vs solicitud de reintegro).</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li>Recibos <strong>definitivos</strong>: fecha, descripción, beneficiario, NIT, base, IVA y total.</li>
<li>Recibos <strong>provisionales</strong>: pendientes de factura.</li>
<li><strong>Total a reintegrar</strong> + cruce con efectivo contado vs fondo.</li>
<li>Firmas de caja, elaboración, revisión y aprobación de pago.</li>
</ul>
<p><strong>Aviso:</strong> soporte interno de reposición del fondo. Adjunta facturas/tiquetes. No sustituye el comprobante de egreso bancario del reintegro.</p>
<h2>Cómo usarlo</h2>
<ol>
<li>Completa fondo fijo y efectivo contado (trae el dato del <a href="/formato-arqueo-caja-menor-excel-gratis">arqueo</a>).</li>
<li>Registra cada gasto definitivo (base + IVA).</li>
<li>Agrega provisionales si hay.</li>
<li>Revisa el total a reintegrar y que efectivo + reintegro ≈ fondo.</li>
<li>Adjunta soportes y solicita aprobación.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Qué se reintegra?</h3>
<p>Por regla práctica: el valor de los recibos (definitivos + provisionales + ajuste), para volver el efectivo al monto del fondo.</p>
<h3>¿Dónde cuento billetes?</h3>
<p>En el <a href="/formato-arqueo-caja-menor-excel-gratis">formato de arqueo</a>. Aquí priorizamos la lista de gastos y la solicitud de pago.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong> (<code>ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Usa también el <a href="/formato-recibo-caja-menor-excel-gratis">recibo de caja menor</a> por cada desembolso.</p>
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
    raise SystemExit(f"expected 3 updates, got {updated}")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
