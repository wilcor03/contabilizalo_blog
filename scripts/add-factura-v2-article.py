"""Agrega el artículo de la plantilla factura de venta Excel v2.0 a posts.json."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"

SLUG = "formato-factura-de-venta-excel-gratis-colombia-v2"

BODY = """
<p>Si buscas un <strong>formato de factura de venta en Excel gratis</strong> para Colombia, esta guía te explica cómo usar la <strong>plantilla v2.0 de Contabilizalo</strong>: clara, lista para diligenciar y alineada a los requisitos del <strong>artículo 617 del Estatuto Tributario</strong> y a campos útiles de la normativa de facturación vigente.</p>

<p>La plantilla está pensada para estudiantes, emprendedores y contadores que necesitan un <strong>borrador pedagógico</strong> o un checklist visual. No reemplaza la <strong>factura electrónica de venta</strong> validada por la DIAN (CUFE, firma digital y QR). Quienes estén obligados a facturar deben hacerlo por el sistema electrónico oficial.</p>

<p>Puedes <a href="/descargas" title="Descargar plantillas Excel gratis">descargar la plantilla desde Descargas</a>. En el mismo card encontrarás la <strong>versión 2.0 (recomendada)</strong> y la <strong>versión 1.0 clásica</strong>.</p>

<h2>Qué incluye el formato factura de venta Excel v2.0</h2>
<p>El archivo trae tres hojas para que no dependas de un solo diseño:</p>
<ul>
<li><strong>Factura de venta</strong>: formulario imprimible con emisor, cliente, numeración DIAN, detalle de ítems, IVA y total.</li>
<li><strong>Instrucciones y normativa</strong>: checklist del art. 617 ET y notas de la Resolución DIAN 227 de 2025.</li>
<li><strong>Control de consecutivos</strong>: tabla de apoyo interno (no sustituye el sistema de numeración DIAN).</li>
</ul>

<p>Los totales de <em>subtotal</em>, <em>IVA</em> y <em>total a pagar</em> se calculan con fórmulas: solo diligencias cantidad, valor unitario y porcentaje de IVA.</p>

<h2>Para quién sirve (y para quién no)</h2>
<p><strong>Sí sirve</strong> para aprender a armar una factura, capacitar personal, preparar un ejemplo académico o revisar qué datos no te pueden faltar antes de configurar un software de facturación.</p>
<p><strong>No sirve</strong> como sustituto de la factura electrónica cuando la ley te obliga a expedirla. Este Excel <strong>no genera CUFE</strong> ni envía documentos a la DIAN.</p>

<h2>Cómo diligenciar la plantilla paso a paso</h2>
<h3>1. Datos del vendedor o emisor</h3>
<p>Completa razón social o nombre, NIT, dirección, teléfono o correo y, si quieres, la actividad o CIIU. Marca las responsabilidades que apliquen: retenedor de IVA, autorretenedor, gran contribuyente, régimen SIMPLE o responsable / no responsable de IVA.</p>

<h3>2. Autorización de numeración DIAN</h3>
<p>Copia el número de resolución, la fecha, la vigencia, el prefijo (si lo tienes) y el rango autorizado. El consecutivo de la factura debe respetar esa autorización. En la celda del número usa un formato claro, por ejemplo <code>FV-0001</code>.</p>

<h3>3. Datos del adquirente o cliente</h3>
<p>Registra nombre o razón social, NIT o cédula, dirección y contacto. Si el comprador no se identifica, la normativa de factura electrónica contempla «Consumidor final» o el NIT <code>222222222222</code>. Si entregas fuera del local, anota la dirección de entrega cuando corresponda.</p>

<h3>4. Fecha, forma y medio de pago</h3>
<p>Indica fecha de expedición y vencimiento. Define si el pago es de contado o a crédito y el plazo en días. Si es de contado, marca el medio: efectivo, transferencia, tarjeta u otro.</p>

<h3>5. Detalle de bienes o servicios</h3>
<p>En cada fila escribe código (opcional), descripción, cantidad, unidad, valor unitario y % IVA (0 %, 5 %, 19 % u otra tarifa que aplique). El IVA y el valor de la línea se calculan solos. Usa descuento e INC u otros impuestos solo si realmente aplican.</p>

<h3>6. Total, valor en letras y firmas</h3>
<p>Revisa el total a pagar, escríbelo en letras y completa las firmas de elaboración, aprobación y recibido. Imprime o exporta a PDF solo como borrador o material de estudio.</p>

<h2>Requisitos legales que cubre el formato (referencia)</h2>
<p>La hoja de instrucciones incluye un checklist basado en el <strong>art. 617 del Estatuto Tributario</strong>: denominación «Factura de venta», datos del vendedor y del adquirente, numeración consecutiva, fecha, descripción, valor total, discriminación del IVA y calidad de retenedor cuando aplique.</p>
<p>También recuerda campos frecuentes en factura electrónica (Res. DIAN 227/2025): forma y medio de pago, prefijo y vigencia de la autorización, y calidades tributarias. Lo que <strong>solo emite un software autorizado</strong> (CUFE, firma digital, QR) queda explícitamente fuera de este Excel.</p>
<p>Si quieres profundizar en la norma histórica y el video clásico del sitio, revisa también <a href="/requisitos-de-la-factura-de-venta" title="Requisitos de la factura de venta">Requisitos de la factura de venta</a>.</p>

