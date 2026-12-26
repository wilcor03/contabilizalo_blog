/**
 * Avisos cortos en artículos que ya explican la regla anterior.
 * Se inyectan al renderizar, porque producción lee Sanity.
 */

const MARKER = 'reforma-2026-aviso';

const RETENCION_2027_NOTICE =
  '<p><strong>Pagos de 2027:</strong> la tabla laboral empieza a retener por encima de 65 UVT al mes, con 9% entre 65 y 95 UVT. La descarga está en <a href="/tabla-retencion-en-la-fuente-excel">tabla de retención en Excel</a>. Guía: <a href="/tabla-retencion-laboral">tabla de retención 2027</a>.</p>';

const NOTICES: Record<string, string> = {
  'quienes-deben-pagar-los-aportes-parafiscales':
    '<p><strong>Desde el 1 de enero de 2027:</strong> la exoneración de salud del empleador, SENA e ICBF cubre salarios de hasta 3 SMMLV. Por encima, esos aportes se calculan solo sobre el exceso. La regla de hoy, de menos de 10 SMMLV, sigue hasta el 31 de diciembre de 2026. Guía: <a href="/exoneracion-parafiscales">exoneración de parafiscales 2027</a>.</p>',
  'retencion-en-la-fuente-a-trabajadores': RETENCION_2027_NOTICE,
  'tabla-art-383-y-su-aplicacion-practica': RETENCION_2027_NOTICE,
  'rete-fuente-a-trabajadores-procedimiento-1': RETENCION_2027_NOTICE,
  'cuales-son-las-deducciones-y-las-rentas-exentas':
    '<p><strong>Año gravable 2027:</strong> la renta exenta del 25% queda limitada a 630 UVT al año y el límite global de rentas exentas y deducciones baja a 1.180 UVT. Los dependientes quedan en 40 UVT cada uno, hasta cuatro. La declaración que se presenta en 2027 es del año gravable 2026 y usa los topes actuales. La tabla nueva está en <a href="/tabla-renta-personas">tabla de renta personas naturales 2027</a>. Los dividendos de ese año están en <a href="/dividendos-personas-naturales">impuesto a los dividendos 2027</a>.</p>',
  'que-es-el-regimen-simple-de-tributacion':
    '<p><strong>Desde el 1 de enero de 2027:</strong> cambian reglas del régimen SIMPLE. La tarifa general de las sociedades se queda en 35%, y la sobretasa se explica en <a href="/sobretasa-renta-empresas">sobretasa de renta de empresas</a>. Estado de la ley: <a href="/reforma-tributaria-colombia">reforma tributaria 2026</a>.</p>',
  'impuesto-nacional-al-consumo':
    '<p><strong>Licores:</strong> además del impuesto al consumo, quedan gravados con IVA. Es 5% desde la promulgación y durante los cuatro meses siguientes; después, 19%. La cerveza no entra en esa regla. Guía: <a href="/iva-licores">IVA de licores y vinos 2027</a>.</p>',
};

type ReformaSeo = {
  title?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
};

/** La descarga vigente es la tabla de 2027. */
const SEO: Record<string, ReformaSeo> = {
  'tabla-retencion-en-la-fuente-excel': {
    title: 'Tabla de retención en la fuente 2027 en Excel (descarga actualizada)',
    seoTitle: 'Descargar tabla retención en la fuente Excel 2027 actualizada',
    seoDescription:
      'Descarga la tabla de retención en la fuente 2027 en Excel: salarios desde 65 UVT, bases del Decreto 572 y tarifas. Rangos en UVT.',
    seoKeywords: [
      'tabla retencion en la fuente 2027',
      'descargar tabla retencion excel 2027',
      'tabla retefuente 2027 actualizada',
      'retencion en la fuente excel gratis',
      'tabla retencion salarios art 383',
    ],
  },
  'tabla-art-383-y-su-aplicacion-practica': {
    seoTitle: 'Tabla del artículo 383: cómo leer la retención a asalariados',
    seoDescription:
      'La tabla del artículo 383 se lee en UVT. En pagos de 2026, hasta 95 UVT la retención es cero. En pagos de 2027 el primer tramo gravado empieza en 65 UVT.',
    seoKeywords: [
      'tabla articulo 383',
      'como se aplica la tabla del articulo 383',
      'retencion asalariados articulo 383',
    ],
  },
};

