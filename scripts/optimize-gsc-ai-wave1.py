# -*- coding: utf-8 -*-
"""Oleada 1 plan maestro: mejorar lead AIO / SEO de 5 URLs con alto impresiones IA y bajo CTR."""
from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"

UPDATES = {
    "rangos-en-excel-filas-y-columnas": {
        "title": "Rangos, filas y columnas en Excel: qué son y cómo usarlos",
        "seoTitle": "Rangos en Excel: filas, columnas y celdas (con ejemplo)",
        "seoDescription": (
            "Aprende qué es un rango en Excel, cómo se nombran filas y columnas y un ejemplo "
            "práctico. Video + tip Contabilizalo para contabilidad y reportes."
        )[:160],
        "seoKeywords": [
            "rangos en excel",
            "filas y columnas excel",
            "qué es un rango en excel",
            "celdas excel",
            "excel contabilidad",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> en Excel, una <strong>fila</strong> es horizontal (1, 2, 3…),
una <strong>columna</strong> es vertical (A, B, C…) y un <strong>rango</strong> es un bloque de
celdas (por ejemplo <code>A1:B10</code>). Dominar rangos acelera filtros, totales y reportes
contables.</p>
<p>Abajo tienes la explicación paso a paso y el video. Si buscas plantillas listas
(nómina, kardex, caja), ve a <a href="/descargas">/descargas</a> o a las
<a href="/herramientas">herramientas</a> Contabilizalo.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Qué es un rango en Excel?</h3>
<p>Es un conjunto de celdas seleccionadas o referenciadas juntas, por ejemplo
<code>C3:C20</code> o <code>A1:D15</code>.</p>
<h3>¿Cómo se escribe una referencia de rango?</h3>
<p>Celda inicial, dos puntos y celda final (<code>A1:B2</code>). También puedes nombrar el rango
para reutilizarlo en fórmulas.</p>
""".strip(),
    },
    "como-registrar-una-devolucion-en-entrada-en-kardex": {
        "title": "Devolución en entrada en kardex: cómo registrarla en Excel",
        "seoTitle": "Devolución en entrada kardex Excel — ejemplo práctico",
        "seoDescription": (
            "Cómo registrar una devolución en entrada en el kardex: impacto en cantidad y costo, "
            "ejemplo y descarga de la tarjeta kardex Contabilizalo / ADMIX."
        )[:160],
        "seoKeywords": [
            "devolución en entrada kardex",
            "kardex devolución excel",
            "registrar devolución inventario",
            "kardex promedio ponderado",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> una <strong>devolución en entrada</strong> en kardex es
cuando merchandise o material que había salido (o estaba en tránsito de salida) vuelve al
inventario. Se registra aumentando la cantidad disponible y ajustando el costo según tu método
(promedio, PEPS, etc.).</p>
<p>Usa la tarjeta actualizada en
<a href="/formato-kardex-inventarios-excel-gratis">formato kardex Excel</a> o el control completo en
<a href="/admix">ADMIX</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Devolución en entrada o en salida?</h3>
<p><strong>Entrada</strong>: el stock vuelve a bodega. <strong>Salida</strong>: se reduce el stock
(venta, consumo, merma). No las mezcles en la misma fila del kardex.</p>
<h3>¿Qué plantilla recomiendan?</h3>
<p>La v2 de la sección de descargas (kardex) o ADMIX si manejas varios productos e informes.</p>
""".strip(),
    },
    "26-como-contabilizar-un-prestamo-a-un-empleado": {
        "title": "Cómo contabilizar un préstamo a un empleado (asiento)",
        "seoTitle": "Contabilizar préstamo a empleado — asiento y ejemplo Excel",
        "seoDescription": (
            "Asiento contable de un préstamo o anticipo a un trabajador: cuentas sugeridas, "
            "descuentos por nómina y ejemplo en Excel. Guía Contabilizalo Colombia."
        )[:160],
        "seoKeywords": [
            "contabilizar préstamo a empleado",
            "anticipo a trabajadores asiento",
            "préstamo trabajador contabilidad",
            "cuenta por cobrar empleados",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> al entregar el dinero registras un <strong>activo</strong>
(cuenta por cobrar / préstamo a empleados) contra el banco o caja. En cada descuento de nómina
reduces esa cuenta por cobrar y el neto a pagar al trabajador. No es un gasto del periodo salvo
condonación u otro tratamiento distinto.</p>
<p>Revisa también la
<a href="/herramientas/retencion-fuente-asientos">sugerencia de asientos con impuestos</a> y el
<a href="/herramientas/puc">PUC online</a> para códigos de deudores.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿El préstamo al empleado es un gasto?</h3>
<p>En general no: es un derecho de cobro. El gasto aparece si condonas el saldo o registras
deterioro, según tu política.</p>
<h3>¿Cómo se cruza con la nómina?</h3>
<p>En el comprobante de nómina descuentas el abono: débito a la obligación laboral / neto y
crédito (o menor pago) vinculado a la cuenta por cobrar del préstamo.</p>
""".strip(),
    },
    "30-reembolso-de-caja-menor-y-su-contabilizacion": {
        "title": "Reembolso de caja menor: contabilización y formato Excel",
        "seoTitle": "Reembolso de caja menor — asiento y formato Excel",
        "seoDescription": (
            "Cómo contabilizar el reembolso de caja menor: gastos, IVA si aplica, asiento y "
            "formato Excel Contabilizalo para listar soportes y el total a reintegrar."
        )[:160],
        "seoKeywords": [
            "reembolso de caja menor",
            "contabilización caja menor",
            "formato reembolso caja menor excel",
            "arqueo caja menor",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> el <strong>reembolso de caja menor</strong> repone el fondo
fijo: sumas los gastos con soporte del periodo, causás esos gastos (e impuestos si aplican) y
abonas el efectivo o banco por el mismo total. El fondo vuelve al tope autorizado.</p>
<p>Descarga el formato en
<a href="/formato-arqueo-reembolso-caja-menor-excel">arqueo / reembolso caja menor</a>
o en <a href="/descargas">/descargas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Reembolso y arqueo son lo mismo?</h3>
<p>No. El <strong>arqueo</strong> verifica el efectivo vs el libro. El <strong>reembolso</strong>
es el asiento que repone lo gastado para dejar el fondo en su valor fijo.</p>
<h3>¿Dónde está la plantilla?</h3>
<p>En la sección de descargas de Contabilizalo (versión recomendada arriba en el modal).</p>
""".strip(),
    },
    "43-todo-sobre-contabilizacion-y-pago-de-la-seguridad-social-y-operadores-de-pila": {
        "title": "Contabilización y pago de seguridad social (PILA)",
        "seoTitle": "Contabilizar y pagar seguridad social y PILA — guía",
        "seoDescription": (
            "Cuándo pagar seguridad social y parafiscales, cómo registrar el asiento y qué es "
            "PILA/operadores. Guía práctica Contabilizalo con ejemplo."
        )[:160],
        "seoKeywords": [
            "contabilización seguridad social",
            "pago PILA contabilidad",
            "aportes parafiscales asiento",
            "operadores PILA",
            "seguridad social empleador",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> la <strong>PILA</strong> es la Planilla Integrada de
Liquidación de Aportes: por ella liquidas y pagas salud, pensión, riesgos y parafiscales ante
un operador. Contablemente causás el gasto / pasivo por aportes del empleador (y retienes los
del trabajador) y luego cancelas el pasivo al pagar.</p>
<p>Para cifras de SMMLV e IBC de referencia usa
<a href="/salario-minimo-colombia">salario mínimo Colombia</a>; para asientos con retenciones,
<a href="/herramientas/retencion-fuente-asientos">asientos con impuestos</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Qué es un operador de PILA?</h3>
<p>Es la entidad autorizada a través de la cual presentas y pagas la planilla (no es la DIAN).
Eliges uno y envías la liquidación en las fechas del calendario laboral/tributario aplicable.</p>
<h3>¿El aporte del trabajador es gasto de la empresa?</h3>
<p>No: se descuenta del salario (pasivo / retención). El aporte patronal sí es costo o gasto
del empleador, según el caso.</p>
""".strip(),
    },
}


def strip_previous_wave(body: str) -> str:
    """Quita lead+faq previos de esta oleada si se re-ejecuta el script."""
    marker = "<!-- gsc-ai-wave1 -->"
    if marker not in body:
        return body
    # Formato: marker + lead + body_original + marker-faq + faq
    parts = body.split(marker)
    if len(parts) >= 3:
        # parts[0] empty or junk, parts[1]=lead+maybe, ...
        # Simpler: find original between end of first block and faq marker
        pass
    # Estrategia segura: si empieza con Respuesta rápida de wave1, cortar hasta después del primer lead
    if "<strong>Respuesta rápida:</strong>" in body[:800]:
        # keep from first historical content after lead: look for second occurrence of common old starts
        idx = body.find("<!-- /gsc-ai-wave1-lead -->")
        if idx != -1:
            body = body[idx + len("<!-- /gsc-ai-wave1-lead -->") :].lstrip()
        faq_idx = body.find("<!-- gsc-ai-wave1-faq -->")
        if faq_idx != -1:
            body = body[:faq_idx].rstrip()
    return body


def main() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    n = 0
    for p in posts:
        slug = (p.get("slug") or {}).get("current")
        if slug not in UPDATES:
            continue
        u = UPDATES[slug]
        body = strip_previous_wave(p.get("bodyHtml") or "")
        lead = u["lead"]
        faq = u["faq"]
        p["bodyHtml"] = (
            f"<!-- gsc-ai-wave1 -->\n{lead}\n<!-- /gsc-ai-wave1-lead -->\n"
            f"{body}\n"
            f"<!-- gsc-ai-wave1-faq -->\n{faq}\n"
        )
        p["title"] = u["title"]
        p["seoTitle"] = u["seoTitle"]
        p["seoDescription"] = u["seoDescription"]
        p["seoKeywords"] = u["seoKeywords"]
        p["_updatedAt"] = now
        n += 1
        print("updated", slug)
    if n != len(UPDATES):
        raise SystemExit(f"expected {len(UPDATES)} updates, got {n}")
    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print("ok", n)


if __name__ == "__main__":
    main()
