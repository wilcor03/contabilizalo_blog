# -*- coding: utf-8 -*-
import json
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-nomina-excel-gratis-colombia"

body = """
<p>Si necesitas un <strong>formato de nómina en Excel gratis</strong> para liquidar el mes o la quincena en una pyme colombiana, esta plantilla <strong>v2.0</strong> está pensada para usarse de verdad: parámetros del año, empleados, novedades, neto a pagar y costo del empleador.</p>
<p>Descárgala desde el botón de este artículo o desde <a href="/descargas" title="Descargar formato nómina Excel">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong> por si ya la conocías.</p>
<h2>Qué incluye la nómina Excel v2.0</h2>
<ul>
<li><strong>Parámetros</strong>: SMMLV y auxilio de transporte 2026, tarifas de salud/pensión, ARL, caja, SENA, ICBF y provisiones. Editable cada año.</li>
<li><strong>Empleados</strong>: maestro con sueldo, auxilio Sí/No, EPS, fondo y estado activo.</li>
<li><strong>Nómina</strong>: liquidación del periodo (días, horas extras, comisiones, deducciones). Calcula salario del periodo, auxilio, IBC, aportes del trabajador y neto.</li>
<li><strong>Costo empleador</strong>: pensión 12%, ARL, caja 4%, salud/SENA/ICBF según exoneración art. 114-1 ET, más provisiones de cesantías, prima y vacaciones.</li>
<li><strong>Instrucciones</strong>: pasos claros para repetir el proceso cada mes o quincena.</li>
</ul>
<p><strong>Aviso:</strong> referencia CST y práctica colombiana. No reemplaza un software de nómina electrónica ni la asesoría de tu contador.</p>
<h2>Cómo liquidar el periodo</h2>
<ol>
<li>Actualiza cifras en <em>Parámetros</em> (SMMLV, auxilio, exoneración 114-1, clase ARL).</li>
<li>Mantén el maestro en <em>Empleados</em>.</li>
<li>En <em>Nómina</em>, ajusta días y novedades; el resto se calcula solo.</li>
<li>Revisa <em>Costo empleador</em> para aportes y provisiones antes de pagar.</li>
</ol>
<h2>Cifras de referencia 2026</h2>
<p>SMMLV <strong>$1.750.905</strong> y auxilio de transporte <strong>$249.095</strong> (Decretos 1469 y 1470 de 2025). Auxilio hasta 2 SMMLV. Confirma siempre la norma vigente.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Sirve para quincena?</h3>
<p>Sí: en Parámetros pon tipo Quincenal y días = 15 (o los días del periodo).</p>
<h3>¿Qué es el IBC en la plantilla?</h3>
<p>Se estima como total devengado menos auxilio de transporte, con piso del mínimo proporcional a los días. Úsalo como apoyo; valida casos especiales (incapacidades, vacaciones, etc.).</p>
<h3>¿La exoneración 114-1 está contemplada?</h3>
<p>Sí, como opción Sí/No en Parámetros: si aplica, salud empleador, SENA e ICBF quedan en cero para quienes ganan menos de 10 SMMLV.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> (recomendada) y guarda el archivo. Más plantillas en el hub de <a href="/descargas">descargas</a>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["bodyHtml"] = body
        p["seoDescription"] = (
            "Descarga el formato de nómina Excel v2.0 para pymes en Colombia: "
            "liquidación mensual o quincenal, IBC, aportes, art. 114-1 y provisiones."
        )[:160]
        p["seoTitle"] = "Formato nómina Excel gratis Colombia v2.0 | PyME"
        p["_updatedAt"] = "2026-12-09 15:30:00"
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
