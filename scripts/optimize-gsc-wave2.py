# -*- coding: utf-8 -*-
"""Oleada 2: CTR bajo / muchas impresiones (informe GSC 2026-12-15)."""
from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"
MARKER = "gsc-wave2"

UPDATES = {
    "contabilizacion-de-gastos-por-publicidad-y-propaganda": {
        "title": "Contabilización de gastos de publicidad y propaganda",
        "seoTitle": "Contabilizar publicidad y propaganda — asiento contable",
        "seoDescription": (
            "Cómo contabilizar gastos de publicidad y propaganda en Colombia: cuenta, "
            "asiento ejemplo, IVA y tip práctico Contabilizalo."
        )[:160],
        "seoKeywords": [
            "contabilizacion gastos publicidad",
            "propaganda contabilidad",
            "asiento publicidad",
            "gastos de publicidad",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> los gastos de <strong>publicidad y propaganda</strong>
se registran como gasto del período (no como activo), normalmente en una cuenta de
gastos de ventas/administración, con el IVA descontable si aplica y tienes soporte
(factura). Abajo el asiento y el detalle.</p>
<p>Plantillas y herramientas: <a href="/descargas">/descargas</a> ·
<a href="/herramientas">/herramientas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Publicidad se capitaliza o se gasta?</h3>
<p>En la práctica PyME suele <strong>gastarse</strong> en el período. Solo en casos especiales
(campañas con criterios de activo intangible) conviene revisar con el contador.</p>
<h3>¿Qué documento soporte necesito?</h3>
<p>Factura electrónica o documento equivalente; conserva el medio (pauta, contrato, pantallazo).</p>
""".strip(),
    },
    "33-como-se-contabilizan-los-sobrantes-en-caja": {
        "title": "Cómo contabilizar sobrantes en caja",
        "seoTitle": "Sobrantes en caja — asiento contable y ejemplo",
        "seoDescription": (
            "Qué hacer cuando hay sobrante en caja: asiento contable, diferencia de caja "
            "y control diario. Guía Contabilizalo con ejemplo."
        )[:160],
        "seoKeywords": [
            "sobrantes en caja",
            "contabilizar sobrante caja",
            "diferencia de caja",
            "asiento sobrante",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> un <strong>sobrante en caja</strong> es cuando el
efectivo físico supera el saldo contable. Se registra aumentando el efectivo y acreditando
una cuenta de ingresos/otros (o diferencia de caja) según tu política, con el soporte del
arqueo.</p>
<p>Relacionado: <a href="/30-reembolso-de-caja-menor-y-su-contabilizacion">reembolso de caja menor</a>
y formato en <a href="/descargas">/descargas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Sobrante y faltante se tratan igual?</h3>
<p>No: el sobrante suele ir a ingreso/otro; el faltante a gasto o cuenta por cobrar al
responsable, según el reglamento interno.</p>
<h3>¿Cada cuánto hacer arqueo?</h3>
<p>Diario o al cierre de turno si hay movimiento alto de efectivo.</p>
""".strip(),
    },
    "sumarsiconjunto-sumar-con-multiples-condiciones-en-excel": {
        "title": "SUMAR.SI.CONJUNTO en Excel: sumar con varias condiciones",
        "seoTitle": "SUMAR.SI.CONJUNTO Excel — varias condiciones (ejemplo)",
        "seoDescription": (
            "Cómo usar SUMAR.SI.CONJUNTO en Excel para sumar con múltiples criterios. "
            "Sintaxis, ejemplo contable y tip Contabilizalo."
        )[:160],
        "seoKeywords": [
            "sumar.si.conjunto",
            "sumar si conjunto excel",
            "sumar con varias condiciones excel",
            "sumifs español",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> <strong>SUMAR.SI.CONJUNTO</strong> (SUMIFS) suma
valores que cumplen <em>varias</em> condiciones a la vez. Sintaxis típica:
<code>SUMAR.SI.CONJUNTO(rango_suma; rango1; criterio1; rango2; criterio2…)</code>.</p>
<p>Útil en contabilidad para totales por cuenta + mes, o ventas por producto y ciudad.
Más Excel: <a href="/herramientas">herramientas</a> Contabilizalo.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Diferencia con SUMAR.SI?</h3>
<p><strong>SUMAR.SI</strong> admite un criterio; <strong>SUMAR.SI.CONJUNTO</strong> admite varios.</p>
<h3>¿Los rangos deben medir lo mismo?</h3>
<p>Sí: cada rango de criterio debe tener el mismo tamaño (mismas filas) que el rango a sumar.</p>
""".strip(),
    },
    "8-contabilizacion-gastos-del-registro-mercantil": {
        "title": "Contabilización de gastos del registro mercantil",
        "seoTitle": "Gastos registro mercantil — cómo contabilizarlos",
        "seoDescription": (
            "Cómo contabilizar los gastos de registro mercantil en Colombia: asiento, "
            "cuenta sugerida y tip Contabilizalo."
        )[:160],
        "seoKeywords": [
            "contabilizacion registro mercantil",
            "gastos registro mercantil",
            "asiento registro mercantil",
            "camara de comercio contabilidad",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> los pagos de <strong>registro mercantil</strong>
(matrícula, renovación, certificados) se registran como <strong>gasto</strong> del período
(administrativos), con el soporte de la factura o recibo de la cámara de comercio. Abajo el
asiento típico.</p>
<p>Más asientos y plantillas: <a href="/descargas">/descargas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Es gasto o activo?</h3>
<p>Para renovación anual y trámites ordinarios: <strong>gasto</strong>. Casos de constitución
pueden ir a gastos de organización según política y NIIF aplicables.</p>
<h3>¿Lleva IVA?</h3>
<p>Depende del concepto y del documento; revisa la factura de la cámara o del tercero.</p>
""".strip(),
    },
    "como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso": {
        "title": "Formulario 300 de IVA: liquidar y diligenciar paso a paso",
        "seoTitle": "Formulario 300 IVA DIAN — liquidación paso a paso",
        "seoDescription": (
            "Cómo liquidar y diligenciar el formulario 300 de IVA en Colombia: pasos, "
            "bases y tip Contabilizalo. Verifica siempre en DIAN."
        )[:160],
        "seoKeywords": [
            "formulario 300",
            "formulario 300 dian",
            "liquidar iva formulario 300",
            "diligenciar formulario 300",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> el <strong>formulario 300</strong> es la declaración
de IVA ante la DIAN. Se liquida con IVA generado, IVA descontable, saldos a favor/pagar y
se presenta en los plazos del calendario tributario. Esta guía orienta el diligenciamiento;
confirma casillas y fechas en la normativa vigente.</p>
<p>Calendario y ayudas: <a href="/consultas">/consultas</a> ·
<a href="/herramientas">/herramientas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Quién debe presentar el 300?</h3>
<p>Responsables de IVA según el Estatuto Tributario y su calidad (régimen). Si dudas, valida
con tu contador o la DIAN.</p>
<h3>¿Sirve un Excel como declaración?</h3>
<p>No: el Excel ayuda a <em>calcular</em>; la declaración oficial se presenta en los canales DIAN.</p>
""".strip(),
    },
    "9-contabilizacion-de-gastos-pagados-por-anticipado": {
        "title": "Contabilización de gastos pagados por anticipado",
        "seoTitle": "Gastos pagados por anticipado — asiento y amortización",
        "seoDescription": (
            "Cómo contabilizar gastos pagados por anticipado: activo, amortización mensual "
            "y ejemplo Contabilizalo."
        )[:160],
        "seoKeywords": [
            "gastos pagados por anticipado",
            "contabilizacion gastos anticipados",
            "amortizacion gasto anticipado",
            "asiento gasto anticipado",
        ],
        "lead": """
<p><strong>Respuesta rápida:</strong> un <strong>gasto pagado por anticipado</strong>
(seguros, arriendos, licencias) se registra primero como <strong>activo</strong> y luego se
lleva a gasto mes a mes (amortización) según el tiempo de cobertura.</p>
<p>Más ejemplos: categoría contabilidad y <a href="/descargas">/descargas</a>.</p>
""".strip(),
        "faq": """
<h2>Preguntas frecuentes</h2>
<h3>¿Cuándo va directo a gasto?</h3>
<p>Si el beneficio es del mismo período corto y el importe es inmaterial, a veces se gasta de
inmediato; si cubre varios meses, usa anticipado + amortización.</p>
<h3>¿Qué soporte guardar?</h3>
<p>Póliza, contrato o factura y el cálculo de la cuota mensual.</p>
""".strip(),
    },
}


def strip_previous(body: str) -> str:
    for m in ("gsc-ai-wave1", "gsc-wave2"):
        start = f"<!-- {m} -->"
        lead_end = f"<!-- /{m}-lead -->"
        faq = f"<!-- {m}-faq -->"
        if lead_end in body:
            idx = body.find(lead_end)
            body = body[idx + len(lead_end) :].lstrip()
        if faq in body:
            body = body[: body.find(faq)].rstrip()
        if start in body and start not in (lead_end, faq):
            # leftover
            pass
    if "<strong>Respuesta rápida:</strong>" in body[:900]:
        # crude: drop leading wave block if markers missing
        pass
    return body


def main() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    n = 0
    missing = []
    for slug in UPDATES:
        if not any((p.get("slug") or {}).get("current") == slug for p in posts):
            missing.append(slug)
    if missing:
        raise SystemExit(f"slugs no encontrados: {missing}")

    for p in posts:
        slug = (p.get("slug") or {}).get("current")
        if slug not in UPDATES:
            continue
        u = UPDATES[slug]
        body = strip_previous(p.get("bodyHtml") or "")
        p["bodyHtml"] = (
            f"<!-- {MARKER} -->\n{u['lead']}\n<!-- /{MARKER}-lead -->\n"
            f"{body}\n"
            f"<!-- {MARKER}-faq -->\n{u['faq']}\n"
        )
        p["title"] = u["title"]
        p["seoTitle"] = u["seoTitle"]
        p["seoDescription"] = u["seoDescription"]
        p["seoKeywords"] = u["seoKeywords"]
        p["_updatedAt"] = now
        n += 1
        print("updated", slug)

    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print("ok", n)


if __name__ == "__main__":
    main()