export const RETENCION_EXCEL_2027_BODY = `<p><strong>Respuesta rápida:</strong> la tabla de retención en la fuente 2027 se descarga en Excel. Para los pagos desde el 1 de enero de 2027, la retención de salarios empieza cuando el ingreso laboral gravable pasa de 65 UVT al mes. Entre más de 65 y 95 UVT la tarifa es 9%. Las bases de compras y servicios siguen en UVT. La UVT 2027 todavía no es oficial, así que esta tabla no se pasa a pesos.</p>
<p>Pulsa <strong>Descargar</strong> en esta página. El archivo también está en <a href="/descargas">/descargas</a>. La explicación del cambio laboral está en <a href="/tabla-retencion-laboral">tabla de retención 2027</a>.</p>
<h2>Descargar tabla de retención en la fuente 2027</h2>
<p>La versión recomendada es la 3.0. Trae los conceptos más usados, la tabla del artículo 383 para pagos de 2027 y la tabla de la Fuerza Pública. El nombre al guardar es <code>ConTabilizalo_TABLA_RETENCION_FUENTE_FECHA.xlsx</code>.</p>
<p>Los pagos hasta el 31 de diciembre de 2026 se cierran con la UVT de 2026, $52.374, y con la tabla laboral que empieza en 95 UVT. Ese archivo queda en la versión 2.0 del mismo botón.</p>
<h2>Qué cambia en 2027</h2>
<p>La Ley 2646 de 2026, artículo 53, reemplaza el artículo 383 del Estatuto Tributario. La tabla nueva se lee sobre los pagos de 2027. Hasta 65 UVT la tarifa es 0%. El cambio frente a la tabla anterior está entre 65 y 95 UVT: en 2026 ese tramo no retenía; en 2027 retiene 9%.</p>
<p>Las bases mínimas de compras y servicios no las cambió esa ley. Siguen las del Decreto 572 de 2025: compras 10 UVT y servicios 2 UVT. El peso de esas bases cambia cuando cambie la UVT.</p>
<h2>Tabla del artículo 383 para pagos de 2027</h2>
<p>No compares el salario bruto con estos rangos. Primero se depura el ingreso laboral gravable del mes. La fórmula deja el resultado en UVT.</p>
<table>
<thead><tr><th>Desde</th><th>Hasta</th><th>Tarifa</th><th>Retención</th></tr></thead>
<tbody>
<tr><td>0</td><td>65 UVT</td><td>0%</td><td>0</td></tr>
<tr><td>Más de 65</td><td>95 UVT</td><td>9%</td><td>(Ingreso en UVT − 65) × 9%</td></tr>
<tr><td>Más de 95</td><td>150 UVT</td><td>19%</td><td>(Ingreso − 95 UVT) × 19% + 3 UVT</td></tr>
<tr><td>Más de 150</td><td>360 UVT</td><td>28%</td><td>(Ingreso − 150 UVT) × 28% + 13 UVT</td></tr>
<tr><td>Más de 360</td><td>640 UVT</td><td>33%</td><td>(Ingreso − 360 UVT) × 33% + 72 UVT</td></tr>
<tr><td>Más de 640</td><td>945 UVT</td><td>35%</td><td>(Ingreso − 640 UVT) × 35% + 164 UVT</td></tr>
<tr><td>Más de 945</td><td>2.300 UVT</td><td>37%</td><td>(Ingreso − 945 UVT) × 37% + 271 UVT</td></tr>
<tr><td>Más de 2.300</td><td>En adelante</td><td>39%</td><td>(Ingreso − 2.300 UVT) × 39% + 772 UVT</td></tr>
</tbody>
</table>
<p>El parágrafo 4 deja a las Fuerzas Militares y a la Policía Nacional con la tabla que empieza a retener por encima de 95 UVT. Esa tabla está en la hoja Fuerza_Publica.</p>
<h2>Bases y tarifas de otros conceptos</h2>
<p>Estas bases se leen en UVT. Cuando la DIAN publique la UVT 2027, se multiplican por ese valor. El convertidor está en <a href="/herramientas/convertidor-uvt">convertidor de UVT</a>.</p>
<table>
<thead><tr><th>Concepto</th><th>Base</th><th>Tarifa</th></tr></thead>
<tbody>
<tr><td>Compras generales, declarante de renta</td><td>10 UVT</td><td>2,5%</td></tr>
<tr><td>Compras generales, no declarante</td><td>10 UVT</td><td>3,5%</td></tr>
<tr><td>Servicios generales, declarante</td><td>2 UVT</td><td>4%</td></tr>
<tr><td>Servicios generales, no declarante</td><td>2 UVT</td><td>6%</td></tr>
<tr><td>Honorarios o comisiones, persona jurídica</td><td>Sin base mínima</td><td>11%</td></tr>
<tr><td>Honorarios o comisiones, persona natural, pagos del año hasta 3.300 UVT</td><td>Sin base mínima</td><td>10%</td></tr>
<tr><td>Honorarios o comisiones, persona natural, pagos del año por encima de 3.300 UVT</td><td>Sin base mínima</td><td>11%</td></tr>
<tr><td>Arrendamiento de inmuebles</td><td>10 UVT</td><td>3,5%</td></tr>
<tr><td>Arrendamiento de muebles</td><td>Sin base mínima</td><td>4%</td></tr>
</tbody>
</table>
<p>La hoja Conceptos_2027 trae también transporte, productos agrícolas, café y hospedaje. La retención se calcula sobre el pago antes de IVA, cuando el IVA está discriminado.</p>
<h2>Cómo usar el Excel</h2>
<ol>
<li>Abre la hoja Instrucciones.</li>
<li>Para un salario de 2027, usa Art383_Salarios_2027.</li>
<li>Si el pago es de la Fuerza Pública, usa Fuerza_Publica.</li>
<li>Para compras, servicios, honorarios o arriendos, usa Conceptos_2027.</li>
<li>Pasa la base a UVT solo cuando tengas la UVT oficial del año del pago.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Dónde descargo la tabla de retención en la fuente 2027 en Excel?</h3>
<p>En este artículo, con el botón Descargar, o en <a href="/descargas">/descargas</a>. La versión recomendada es la 3.0.</p>
<h3>¿Por qué la tabla 2027 no está en pesos?</h3>
<p>Porque la UVT 2027 todavía no tiene resolución oficial. Los rangos y las bases ya se pueden leer en UVT. El peso se calcula cuando la DIAN publique ese valor.</p>
<h3>¿Qué hago con un pago de diciembre de 2026?</h3>
<p>Ese pago usa la UVT de 2026 y la tabla laboral que empieza en 95 UVT. El archivo de ese cierre es la versión 2.0.</p>
<h3>¿El Excel reemplaza el software del agente retenedor?</h3>
<p>No. Es una tabla de consulta. La nómina o el ERP se parametrizan con la norma vigente.</p>
<h2>Fuentes</h2>
<ul>
<li>Ley 2646 de 2026, artículo 53, que modifica el artículo 383 del Estatuto Tributario.</li>
<li>Decreto 572 de 2025, bases de compras y servicios.</li>
<li>Resolución DIAN 000238 de 2025, UVT 2026 de $52.374, para el cierre de pagos de 2026.</li>
</ul>
<p><strong>Aviso:</strong> contenido informativo. Confirma la norma antes de practicar retenciones.</p>`;

export function withReformaSeo<
  T extends {
    title?: string;
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string[];
  },
>(slug: string | undefined, post: T): T {
  if (!slug) return post;
  const seo = SEO[slug];
  if (!seo) return post;
  return { ...post, ...seo };
}

export function withReformaNotice(slug: string | undefined, html: string | undefined): string {
  let body = html || '';
  if (!slug) return body;
  if (slug === 'tabla-retencion-en-la-fuente-excel') body = RETENCION_EXCEL_2027_BODY;
  const notice = NOTICES[slug];
  if (!notice || body.includes(MARKER)) return body;
  return `<!-- ${MARKER} -->\n${notice}\n${body}`;
}
