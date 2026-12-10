# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "plantilla-cuentas-por-pagar-y-cobrar-excel"
YEAR = datetime.now().year

body = f"""
<p>Si buscas una <strong>plantilla de cuentas por pagar y cobrar en Excel</strong> que de verdad uses en la semana —no un cuadro vacío—, la <strong>v2.0</strong> junta cartera de clientes (CxC) y obligaciones con proveedores (CxP), con saldo, días, tramo de edad y estado automáticos.</p>
<p><em>Actualizado para {YEAR}. Misma guía; cifras y plantilla vigentes del año.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye (pensado para usarse)</h2>
<ul>
<li><strong>Panel</strong>: de un vistazo cuánto te deben, cuánto debes, el neto y lo vencido. Cambia la fecha de corte y se recalcula.</li>
<li><strong>PorCobrar</strong>: facturas/cuentas de cobro a clientes; abonos; nota de gestión (llamada, WhatsApp, acuerdo).</li>
<li><strong>PorPagar</strong>: lo mismo para proveedores — qué pagar esta semana.</li>
<li><strong>Semáforo Contabilizalo</strong> (columna Aviso): verde NORMAL (&gt;19 días), amarillo PENDIENTE (6–19), rojo VENCIDA (&lt;6 días o ya vencida) — la misma lógica del formato clásico.</li>
<li><strong>Resumen</strong>: cartera por edades (Por vencer, Al día, 1-30, 31-60, 61-90, Más de 90) con %.</li>
<li><strong>Empresa</strong>: datos y <strong>fecha de corte</strong> (la pieza clave del aging y del semáforo).</li>
<li><strong>Instrucciones</strong>: flujo semanal de 5 pasos.</li>
</ul>
<p><strong>Aviso:</strong> es control de gestión de cartera. Cruza totales con tu auxiliar (1305 clientes / 2205 proveedores), facturas electrónicas y extractos. No reemplaza el software contable.</p>
<h2>Cómo usarlo sin complicarte</h2>
<ol>
<li>En <em>Empresa</em>, pon la fecha de corte (último día del mes o hoy).</li>
<li>En <em>PorCobrar</em>, un renglón por documento: tercero, factura, vencimiento, valor y abonos. El saldo y si está vencida salen solos.</li>
<li>Repite en <em>PorPagar</em> con tus proveedores.</li>
<li>Abre el <em>Panel</em> para el número del día; filtra Semáforo = <strong>VENCIDA</strong> o <strong>PENDIENTE</strong> para cobrar o programar pagos.</li>
<li>Usa <em>Resumen</em> en la reunión de cartera: prioriza «Más de 90» y «61-90».</li>
</ol>
<h2>Semáforo de aviso (formato clásico Contabilizalo)</h2>
<p><strong>Aviso</strong> = fecha de vencimiento − fecha de corte (días que faltan; si es negativo, ya venció). Colores automáticos:</p>
<ul>
<li><strong>NORMAL (verde)</strong>: más de 19 días.</li>
<li><strong>PENDIENTE (amarillo)</strong>: entre 6 y 19 días.</li>
<li><strong>VENCIDA (rojo)</strong>: menos de 6 días o ya vencida.</li>
<li><strong>SALDADA</strong>: saldo en cero (sin alerta).</li>
</ul>
<h2>Tramos de edad (Colombia)</h2>
<p>Además del semáforo, cada saldo pendiente entra en: <strong>Por vencer</strong>, <strong>Al día</strong>, <strong>1-30</strong>, <strong>31-60</strong>, <strong>61-90</strong> y <strong>Más de 90</strong>. Son los rangos habituales al reportar cartera.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿CxC y CxP van juntas a propósito?</h3>
<p>Sí: muchas pymes miran las dos listas el mismo día (cobrar para poder pagar). Están en hojas separadas para no mezclar clientes con proveedores, con un Panel común.</p>
<h3>¿Puedo filtrar solo lo vencido?</h3>
<p>Sí. Las hojas ya traen filtro automático: filtra Semáforo = VENCIDA / PENDIENTE, o Tramo = 61-90 / Más de 90.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong>. Se guarda como <code>ConTabilizalo_CUENTAS_PAGAR_COBRAR_…</code>.</p>
<h2>Descarga la plantilla</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdala. Más recursos en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Plantilla de cuentas por pagar y por cobrar en Excel {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Plantilla Excel cuentas por cobrar y pagar {YEAR}: panel, vencidos, "
            "cartera por edades 1-30-60-90 y notas de gestión. Lista para usar."
        )[:160]
        p["seoTitle"] = f"Cuentas por pagar y cobrar Excel {YEAR} | Cartera"
        p["seoKeywords"] = [
            "cuentas por cobrar excel",
            "cuentas por pagar excel",
            "cartera excel",
            f"plantilla cuentas por cobrar {YEAR}",
            f"cuentas por pagar y cobrar excel {YEAR}",
            "cartera por edades excel",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
