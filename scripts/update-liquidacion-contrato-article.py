# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "plantilla-liquidacion-contrato-trabajo-excel"
YEAR = datetime.now().year

body = f"""
<p>Si necesitas una <strong>plantilla de liquidación de contrato de trabajo en Excel</strong> para Colombia, la <strong>v2.0</strong> calcula cesantías, intereses, prima, vacaciones e indemnización opcional (art. 64 CST), con parámetros SMMLV y auxilio {YEAR}.</p>
<p><em>Actualizado para {YEAR}. Misma guía; cifras y plantilla vigentes del año.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong> (.xls).</p>
<h2>Qué incluye la liquidación Excel v2.0</h2>
<ul>
<li><strong>Liquidacion</strong>: hoja imprimible con empleador, trabajador, fechas, motivo, bases, conceptos y total a pagar.</li>
<li><strong>Parametros</strong>: SMMLV {YEAR} ($1.750.905), auxilio de transporte ($249.095) y datos de la empresa.</li>
<li><strong>Instrucciones</strong>: qué se paga siempre, cuándo hay indemnización y cómo no mezclar bases.</li>
</ul>
<p><strong>Aviso:</strong> es una <strong>herramienta de apoyo</strong> al CST. Confirma el caso (justa causa, término fijo, salario variable, etc.) con tu contador o abogado. No reemplaza la liquidación firmada ni el pago a seguridad social / fondo de cesantías.</p>
<h2>Cómo usarla</h2>
<ol>
<li>Revisa <em>Parametros</em> (SMMLV y auxilio del año).</li>
<li>En <em>Liquidacion</em>, completa nombre, cédula, fechas de ingreso y retiro, tipo de contrato y motivo.</li>
<li>Indica salario mensual; el auxilio se sugiere solo si el salario es ≤ 2 SMMLV.</li>
<li>Revisa los días del año y del semestre (puedes editarlos).</li>
<li>Si aplica indemnización (p. ej. despido sin justa causa), marca <strong>Sí</strong> en «¿Paga indemnización?».</li>
<li>Revisa el total, firma y archiva con el comprobante de pago.</li>
</ol>
<h2>Qué se liquida (Colombia)</h2>
<ul>
<li><strong>Cesantías</strong> del año en curso: base (salario + auxilio si aplica) × días / 360.</li>
<li><strong>Intereses</strong> 12% anual proporcional sobre esas cesantías.</li>
<li><strong>Prima</strong> proporcional del semestre: misma base × días del semestre / 360.</li>
<li><strong>Vacaciones</strong> compensadas: salario ordinario (sin auxilio) × días / 720.</li>
<li><strong>Indemnización</strong> art. 64: solo si la activas; tramos &lt;10 SMMLV (30+20) o ≥10 SMMLV (20+15), simplificados para contrato indefinido.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Si el trabajador renuncia hay indemnización?</h3>
<p>Por regla general <strong>no</strong>. Igual se pagan cesantías, intereses, prima y vacaciones causadas. Pon motivo Renuncia e indemnización = No.</p>
<h3>¿El auxilio de transporte entra en todo?</h3>
<p>No. Entra en cesantías, intereses y prima (si aplica el tope de 2 SMMLV). <strong>No</strong> entra en vacaciones ni en la base de indemnización.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong>. Se guarda como <code>ConTabilizalo_LIQUIDACION_CONTRATO_…</code>.</p>
<h2>Descarga la plantilla</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdala. También puedes usar el <a href="/formato-nomina-excel-gratis-colombia">formato de nómina</a> para el día a día.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Plantilla liquidación de contrato de trabajo en Excel {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Plantilla liquidación laboral Excel {YEAR}: cesantías, prima, vacaciones, "
            "intereses e indemnización art. 64. SMMLV y auxilio Colombia."
        )[:160]
        p["seoTitle"] = f"Liquidación de contrato Excel {YEAR} | Prestaciones"
        p["seoKeywords"] = [
            "liquidacion contrato laboral",
            "plantilla liquidacion contrato excel",
            "cesantias prima vacaciones excel",
            f"liquidación laboral excel {YEAR}",
            f"plantilla liquidación contrato {YEAR}",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
