# -*- coding: utf-8 -*-
import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-comprobante-de-egreso-excel-gratis"

body = """
<p>Si necesitas un <strong>formato de comprobante de egreso en Excel gratis</strong> (también llamado comprobante de pago) para documentar salidas de dinero en una pyme colombiana, la plantilla <strong>v2.0</strong> incluye bruto, retenciones opcionales, neto, medios de pago y registro del periodo.</p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye el comprobante de egreso Excel v2.0</h2>
<ul>
<li><strong>Egreso</strong>: hoja imprimible con consecutivo, empresa que paga, beneficiario, concepto, valor bruto, ReteFuente / ReteIVA / ReteICA (editables), neto automático, medios de pago, control de cuadre, valor en letras, firmas (elaboró / autorizó / pagó / recibido) y asiento contable de apoyo.</li>
<li><strong>Registro</strong>: auxiliar de pagos del mes (bruto, retenciones, neto, efectivo vs bancos).</li>
<li><strong>Empresa</strong>: datos fijos, prefijo CE-, consecutivo y cuentas por defecto (proveedores, caja, bancos, retenciones).</li>
<li><strong>Instrucciones</strong>: uso práctico + Anexo 6 DUR 2420/2015 y límites (no es documento soporte DIAN).</li>
</ul>
<p><strong>Aviso:</strong> es un <strong>soporte interno de egresos</strong>. Conserva la factura o cuenta de cobro del proveedor y el voucher/extracto. Las retenciones solo aplican si eres agente retenedor: valida tarifas con tu contador. No sustituye el documento soporte electrónico DIAN ni la factura electrónica.</p>
<h2>Cómo usarlo paso a paso</h2>
<ol>
<li>Completa la hoja <em>Empresa</em> (razón social, NIT, prefijo CE- y próximo número).</li>
<li>En <em>Egreso</em>, indica beneficiario, concepto y valor bruto.</li>
<li>Si aplica retención, diligencia ReteFuente / ReteIVA / ReteICA; si no, déjalas en 0. El <strong>neto a pagar</strong> se calcula solo.</li>
<li>Distribuye el neto en efectivo, transferencia, cheque u otro y verifica que diga «OK — cuadra».</li>
<li>Escribe el valor en letras, completa firmas y anexa el soporte del proveedor.</li>
<li>Registra la fila en <em>Registro</em> para el control del periodo.</li>
</ol>
<h2>Egreso vs recibo de caja vs documento soporte</h2>
<p>El <strong>comprobante de egreso</strong> documenta que <strong>salió dinero</strong>. El <a href="/formato-recibo-de-caja-excel-gratis">recibo de caja</a> documenta un ingreso. El <em>documento soporte</em> DIAN es un documento electrónico específico para adquisiciones a sujetos no obligados a facturar: este Excel no lo genera.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Debo llenar siempre las retenciones?</h3>
<p>No. Solo si eres agente de retención y el pago está sujeto a ReteFuente, ReteIVA o ReteICA. Si no aplica, deja esas celdas en cero: el neto será igual al bruto.</p>
<h3>¿Qué firmas necesita?</h3>
<p>En la práctica: quien elabora, quien autoriza el pago, quien ejecuta el pago y, cuando sea posible, el acuse del beneficiario. El Anexo 6 del DUR 2420 refuerza la idea de soportes autorizados.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong> (recomendada). Se guarda como <code>ConTabilizalo_COMPROBANTE_EGRESO_…</code>.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdalo. También puedes revisar el <a href="/formato-recibo-de-caja-excel-gratis">recibo de caja</a> y otras plantillas en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = "Formato comprobante de egreso o pago en Excel"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            "Descarga el formato de comprobante de egreso Excel v2.0: pago a proveedor, "
            "retenciones opcionales, neto, medios de pago y registro del periodo."
        )[:160]
        p["seoTitle"] = "Formato comprobante de egreso Excel gratis | Pago v2.0"
        p["seoKeywords"] = [
            "formato comprobante de egreso",
            "comprobante de pago excel",
            "egreso caja excel",
            "formato egreso excel gratis",
            "comprobante de egreso colombia",
        ]
        p["_updatedAt"] = "2026-12-09 16:55:00"
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
