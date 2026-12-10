# -*- coding: utf-8 -*-
import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-recibo-de-caja-excel-gratis"

body = """
<p>Si buscas un <strong>formato de recibo de caja en Excel gratis</strong> (también llamado <strong>comprobante de ingreso</strong>) para documentar entradas de dinero en una pyme colombiana, la plantilla <strong>v2.0</strong> está lista para imprimir, archivar y cruzar con el extracto o el arqueo.</p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong> por compatibilidad.</p>
<h2>Qué incluye el recibo de caja Excel v2.0</h2>
<ul>
<li><strong>Recibo</strong>: hoja imprimible con consecutivo, empresa, tercero, concepto, formas de pago (efectivo, transferencia, cheque, otro), total automático, valor en letras, firmas y asiento contable de apoyo.</li>
<li><strong>Registro</strong>: auxiliar del periodo con totales por forma de pago y efectivo sugerido a consignar.</li>
<li><strong>Empresa</strong>: datos fijos, prefijo/consecutivo y cuentas por defecto (caja, bancos, clientes).</li>
<li><strong>Instrucciones</strong>: uso práctico + marco documental Colombia (Anexo 6 DUR 2420/2015 y criterio CTCP sobre TEF).</li>
</ul>
<p><strong>Aviso:</strong> es un <strong>soporte interno de ingresos</strong>. No sustituye la factura electrónica ni el documento fiscal cuando la operación exige facturar. Tampoco es el recibo de <em>caja menor</em> (fondo fijo); ese formato es otro.</p>
<h2>Cómo usarlo paso a paso</h2>
<ol>
<li>Completa la hoja <em>Empresa</em> (razón social, NIT, prefijo RC- y próximo número).</li>
<li>En <em>Recibo</em>, verifica el consecutivo, fecha, quién paga, concepto y montos por forma de pago.</li>
<li>Escribe el <strong>valor en letras</strong> y completa firmas (quien recibe y, si aplica, quien entrega).</li>
<li>Opcional: revisa el asiento (débito caja/bancos, crédito clientes u otra cuenta).</li>
<li>Anota la fila en <em>Registro</em> y archiva con voucher o extracto si el ingreso no fue en efectivo.</li>
</ol>
<h2>Recibo de caja vs factura vs TEF</h2>
<p>El recibo de caja documenta que <strong>entró dinero</strong>. La factura de venta documenta la <strong>operación de venta</strong> (y, si aplica, la obligación electrónica ante la DIAN). Pueden coexistir: por ejemplo, abono a una factura ya emitida.</p>
<p>Si el pago es solo por transferencia y el comprobante bancario ya identifica pagador, beneficiario, fecha, valor y concepto/factura, el CTCP ha indicado que ese soporte puede bastar sin exigir un recibo adicional (concepto 2025-0160). Aun así, muchas pymes mantienen el recibo por control interno y archivo consecutivo.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Qué datos debe llevar un comprobante de ingreso?</h3>
<p>En la práctica: empresa que recibe, número consecutivo, fecha y ciudad, tercero que paga, concepto claro, valor en números y letras, forma de pago y firmas. El Anexo 6 del DUR 2420 de 2015 refuerza fecha, autorización, consecutivo y cuantía en el sistema documental contable.</p>
<h3>¿Sirve para consignaciones y transferencias?</h3>
<p>Sí. Discriminá efectivo, transferencia, cheque u otro; anotá referencia bancaria y anexá el voucher o extracto.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elegí la <strong>v2.0</strong> (recomendada) o la 1.0 clásica. El archivo se guarda como <code>ConTabilizalo_RECIBO_CAJA_INGRESO_…</code>.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdalo. Más plantillas (factura, nómina, egreso, caja menor) en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = "Formato recibo de caja o comprobante de ingreso en Excel"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            "Descarga el formato de recibo de caja / comprobante de ingreso Excel v2.0: "
            "consecutivo, tercero, formas de pago, registro del periodo y notas Colombia."
        )[:160]
        p["seoTitle"] = "Formato recibo de caja Excel gratis | Comprobante de ingreso v2.0"
        p["seoKeywords"] = [
            "formato recibo de caja excel",
            "comprobante de ingreso excel",
            "recibo caja gratis",
            "recibo de caja colombia",
            "plantilla comprobante ingreso",
        ]
        p["_updatedAt"] = "2026-12-09 16:45:00"
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
