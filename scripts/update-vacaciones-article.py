# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "plantilla-calculo-vacaciones-excel-gratis"
YEAR = datetime.now().year

body = f"""
<p>Si buscas una <strong>plantilla para cálculo de vacaciones en Excel</strong> (Colombia), la <strong>v2.0</strong> calcula días causados, valor de <strong>disfrute</strong> y <strong>compensación en dinero</strong>, con base salarial <strong>sin auxilio de transporte</strong>.</p>
<p><em>Actualizado para {YEAR}. Misma guía; plantilla y referencias CST vigentes.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong> con ejemplos didácticos.</p>
<h2>Qué incluye la plantilla de vacaciones Excel v2.0</h2>
<ul>
<li><strong>Calculo</strong>: trabajador, fechas, modalidad (Disfrute / Compensación), días causados y total a pagar.</li>
<li><strong>Promedio</strong>: asistente mensual para salario variable, horas extras y recargos.</li>
<li><strong>Parametros</strong>: datos de la empresa y cifras de referencia {YEAR}.</li>
<li><strong>Instrucciones</strong>: disfrute vs compensación, qué no descontar del periodo y límites.</li>
</ul>
<p><strong>Aviso:</strong> herramienta de apoyo al <strong>Código Sustantivo del Trabajo</strong> (arts. 186–192 y Ley 995/2005). No reemplaza nómina ni asesoría laboral. Confirma tu caso (salario integral, colectivas, acumulación) con tu contador o abogado.</p>
<h2>Cómo usarla</h2>
<ol>
<li>Revisa <em>Parametros</em> (empresa).</li>
<li>En <em>Calculo</em>, indica fecha de ingreso, fecha de corte o inicio de vacaciones y la modalidad.</li>
<li>Pon el salario ordinario. El auxilio queda en <strong>$0</strong> a propósito: <strong>no entra en la base</strong>.</li>
<li>Si hay variables, completa <em>Promedio</em> o elige incluirlas con Sí/No.</li>
<li>En disfrute, ajusta los días hábiles a tomar; en compensación se usa el cálculo de días causados.</li>
<li>Revisa el total, firma el aviso (15 días de anticipación — art. 187) y archiva.</li>
</ol>
<h2>Fórmulas clave (Colombia)</h2>
<ul>
<li><strong>Días causados</strong>: días laborados (base 360) × 15 / 360.</li>
<li><strong>Disfrute</strong>: base / 30 × días hábiles a disfrutar (15 por año cumplido).</li>
<li><strong>Compensación en dinero</strong>: base × días laborados / 720 (equivalente a medio mes por año completo).</li>
<li><strong>Base</strong>: salario ordinario (+ variables según modalidad). <strong>Sin</strong> auxilio de transporte.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿El auxilio de transporte entra en vacaciones?</h3>
<p><strong>No.</strong> La base de vacaciones no incluye el auxilio. Sí puede entrar en cesantías y prima (ver <a href="/plantilla-liquidacion-contrato-trabajo-excel">liquidación de contrato</a>).</p>
<h3>¿Disfrute y compensación usan la misma base?</h3>
<p>No siempre. En disfrute con salario fijo suele bastar el ordinario; en compensación en dinero suelen incluirse HE, recargos y comisiones. La plantilla lo separa por modalidad.</p>
<h3>¿Cuántos días mínimos debo disfrutar?</h3>
<p>Al menos <strong>6 días hábiles continuos</strong> no acumulables (art. 190 CST). El resto puede acumularse según acuerdo y límites legales.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong>. Se guarda como <code>ConTabilizalo_VACACIONES_…</code>.</p>
<h2>Descarga la plantilla</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdala. Para el día a día laboral también tienes el <a href="/formato-nomina-excel-gratis-colombia">formato de nómina</a> y la <a href="/plantilla-liquidacion-contrato-trabajo-excel">liquidación de contrato</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Plantilla para cálculo de vacaciones en Excel {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Plantilla vacaciones Excel {YEAR}: disfrute y compensación en dinero, "
            "días causados CST, base sin auxilio. Descarga gratis v2.0."
        )[:160]
        p["seoTitle"] = f"Cálculo de vacaciones Excel {YEAR} | Plantilla gratis"
        p["seoKeywords"] = [
            "calculo vacaciones excel",
            "plantilla vacaciones laboral",
            "vacaciones compensadas excel",
            f"cálculo vacaciones excel {YEAR}",
            f"plantilla vacaciones colombia {YEAR}",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
