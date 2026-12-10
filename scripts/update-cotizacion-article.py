# -*- coding: utf-8 -*-
import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-cotizacion-excel-gratis"
YEAR = 2026

body = f"""
<p>Si buscas un <strong>formato de cotización en Excel gratis {YEAR}</strong> para ofertar <strong>productos o servicios</strong> (empresa o persona natural) en Colombia, la plantilla <strong>v2.0</strong> incluye emisor, cliente, ítems con IVA 0/5/19, vigencia, condiciones comerciales y registro de seguimiento.</p>
<p><em>Actualizado para {YEAR}. Misma guía; cifras y plantilla vigentes del año.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye la cotización Excel v2.0</h2>
<ul>
<li><strong>Cotizacion</strong>: hoja imprimible con consecutivo, quien cotiza (empresa o persona natural), cliente, fecha y <strong>vigente hasta</strong>, detalle (unidad, cantidad, precio, % IVA, subtotal e IVA por línea), descuento, total COP, condiciones de pago/entrega/garantía y firmas.</li>
<li><strong>Registro</strong>: control de cotizaciones enviadas, aceptadas, rechazadas o vencidas, con cruce a factura u orden de compra.</li>
<li><strong>Empresa</strong>: datos fijos, prefijo COT-, responsable IVA Sí/No, % IVA por defecto y UVT {YEAR} de referencia.</li>
<li><strong>Instrucciones</strong>: diferencia cotización vs factura, IVA práctico y tip de Estatuto del Consumidor.</li>
</ul>
<p><strong>Aviso:</strong> es una <strong>oferta comercial</strong>. No es factura electrónica, no genera CUFE y no sirve de soporte fiscal ante la DIAN. Al aceptar el cliente, emite la factura u otro documento que te corresponda.</p>
<h2>Cómo usarlo paso a paso</h2>
<ol>
<li>Completa <em>Empresa</em> (nombre o razón social, NIT/C.C., si eres responsable de IVA).</li>
<li>En <em>Cotizacion</em>, indica cliente, fecha de emisión y <strong>fecha exacta de vigencia</strong> (en el mercado suele ser 15–30 días).</li>
<li>Lista productos o servicios: cantidad × valor unitario; elige % IVA 19%, 5% o 0% según el bien/servicio y tu RUT.</li>
<li>Ajusta descuento y condiciones (pago, entrega, qué no incluye, TRM si hay componente en dólares).</li>
<li>Envía la oferta y anótala en <em>Registro</em>; si la aceptan, factura y cruza el número de factura u OC.</li>
</ol>
<h2>IVA y mercado Colombia {YEAR}</h2>
<p>La tarifa general de IVA es <strong>19%</strong> (art. 468 ET). Algunos ítems van al 5% o están excluidos/exentos (0%). Si <strong>no eres responsable de IVA</strong>, no agregues IVA «para verse profesional»: deja 0% y márcalo en Empresa. La UVT {YEAR} es <strong>$52.374</strong> (Res. DIAN 000238 de 2025); úsala solo como referencia con tu contador.</p>
<p>Ante <strong>consumidor final</strong>, informa precios en COP con impuestos y costos claros; si corriges cifras, emite una cotización nueva (Ley 1480/2011 art. 26).</p>
<h2>Cotización vs factura</h2>
<p>La cotización propone precio y condiciones <em>antes</em> de vender. La factura electrónica documenta la venta ante la DIAN. Pueden parecerse en el detalle, pero solo la factura (u otro documento fiscal válido) soporta IVA, costos y deducciones. En Contabilizalo también tienes el <a href="/formato-factura-de-venta-excel-gratis-colombia-v2">formato de factura de venta</a> como borrador pedagógico (tampoco reemplaza el facturador electrónico).</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve para persona natural y para empresa?</h3>
<p>Sí. En Empresa eliges tipo emisor; en la cotización el cliente puede ser empresa o persona natural. Pide NIT o cédula desde el inicio para facturar después sin fricción.</p>
<h3>¿Cuánta vigencia debo poner?</h3>
<p>La ley no fija un plazo único. Lo habitual en el mercado es 15–30 días; menos si tus costos dependen del dólar. Escribe «Vigente hasta AAAA-MM-DD», no solo «15 días».</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong> (recomendada). Se guarda como <code>ConTabilizalo_COTIZACION_…</code>.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0 {YEAR}</strong> y guárdalo. Más plantillas en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Formato de cotización en Excel gratis {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Descarga el formato de cotización Excel {YEAR}: productos o servicios, "
            "IVA 0/5/19, vigencia, condiciones y registro. No es factura DIAN."
        )[:160]
        p["seoTitle"] = f"Formato cotización Excel gratis {YEAR} | Oferta comercial"
        p["seoKeywords"] = [
            "formato cotizacion excel",
            "plantilla cotizacion gratis",
            "presupuesto excel",
            f"formato cotización excel {YEAR}",
            f"descargar cotización excel {YEAR}",
            f"plantilla cotización colombia {YEAR}",
        ]
        p["_updatedAt"] = "2026-12-09 17:15:00"
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