<h2>Diferencia entre versión 1.0 y versión 2.0</h2>
<ul>
<li><strong>v2.0 (recomendada)</strong>: diseño actualizado, fórmulas de IVA, instrucciones, control de consecutivos y avisos de factura electrónica.</li>
<li><strong>v1.0 (clásica)</strong>: plantilla histórica de Contabilizalo; útil como referencia visual del formato tradicional.</li>
</ul>
<p>En <a href="/descargas" title="Descargas Contabilizalo">/descargas</a> el botón <strong>Descargar</strong> abre un modal para elegir la versión. La más reciente aparece arriba.</p>

<h2>Preguntas frecuentes</h2>
<h3>¿Puedo usar este Excel para facturar legalmente a mis clientes?</h3>
<p>Úsalo como plantilla de aprendizaje o borrador. Si estás obligado a facturar, debes emitir <strong>factura electrónica de venta</strong> con validación DIAN. El Excel no cumple por sí solo ese requisito técnico.</p>

<h3>¿La plantilla sirve para persona natural y para empresa?</h3>
<p>Sí. Solo cambia los datos del emisor (nombre o razón social, NIT) y marca las responsabilidades tributarias que correspondan a tu caso.</p>

<h3>¿Cómo se llama el archivo al descargarlo?</h3>
<p>Las descargas del sitio se guardan con el patrón <code>ConTabilizalo_NOMBRE_FECHA.ext</code>, por ejemplo <code>ConTabilizalo_FORMATO_EXCEL_FACTURA_DE_VENTA_V2_0_20261209.xlsx</code>.</p>

<h3>¿Dónde descargo más formatos contables?</h3>
<p>En la página de <a href="/descargas" title="Descargar formatos y plantillas Excel">descargas gratis</a> encuentras recibo de caja, egreso, cotización, nómina, conciliación bancaria, macros y la plantilla ADMIX de inventarios.</p>

<h2>Descarga gratis el formato factura de venta</h2>
<p>Ve a <a href="/descargas" title="Descargar formato factura de venta Excel"><strong>Descargar plantillas Excel gratis</strong></a>, busca «factura de venta» y elige la <strong>v2.0</strong>. Si necesitas la versión clásica, sigue disponible en el mismo modal.</p>
<p>Esta guía se actualizará cuando cambie la práctica o la norma relevante. Siempre verifica la información oficial en la DIAN antes de operar.</p>
""".strip()


def main() -> None:
    posts: list[dict] = json.loads(POSTS.read_text(encoding="utf-8"))
    if any((p.get("slug") or {}).get("current") == SLUG for p in posts):
        print("already exists", SLUG)
        return

    cat = next(
        p["category"]
        for p in posts
        if (p.get("slug") or {}).get("current") == "requisitos-de-la-factura-de-venta"
    )
    author = next(
        p["author"]
        for p in posts
        if p.get("author") and (p.get("slug") or {}).get("current") == "requisitos-de-la-factura-de-venta"
    )

    legacy_id = max((p.get("legacyId") or 0) for p in posts) + 1
    now = "2026-12-09 14:10:00"

    post = {
        "_id": f"post-{legacy_id}",
        "_type": "post",
        "legacyId": legacy_id,
        "title": "Formato factura de venta en Excel gratis (Colombia) v2.0",
        "slug": {"_type": "slug", "current": SLUG},
        "status": "publish",
        "publishedAt": now,
        "_updatedAt": now,
        "seoTitle": "Formato factura de venta Excel gratis Colombia v2.0",
        "seoDescription": (
            "Descarga y aprende a usar el formato de factura de venta en Excel v2.0 para Colombia: "
            "requisitos art. 617 ET, IVA, numeración DIAN e instrucciones claras. Plantilla gratis."
        ),
        "seoKeywords": [
            "formato factura de venta excel",
            "plantilla factura de venta excel gratis",
            "formato factura de venta colombia",
            "descargar factura de venta excel",
            "factura de venta art 617",
            "plantilla excel factura dian",
            "como hacer una factura de venta en excel",
            "formato factura de venta gratis",
        ],
        "category": cat,
        "author": author,
        "featuredImage": {
            "_type": "image",
            "url": "/media/images/86d50748cdc671a81f57ac8fd7c16c81.jpg",
            "alt": "Formato factura de venta en Excel gratis Colombia",
        },
        "bodyHtml": BODY,
        "downloadableFiles": [
            {
                "_key": f"f{legacy_id}-0",
                "_type": "downloadableFile",
                "title": "Formato Factura de Venta Excel v2 Colombia",
                "fileUrl": "/media/uploads/files/1/LkXLOCF7eqJlBg2yFEgU6bOhzq30xNAtDFw8cmXgPOKjQ83YfLBPjyKpX4mq.xltx",
                "fileType": "excel",
                "downloads": 0,
            }
        ],
        "videos": [],
        "relatedPosts": [],
    }

    # relatedPosts shape may differ — keep minimal if schema expects full posts; check types
    posts.append(post)
    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print("added", SLUG, "legacyId", legacy_id)


if __name__ == "__main__":
    main()
