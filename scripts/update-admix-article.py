# -*- coding: utf-8 -*-
"""Actualiza el artículo hub ADMIX FREE 2.0.0 en posts.json."""
import json
from datetime import datetime
from pathlib import Path

path = Path(__file__).resolve().parents[1] / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "plantilla-admix-inventarios-excel-gratis"
YEAR = datetime.now().year
WA = (
    "https://api.whatsapp.com/send?phone=573124910627"
    "&text=Hola%2C%20quiero%20solicitar%20la%20versi%C3%B3n%20ADMIX%20PRO%20(pago)"
)

body = f"""
<p>Descarga gratis <strong>ADMIX FREE 2.0.0</strong>, la plantilla Excel de Contabilizalo para <strong>control de inventarios</strong>: kardex, productos, documentos, terceros e informes con macros.</p>
<p><a href="#video-guia" title="Ver video paso a paso"><strong>Ver video</strong>: cómo usar ADMIX paso a paso ↓</a></p>
<p><em>Actualizado {YEAR}. Misma intención de búsqueda; plantilla vigente del año en curso.</em></p>
<p>En Contabilizalo priorizamos recursos útiles: instrucciones directas, plantillas listas y avisos claros. El botón <strong>Descargar</strong> abre las versiones (la recomendada arriba).</p>
<p><a href="/descargas" title="Descarga gratis plantilla Excel ADMIX control de inventarios">Ir a la página de descargas</a> o usa el bloque de recursos al final de este artículo.</p>
<h2>Qué incluye ADMIX FREE 2.0.0</h2>
<p>Paquete ZIP con <code>ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm</code>, instructivo y taller. Panel ADMIX, PRODUCTS, CARDEX, DOCUMENTOS, TERCEROS, METODOS_COSTO e informe/export.</p>
<ul>
<li>Motor de costo operativo: <strong>promedio ponderado</strong> (hoja METODOS_COSTO explica PEPS/UEPS como concepto).</li>
<li>Integridad: aviso de stock insuficiente en salidas; no borra productos con movimientos en kardex.</li>
<li>Informes: export limpio e informe interactivo con super-kardex.</li>
<li>Respaldo: macro <code>crearCopiaRespaldo</code> (Alt+F8) o Archivo → Guardar como.</li>
<li>Clics del panel estables (publicación que preserva ActiveX).</li>
</ul>
<p><strong>Aviso:</strong> control <strong>extracontable</strong> / pedagógico. <strong>No</strong> es ERP ni facturación electrónica con CUFE.</p>
<h2>Cómo usarlo en 15 minutos</h2>
<ol>
<li>Descarga el ZIP v2.0.0 y extrae la carpeta.</li>
<li>Abre el <code>.xlsm</code> en Excel (Windows) y habilita macros.</li>
<li>Crea productos y terceros desde el panel.</li>
<li>Registra una entrada y una salida en inventarios (kardex).</li>
<li>Exporta el reporte o abre el informe interactivo.</li>
<li>Haz un respaldo antes de cargas grandes o del cierre de mes.</li>
</ol>
<h2>ADMIX PRO (de pago)</h2>
<p>Compras, ventas, cuentas por cobrar/pagar y config avanzada son <strong>ADMIX PRO</strong> (pago). En la plantilla, esos botones abren <a href="{WA}" title="Solicitar ADMIX PRO por WhatsApp" target="_blank" rel="noopener noreferrer">WhatsApp</a> para solicitarla. FREE sigue siendo descarga directa gratuita.</p>
<h2>Versión clásica (1.0)</h2>
<p>Conservamos el paquete histórico <code>ADMIX_FREE_V1.0.0</code> para quien sigue un video antiguo del curso. Ambas se descargan como <code>ConTabilizalo_NOMBRE_FECHA.ext</code>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Dónde descargo el archivo?</h3>
<p>En <a href="/descargas">/descargas</a> o en «Recursos descargables» de este artículo. Elige <strong>ADMIX FREE v2.0.0</strong>.</p>
<h3>¿Sirve para Colombia?</h3>
<p>Sí como apoyo operativo y pedagógico (kardex, existencias, documentos). Valida tu política de costos y la norma de tu entidad.</p>
<h3>¿ADMIX reemplaza la factura electrónica DIAN?</h3>
<p>No. ADMIX controla inventarios en Excel; la factura con CUFE se emite con un sistema autorizado por la DIAN.</p>
<h3>¿Cómo pido la versión PRO?</h3>
<p>Desde los botones PRO de la plantilla o por <a href="{WA}" title="WhatsApp ADMIX PRO" target="_blank" rel="noopener noreferrer">WhatsApp Contabilizalo</a>. FREE no incluye esas funciones.</p>
<h2>Descarga ahora</h2>
<p>Pulsa <strong>Descargar</strong>, elige <strong>v2.0.0</strong> y guárdala. Complementa con el <a href="/formato-kardex-inventarios-excel-gratis">formato kardex</a> si solo necesitas una tarjeta por producto.</p>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") == slug:
        p["title"] = "Plantilla ADMIX control de inventarios en Excel (gratis)"
        p["bodyHtml"] = body
        p["seoTitle"] = f"ADMIX inventarios Excel gratis {YEAR} | Contabilizalo"
        p["seoDescription"] = (
            f"Descarga ADMIX FREE 2.0.0: kardex, stock e informes en Excel. "
            f"Gratis. PRO de pago por WhatsApp. Actualizado {YEAR}."
        )[:160]
        p["seoKeywords"] = [
            "plantilla admix excel",
            "control inventarios excel macros",
            "kardex excel gratis",
            f"admix inventarios {YEAR}",
            "plantilla inventarios excel gratis",
        ]
        p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        print("updated", slug)
        break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
