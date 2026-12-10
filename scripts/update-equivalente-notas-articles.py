# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
YEAR = datetime.now().year
now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

ARTICLES = {
    "formato-documento-equivalente-factura-excel": {
        "title": f"Formato de documento equivalente a factura en Excel {YEAR}",
        "seoTitle": f"Documento equivalente Excel {YEAR} | Plantilla",
        "seoDescription": (
            f"Documento equivalente a factura Excel {YEAR}: plantilla pedagógica "
            "con IVA teórico. No reemplaza documento soporte DIAN."
        )[:160],
        "seoKeywords": [
            "documento equivalente factura excel",
            "formato documento equivalente",
            "documento equivalente colombia",
            f"documento equivalente excel {YEAR}",
        ],
        "body": f"""
<p>Descarga el <strong>formato de documento equivalente a factura en Excel</strong> v2.0: plantilla <strong>pedagógica</strong> basada en el esquema histórico Contabilizalo (adquirente, beneficiario, consecutivo, IVA teórico/asumido).</p>
<p><em>Actualizado para {YEAR}.</em></p>
<p><strong>Aviso clave:</strong> <strong>no confundas</strong> este Excel con el <strong>documento soporte electrónico</strong> de la DIAN. En muchos casos actuales ese trámite es obligatorio y este archivo <strong>no lo genera</strong> (no hay CUFE ni envío DIAN).</p>
<p>Conservamos la <strong>v1.0 clásica</strong> en el modal. Descarga también desde <a href="/descargas">/descargas</a>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li><strong>Documento</strong>: adquirente, beneficiario del pago, detalle con % IVA, IVA teórico, % ReteIVA e IVA asumido (mismas ideas del formato histórico).</li>
<li><strong>Empresa</strong>: datos del adquirente y consecutivo.</li>
<li><strong>Guia</strong>: cuándo esta plantilla aplica o no (y cuándo debes ir a DIAN).</li>
<li><strong>Instrucciones</strong>.</li>
</ul>
<h2>Cómo usarlo</h2>
<ol>
<li>Completa datos del adquirente en <em>Empresa</em>.</li>
<li>Indica la persona natural beneficiaria del pago.</li>
<li>Registra conceptos, valor bruto y tarifas (editables).</li>
<li>Firma y archiva <strong>solo como apoyo</strong> si tu contador lo valida.</li>
<li>Si tu operación exige documento soporte electrónico, hazlo en el sistema DIAN correspondiente.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve como documento soporte DIAN?</h3>
<p><strong>No.</strong> El documento soporte electrónico es otro instrumento. Esta plantilla es pedagógica / de control interno.</p>
<h3>¿Reemplaza la factura electrónica?</h3>
<p><strong>No.</strong> Quien esté obligado a facturar debe emitir factura electrónica.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong> (<code>ConTabilizalo_DOCUMENTO_EQUIVALENTE_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Ver también la <a href="/formato-factura-de-venta-excel-gratis-colombia-v2">factura de venta</a> (también pedagógica).</p>
""".strip(),
    },
    "formato-nota-credito-debito-excel-gratis": {
        "title": f"Formato nota crédito y nota débito en Excel {YEAR}",
        "seoTitle": f"Nota crédito y débito Excel {YEAR} | Contable",
        "seoDescription": (
            f"Notas crédito y débito Excel {YEAR}: devoluciones, descuentos y "
            "ajustes contables. Plantilla pedagógica (no NC/ND DIAN)."
        )[:160],
        "seoKeywords": [
            "nota credito excel",
            "nota debito excel",
            "formato nota credito debito",
            f"nota crédito excel {YEAR}",
        ],
        "body": f"""
<p>La <strong>plantilla de nota crédito y nota débito en Excel</strong> v2.0 es de apoyo <strong>contable/pedagógico</strong>: disminuye o aumenta la cuenta de clientes y sugiere el asiento (como el formato clásico Contabilizalo).</p>
<p><em>Actualizado para {YEAR}.</em></p>
<p><strong>Aviso:</strong> si facturas electrónicamente, las <strong>NC/ND electrónicas DIAN</strong> tienen reglas y canal propios. Este Excel <strong>no las reemplaza</strong>.</p>
<p>Descárgala aquí o en <a href="/descargas">/descargas</a>. La v1.0 clásica sigue disponible.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li><strong>Nota_Credito</strong>: devoluciones/descuentos; asiento tipo Cr clientes / Db IVA / Db devoluciones.</li>
<li><strong>Nota_Debito</strong>: cobros adicionales; asiento tipo Db clientes / Cr ingreso / Cr IVA.</li>
<li>Referencia a factura origen, valores con IVA y verificación DB = CR.</li>
<li><strong>Empresa</strong> + <strong>Instrucciones</strong>.</li>
</ul>
<h2>Cómo usarla</h2>
<ol>
<li>Elige la hoja según el caso (crédito o débito).</li>
<li>Indica cliente, factura afectada y motivo.</li>
<li>Digita la base y el % IVA; el total y el asiento se calculan.</li>
<li>Ajusta cuentas si tu PUC usa otros códigos.</li>
<li>Firma y archiva. Si aplica NC/ND electrónica, emítela por DIAN.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Nota crédito contable vs electrónica?</h3>
<p>La contable ajusta cartera/ingresos en tus libros. La electrónica es el documento del sistema de facturación DIAN. Pueden coexistir, pero no son el mismo archivo.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong> (<code>ConTabilizalo_NOTA_CREDITO_DEBITO_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>. Complementa con la <a href="/formato-factura-de-venta-excel-gratis-colombia-v2">factura de venta</a>.</p>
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

if updated != 2:
    raise SystemExit(f"expected 2, got {updated}")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
