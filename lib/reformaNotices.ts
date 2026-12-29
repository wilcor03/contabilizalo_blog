/**
 * Avisos cortos en artículos que ya explican la regla anterior.
 * Se inyectan al renderizar, porque producción lee Sanity.
 */

const MARKER = 'reforma-2026-aviso';

const RETENCION_2027_NOTICE =
  '<p><strong>Pagos de 2027:</strong> la tabla laboral empieza a retener por encima de 65 UVT al mes, con 9% entre 65 y 95 UVT. La descarga está en <a href="/tabla-retencion-en-la-fuente-excel">tabla de retención en Excel</a>. Guía: <a href="/tabla-retencion-laboral">retención en la fuente a trabajadores 2027</a>.</p>';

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
      'Descarga la tabla de retención en la fuente 2027 en Excel. UVT $55.673, bases en pesos y salarios desde 65 UVT.',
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

export const RETENCION_EXCEL_2027_BODY = `<p><strong>Respuesta rápida:</strong> la tabla de retención en la fuente 2027 se descarga en Excel. La UVT 2027 es $55.673. Con esa UVT, la base de compras es $557.000 y la de servicios es $111.000. La retención de salarios empieza cuando el ingreso laboral gravable pasa de 65 UVT, unos $3.619.000.</p>
<p>Pulsa <strong>Descargar</strong> en esta página. El archivo también está en <a href="/descargas">/descargas</a>. La explicación de la retención a trabajadores está en <a href="/tabla-retencion-laboral">retención en la fuente a trabajadores 2027</a>.</p>
<h2>Descargar tabla de retención en la fuente 2027</h2>
<p>La versión recomendada es la 3.1. Trae los conceptos más usados, la tabla del artículo 383 para pagos de 2027 y la tabla de la Fuerza Pública, en UVT y en pesos. El nombre al guardar es <code>ConTabilizalo_TABLA_RETENCION_FUENTE_FECHA.xlsx</code>.</p>
<p>Los pagos hasta el 31 de diciembre de 2026 se cierran con la UVT de 2026, $52.374, y con la tabla laboral que empieza en 95 UVT. Ese archivo queda en la versión 2.0 del mismo botón.</p>
<p>La UVT 2027 quedó en $55.673 por la Resolución DIAN 000045 del 23 de diciembre de 2026, publicada en el Diario Oficial 53.733. En 2027, la retención de salarios empieza cuando el ingreso laboral gravable pasa de 65 UVT al mes. Entre más de 65 y 95 UVT la tarifa es 9%. Las bases de compras y servicios siguen las del Decreto 572 de 2025: compras 10 UVT y servicios 2 UVT.</p>
<h2>Bases y tarifas de otros conceptos</h2>
<p>Las bases de la norma están en UVT. Para pasarlas a pesos se multiplica por $55.673 y se aproxima como dice el artículo 868 del Estatuto Tributario: por encima de $10.000, al múltiplo de mil más cercano. El convertidor está en <a href="/herramientas/convertidor-uvt">convertidor de UVT</a>.</p>
<table>
<thead><tr><th>Concepto</th><th>Base</th><th>Base en pesos</th><th>Tarifa</th></tr></thead>
<tbody>
<tr><td>Compras generales, declarante de renta</td><td>10 UVT</td><td>$557.000</td><td>2,5%</td></tr>
<tr><td>Compras generales, no declarante</td><td>10 UVT</td><td>$557.000</td><td>3,5%</td></tr>
<tr><td>Servicios generales, declarante</td><td>2 UVT</td><td>$111.000</td><td>4%</td></tr>
<tr><td>Servicios generales, no declarante</td><td>2 UVT</td><td>$111.000</td><td>6%</td></tr>
<tr><td>Honorarios o comisiones, persona jurídica</td><td>Sin base mínima</td><td>—</td><td>11%</td></tr>
<tr><td>Honorarios o comisiones, persona natural, pagos del año hasta 3.300 UVT</td><td>Sin base mínima</td><td>—</td><td>10%</td></tr>
<tr><td>Honorarios o comisiones, persona natural, pagos del año por encima de 3.300 UVT</td><td>Sin base mínima</td><td>—</td><td>11%</td></tr>
<tr><td>Arrendamiento de inmuebles</td><td>10 UVT</td><td>$557.000</td><td>3,5%</td></tr>
<tr><td>Arrendamiento de muebles</td><td>Sin base mínima</td><td>—</td><td>4%</td></tr>
</tbody>
</table>
<p>La hoja Conceptos_2027 trae también transporte, productos agrícolas, café y hospedaje. Transporte de carga y hospedaje usan base de 2 UVT, $111.000. Transporte de pasajeros usa 10 UVT, $557.000. Productos agrícolas y café usan 70 UVT, $3.897.000. El salto de honorarios de persona natural, de 10% a 11%, queda en 3.300 UVT al año, $183.721.000. La retención se calcula sobre el pago antes de IVA, cuando el IVA está discriminado.</p>
<h2>Tabla del artículo 383 para pagos de 2027</h2>
<table>
<thead><tr><th>Desde</th><th>Hasta</th><th>Desde en pesos</th><th>Hasta en pesos</th><th>Tarifa</th><th>Retención</th></tr></thead>
<tbody>
<tr><td>0</td><td>65 UVT</td><td>$0</td><td>$3.619.000</td><td>0%</td><td>0</td></tr>
<tr><td>Más de 65</td><td>95 UVT</td><td>$3.619.000</td><td>$5.289.000</td><td>9%</td><td>(Ingreso en UVT − 65) × 9%</td></tr>
<tr><td>Más de 95</td><td>150 UVT</td><td>$5.289.000</td><td>$8.351.000</td><td>19%</td><td>(Ingreso − 95 UVT) × 19% + 3 UVT</td></tr>
<tr><td>Más de 150</td><td>360 UVT</td><td>$8.351.000</td><td>$20.042.000</td><td>28%</td><td>(Ingreso − 150 UVT) × 28% + 13 UVT</td></tr>
<tr><td>Más de 360</td><td>640 UVT</td><td>$20.042.000</td><td>$35.631.000</td><td>33%</td><td>(Ingreso − 360 UVT) × 33% + 72 UVT</td></tr>
<tr><td>Más de 640</td><td>945 UVT</td><td>$35.631.000</td><td>$52.611.000</td><td>35%</td><td>(Ingreso − 640 UVT) × 35% + 164 UVT</td></tr>
<tr><td>Más de 945</td><td>2.300 UVT</td><td>$52.611.000</td><td>$128.048.000</td><td>37%</td><td>(Ingreso − 945 UVT) × 37% + 271 UVT</td></tr>
<tr><td>Más de 2.300</td><td>En adelante</td><td>$128.048.000</td><td>En adelante</td><td>39%</td><td>(Ingreso − 2.300 UVT) × 39% + 772 UVT</td></tr>
</tbody>
</table>
<p>No compares el salario bruto con estos rangos. Primero se depura el ingreso laboral gravable del mes y se divide entre $55.673. La fórmula deja el resultado en UVT. Los pesos de la tabla aproximan cada corte en UVT con el artículo 868. El parágrafo 4 deja a las Fuerzas Militares y a la Policía Nacional con la tabla que empieza a retener por encima de 95 UVT. Esa tabla está en la hoja Fuerza_Publica.</p>
<h2>Cómo usar el Excel</h2>
<ol>
<li>Abre la hoja Instrucciones. La UVT 2027 está en $55.673.</li>
<li>Para un salario de 2027, usa Art383_Salarios_2027.</li>
<li>Si el pago es de la Fuerza Pública, usa Fuerza_Publica.</li>
<li>Para compras, servicios, honorarios o arriendos, usa Conceptos_2027.</li>
<li>Compara el pago con la base en pesos de esa hoja. Si el pago no llega a la base, no hay retención por ese concepto.</li>
</ol>
<h2>Preguntas frecuentes</h2>
<h3>¿Dónde descargo la tabla de retención en la fuente 2027 en Excel?</h3>
<p>En este artículo, con el botón Descargar, o en <a href="/descargas">/descargas</a>. La versión recomendada es la 3.1.</p>
<h3>¿Cuánto vale la UVT 2027 para esta tabla?</h3>
<p>$55.673, según la Resolución DIAN 000045 de 2026. Las bases en pesos ya incluyen la aproximación del artículo 868.</p>
<h3>¿Qué hago con un pago de diciembre de 2026?</h3>
<p>Ese pago usa la UVT de 2026 y la tabla laboral que empieza en 95 UVT. El archivo de ese cierre es la versión 2.0.</p>
<h3>¿El Excel reemplaza el software del agente retenedor?</h3>
<p>No. Es una tabla de consulta. La nómina o el ERP se parametrizan con la norma vigente.</p>
<h2>Fuentes</h2>
<ul>
<li>Ley 2646 de 2026, artículo 53, que modifica el artículo 383 del Estatuto Tributario.</li>
<li>Decreto 572 de 2025, bases de compras y servicios.</li>
<li>Resolución DIAN 000045 de 2026, UVT 2027 de $55.673. Diario Oficial 53.733 del 24 de diciembre de 2026.</li>
<li>Estatuto Tributario, artículo 868, aproximación de las cifras en UVT al pasarlas a pesos.</li>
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
