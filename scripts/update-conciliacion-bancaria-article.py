# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "formato-conciliacion-bancaria-excel-gratis"
YEAR = datetime.now().year

body = f"""
<p>Si necesitas un <strong>formato de conciliación bancaria en Excel gratis</strong> para cuadrar el extracto del banco con tus libros (auxiliar de bancos / cuenta 1110), la plantilla <strong>v2.0</strong> sigue el método clásico usado en pymes colombianas: extracto ajustado vs libros ajustado hasta diferencia cero.</p>
<p><em>Actualizado para {YEAR}. Misma guía; cifras y plantilla vigentes del año.</em></p>
<p>Descárgala con el botón de este artículo o desde <a href="/descargas" title="Descargas Contabilizalo">/descargas</a>. Conservamos la <strong>versión 1.0 clásica</strong>.</p>
<h2>Qué incluye la conciliación bancaria Excel v2.0</h2>
<ul>
<li><strong>Conciliacion</strong>: informe imprimible con saldo extracto, depósitos en tránsito, cheques no cobrados, saldo libros, notas crédito/débito, errores y cuadre automático (OK / REVISAR).</li>
<li><strong>Partidas</strong>: detalle de consignaciones en tránsito, cheques en circulación, intereses/comisiones; los totales alimentan el informe.</li>
<li><strong>Extracto</strong> y <strong>Libros</strong>: hojas para pegar o capturar movimientos del periodo.</li>
<li><strong>Empresa</strong> e <strong>Instrucciones</strong>: datos de la cuenta y pasos del método clásico.</li>
</ul>
<p><strong>Aviso:</strong> es <strong>control interno contable</strong>. Cruza siempre con el extracto oficial del banco y archívalo. No importa movimientos automáticamente ni reemplaza tu software contable.</p>
<h2>Cómo cuadrar el periodo</h2>
<ol>
<li>Completa <em>Empresa</em> (banco, número de cuenta, PUC 1110).</li>
<li>Indica fecha de corte y saldos de extracto y libros en <em>Conciliacion</em>.</li>
<li>Lista en <em>Partidas</em> los depósitos en tránsito y los cheques girados no cobrados.</li>
<li>Registra comisiones, GMF/IVA bancario e intereses que el banco ya aplicó y tú aún no contabilizaste.</li>
<li>Revisa que la diferencia sea <strong>$0</strong> (mensaje «OK — conciliación cuadrada»).</li>
<li>Contabiliza lo pendiente y guarda el Excel con el PDF del extracto.</li>
</ol>
<h2>Partidas típicas en Colombia</h2>
<ul>
<li><strong>Depósitos en tránsito</strong>: consignaciones o TEF que ya registraste y el banco abona después del corte.</li>
<li><strong>Cheques no cobrados</strong>: cheques emitidos que el beneficiario aún no cobra.</li>
<li><strong>Notas débito</strong>: comisiones, cuotas de manejo, intereses de sobregiro, GMF u otros cargos del extracto.</li>
<li><strong>Notas crédito</strong>: intereses ganados u otros abonos del banco no contabilizados.</li>
</ul>
<h2>Preguntas frecuentes</h2>
<h3>¿Con qué frecuencia debo conciliar?</h3>
<p>Lo habitual en pymes es <strong>mensual</strong> (al cierre). Si hay mucho movimiento en efectivo/cheques, semanal reduce sorpresas.</p>
<h3>¿Sirve si uso Siigo, Alegra u otro software?</h3>
<p>Sí: exporta el auxiliar de bancos a la hoja <em>Libros</em> (o captura los saldos) y pega el extracto en <em>Extracto</em>. El informe formal vive en <em>Conciliacion</em>.</p>
<h3>¿Dónde descargo el archivo?</h3>
<p>En este artículo (botón <strong>Descargar</strong>) o en <a href="/descargas">/descargas</a>. Elige la <strong>v2.0</strong> (recomendada). Se guarda como <code>ConTabilizalo_CONCILIACION_BANCARIA_…</code>.</p>
<h2>Descarga el formato</h2>
<p>Pulsa <strong>Descargar</strong>, elige la <strong>v2.0</strong> y guárdalo. También puedes ver el ejemplo/diligenciado en el hub de <a href="/descargas">descargas</a> si quieres contrastar casos.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Formato de conciliación bancaria en Excel gratis {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"Descarga el formato de conciliación bancaria Excel {YEAR}: extracto vs libros, "
            "cheques no cobrados, depósitos en tránsito y cuadre a cero."
        )[:160]
        p["seoTitle"] = f"Formato conciliación bancaria Excel gratis {YEAR}"
        p["seoKeywords"] = [
            "formato conciliacion bancaria excel",
            "plantilla conciliacion bancaria",
            "conciliacion banco extracto",
            f"formato conciliación bancaria excel {YEAR}",
            f"descargar conciliación bancaria {YEAR}",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
