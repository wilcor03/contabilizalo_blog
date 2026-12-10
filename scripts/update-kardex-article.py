# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-kardex-inventarios-excel-gratis"
YEAR = datetime.now().year

body = f"""
<p>Si necesitas un <strong>formato kardex de inventarios en Excel</strong>, la <strong>v2.0</strong> trae tarjeta por producto con <strong>promedio ponderado</strong> (costo de salida automático) y una hoja <strong>PEPS</strong> con control de capas/lotes.</p>
<p><em>Actualizado para {YEAR}. Misma guía; plantilla vigente del año.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye el kardex Excel v2.0</h2>
<ul>
<li><strong>Kardex_Promedio</strong>: movimientos con entradas, salidas y saldos; el valor unitario de salida sale del saldo anterior.</li>
<li><strong>Kardex_PEPS</strong>: mismas columnas + panel de capas para consumir primero las entradas más antiguas.</li>
<li><strong>Parametros</strong>: empresa y política de inventario.</li>
<li><strong>Instrucciones</strong>: cuándo usar cada método y conceptos (compra, venta, devoluciones, ajustes).</li>
</ul>
<p><strong>Aviso:</strong> es un <strong>control interno</strong> de existencias. No reemplaza software de inventarios, ni la política contable (NIIF / PCGA) ni los asientos de costo de ventas. Sé consistente: un método por producto.</p>
<h2>Cómo usarlo</h2>
<ol>
<li>Completa empresa y datos del producto (código, unidad, mínimo/máximo).</li>
<li>En <em>Kardex_Promedio</em>, registra inventario inicial y compras (cantidad + valor unitario).</li>
<li>En ventas escribe solo la <strong>cantidad</strong>: el costo unitario se toma del saldo.</li>
<li>Si tu política es PEPS, usa <em>Kardex_PEPS</em>: actualiza capas y escribe el VU de la capa más antigua en cada salida.</li>
<li>Si una venta agota más de una capa, divídela en dos renglones.</li>
<li>Duplica la hoja por cada producto que quieras controlar.</li>
</ol>
<h2>Promedio ponderado vs PEPS</h2>
<ul>
<li><strong>Promedio ponderado</strong>: cada entrada recalcula el costo medio del saldo; todas las salidas usan ese costo hasta la siguiente compra.</li>
<li><strong>PEPS (FIFO)</strong>: salen primero las unidades más antiguas, al costo de esa capa.</li>
<li>No mezcles ambos métodos en el mismo ítem.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Una tarjeta por producto?</h3>
<p>Sí. Duplica la hoja <em>Kardex_Promedio</em> (o PEPS) y cambia código/nombre. Evitas mezclar saldos.</p>
<h3>¿Sirve para el costo de ventas?</h3>
<p>Sí como <strong>soporte</strong>: el valor de las salidas alimenta el cálculo del CMV. El asiento contable lo haces en tu libro o software.</p>
<h3>¿Hay algo más completo para inventarios?</h3>
<p>En <a href="/descargas">/descargas</a> también está el paquete <strong>ADMIX</strong> (control de inventarios). Este kardex es la tarjeta clásica, rápida de enseñar y usar en pyme.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong>. Se guarda como <code>ConTabilizalo_KARDEX_INVENTARIOS_…</code>.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdala. Complementa con la <a href="/plantilla-cuentas-por-pagar-y-cobrar-excel">plantilla de cuentas por pagar y cobrar</a> si llevas cartera junto al inventario.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Formato tarjeta kardex de inventarios en Excel {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Kardex inventarios Excel {YEAR}: promedio ponderado y PEPS, "
            "entradas, salidas y saldo. Descarga gratis la tarjeta v2.0."
        )[:160]
        p["seoTitle"] = f"Kardex inventarios Excel {YEAR} | PEPS y promedio"
        p["seoKeywords"] = [
            "kardex excel",
            "tarjeta kardex inventarios",
            "kardex promedio ponderado",
            "kardex peps excel",
            f"formato kardex inventarios {YEAR}",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
