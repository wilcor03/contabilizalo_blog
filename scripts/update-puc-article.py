# -*- coding: utf-8 -*-
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "plan-unico-de-cuentas-puc-excel-gratis"
YEAR = datetime.now().year

body = f"""
<p>Descarga el <strong>Plan único de cuentas (PUC) en Excel</strong> v2.0 con el <strong>catálogo de cuentas</strong> del PUC de comerciantes (estructura del Decreto 2650 de 1993), limpio desde el archivo histórico de Contabilizalo: más de <strong>2.400 cuentas</strong> con código, nombre, nivel y naturaleza.</p>
<p><em>Actualizado para {YEAR}.</em></p>
<p>También puedes <a href="/herramientas/puc"><strong>consultar el PUC online</strong></a>: busca por código o nombre, filtra por clase o PyME y mira la naturaleza Débito/Crédito sin abrir Excel.</p>
<p><strong>Aviso NIIF:</strong> bajo la Ley 1314 de 2009 y el DUR 2420, el PUC del Dec. 2650 <strong>no es un plan obligatorio genérico</strong> de presentación: cada entidad puede adaptar su catálogo (CTCP 2018-0157 / 2024-0061). Esta plantilla es una <strong>base práctica</strong> muy usada en Colombia, no un invento de códigos nuevos.</p>
<p>Conservamos la <strong>v1.0 clásica</strong> en el modal. También en <a href="/descargas">/descargas</a>.</p>
<h2>Qué incluye la v2.0</h2>
<ul>
<li><strong>Estructura</strong>: clases, dígitos (1/2/4/6) y grupos del activo.</li>
<li><strong>Catalogo</strong>: listado completo filtrable (código, nombre, nivel, clase, naturaleza).</li>
<li><strong>PyME_sugerido</strong>: subconjunto de cuentas frecuentes para arrancar (tomadas del mismo catálogo).</li>
<li>Marca de cuentas de <strong>ajustes por inflación</strong> (históricas / poco usadas bajo NIIF).</li>
<li>Corrección de un typo del v1 (código 9395).</li>
</ul>
<h2>Estructura del código (igual que el PUC clásico)</h2>
<ul>
<li><strong>1 dígito</strong> — clase (1 activo … 9 orden acreedoras)</li>
<li><strong>2 dígitos</strong> — grupo (ej. 11 disponible)</li>
<li><strong>4 dígitos</strong> — cuenta (ej. 1105 caja)</li>
<li><strong>6 dígitos</strong> — subcuenta (ej. 110505 caja general)</li>
</ul>
<h2>Cómo usarlo</h2>
<ol>
<li>Lee la hoja <em>Estructura</em>.</li>
<li>En <em>Catalogo</em>, filtra por clase o nivel.</li>
<li>Marca «Usar en mi empresa» en las que necesites.</li>
<li>Revisa <em>PyME_sugerido</em> si quieres un arranque corto.</li>
<li>Copia o importa a tu software y adapta auxiliares / NIIF / supervisor.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Sigue vigente el Decreto 2650?</h3>
<p>Como catálogo obligatorio general de presentación bajo NIIF, <strong>no</strong>. Como estructura de referencia práctica, <strong>sí se sigue usando</strong> mucho. Entidades vigiladas pueden tener catálogo propio de su supervisor.</p>
<h3>¿Inventaron cuentas nuevas?</h3>
<p><strong>No.</strong> Las cuentas salen del PUC v1 de Contabilizalo (limpieza + tipografía de error). No agregamos códigos inventados.</p>
<h3>¿Hay PUC online?</h3>
<p>Sí: <a href="/herramientas/puc">consulta gratuita del plan de cuentas</a> con el mismo catálogo. El Excel sigue siendo la mejor opción para filtrar offline o importar.</p>
<h3>¿Dónde descargo?</h3>
<p>Botón <strong>Descargar</strong> o <a href="/descargas">/descargas</a> → <strong>v2.0</strong> (<code>ConTabilizalo_PUC_…</code>).</p>
<h2>Descarga</h2>
<p>Pulsa <strong>Descargar</strong> y elige la <strong>v2.0</strong>.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = f"Plan único de cuentas (PUC) en Excel {YEAR}"
        p["bodyHtml"] = body
        p["seoDescription"] = (
            f"PUC Excel {YEAR}: catálogo de cuentas comerciantes (+2.400), "
            "estructura Dec. 2650, filtro PyME. Base práctica bajo NIIF."
        )[:160]
        p["seoTitle"] = f"PUC Excel {YEAR} | Plan de cuentas Colombia"
        p["seoKeywords"] = [
            "puc excel",
            "plan unico de cuentas",
            "plan de cuentas colombia",
            "puc comerciantes",
            f"puc excel {YEAR}",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
