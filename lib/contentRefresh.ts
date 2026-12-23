/**
 * Actualización de posts cuyo cuerpo publicado quedó con cifras, plazos o
 * descargas que ya no sirven. Se aplica en render, igual que la oleada SEO,
 * porque producción lee Sanity y no hay token de escritura.
 */
export type ContentRefresh = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  bodyHtml: string;
};

const REVISION = '2026-12-22';

export const CONTENT_REFRESH: Record<string, ContentRefresh> = {
  'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso': {
    title: 'Formulario 300 de IVA: liquidar y declarar',
    seoTitle: 'Formulario 300 DIAN: liquidar IVA y plazo enero 2027',
    seoDescription:
      'Cómo liquidar el formulario 300 de IVA: generado, descontable y saldo. El bimestre noviembre-diciembre 2026 vence en enero 2027 según el NIT. El Excel no presenta la declaración.',
    seoKeywords: [
      'formulario 300',
      'formulario 300 dian',
      'liquidar iva formulario 300',
      'formulario 300 enero 2027',
      'diligenciar formulario 300',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el formulario 300 es la declaración de IVA ante la DIAN. Se arma con el IVA generado, el IVA descontable y el saldo a pagar o a favor. La declaración se presenta en la DIAN. Un Excel sirve para liquidar y revisar; no reemplaza esa presentación.</p>
<p>Revisión Contabilizalo: ${REVISION}. El PDF de 2014 que acompañaba el video es material histórico del ejercicio. No es el formulario vigente.</p>
<h2>Plazo del cierre de 2026</h2>
<p>El IVA bimestral de noviembre-diciembre de 2026 y el IVA cuatrimestral de septiembre-diciembre vencen entre el 13 y el 26 de enero de 2027, según el último dígito del NIT sin el dígito de verificación.</p>
<table>
<thead><tr><th>Último dígito</th><th>Vence</th></tr></thead>
<tbody>
<tr><td>1</td><td>13 de enero de 2027</td></tr>
<tr><td>2</td><td>14 de enero de 2027</td></tr>
<tr><td>3</td><td>15 de enero de 2027</td></tr>
<tr><td>4</td><td>18 de enero de 2027</td></tr>
<tr><td>5</td><td>19 de enero de 2027</td></tr>
<tr><td>6</td><td>20 de enero de 2027</td></tr>
<tr><td>7</td><td>21 de enero de 2027</td></tr>
<tr><td>8</td><td>22 de enero de 2027</td></tr>
<tr><td>9</td><td>25 de enero de 2027</td></tr>
<tr><td>0</td><td>26 de enero de 2027</td></tr>
</tbody>
</table>
<p>Tabla completa y otras obligaciones: <a href="/vencimientos-dian-enero-2027">vencimientos DIAN de enero 2027</a>. Consulta por NIT: <a href="/herramientas/calendario-tributario">calendario tributario</a>.</p>
<h2>Cómo liquidar, en orden</h2>
<ol>
<li>Separa ingresos gravados, exentos y excluidos del periodo.</li>
<li>Suma el IVA generado en las ventas o servicios gravados.</li>
<li>Suma el IVA descontable de compras y gastos que cumplan los requisitos, con el prorrateo si hay operaciones excluidas.</li>
<li>Resta: IVA generado menos IVA descontable. Si el resultado es positivo, hay saldo a pagar. Si es negativo, hay saldo a favor.</li>
<li>Pasa esos valores al formulario 300 del periodo y presenta en los servicios de la DIAN.</li>
</ol>
<p>El video de esta página muestra un ejercicio de liquidación con balance de prueba y libro diario. Úsalo para entender el cálculo. Las casillas del formulario vigente se confirman en la DIAN.</p>
<p>Los Excel de balance, libro diario y formulario liquidado que siguen disponibles son apoyo del ejercicio. No son la declaración.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Quién presenta el formulario 300?</h3>
<p>Los responsables de IVA, en el periodo que les corresponda: bimestral o cuatrimestral.</p>
<h3>¿Puedo declarar con el Excel?</h3>
<p>No. El Excel ayuda a calcular. La declaración oficial se presenta en la DIAN.</p>
<h3>¿El formulario de 2014 todavía se usa?</h3>
<p>No como declaración actual. Quedó del ejercicio en video. Para declarar se usa el formulario que la DIAN tenga habilitado.</p>`,
  },
  'que-es-el-calendario-tributario-y-como-entenderlo': {
    title: 'Qué es el calendario tributario y cómo leerlo',
    seoTitle: 'Calendario tributario DIAN: cómo saber tu fecha',
    seoDescription:
      'El calendario tributario dice hasta cuándo declarar y pagar. En enero 2027, retención e IVA de cierre de 2026 vencen según el último dígito del NIT.',
    seoKeywords: [
      'calendario tributario',
      'calendario dian',
      'vencimientos dian por nit',
      'cómo entender el calendario tributario',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el calendario tributario es la lista de fechas en las que vence cada impuesto. En la DIAN, muchas fechas cambian con el último dígito del NIT, sin el dígito de verificación.</p>
<p>Revisión: ${REVISION}.</p>
<h2>Qué mirar en el calendario</h2>
<ol>
<li>La obligación: retención, IVA, renta u otra.</li>
<li>El periodo: el mes, bimestre o año que estás declarando.</li>
<li>El último dígito del NIT, si esa obligación vence por dígito.</li>
<li>Si la fecha es para todos, como varias obligaciones que en enero de 2027 vencen el día 18.</li>
</ol>
<h2>Cierre de diciembre, con vencimiento en enero 2027</h2>
<p>Retención de diciembre, IVA, impuesto al consumo y anticipo SIMPLE vencen entre el 13 y el 26 de enero de 2027. La tabla está en <a href="/vencimientos-dian-enero-2027">vencimientos DIAN de enero 2027</a>.</p>
<p>Para ver solo lo que te aplica, usa el <a href="/herramientas/calendario-tributario">calendario tributario por NIT</a>. El título de esa herramienta sigue en 2026 porque el PDF anual 2027 todavía no es la pieza publicada; los vencimientos de enero 2027 sí están cargados.</p>
<p>El video de esta página explica la idea general. Las fechas vigentes son las de la DIAN, no las del año en que se grabó el video.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿El ICA sale en el calendario DIAN?</h3>
<p>No. El ICA lo administra cada municipio o distrito y tiene su propio calendario.</p>
<h3>¿La nómina electrónica usa el mismo calendario?</h3>
<p>No. La nómina electrónica tiene un plazo mensual propio. Ver <a href="/nomina-electronica-plazos">plazos de nómina electrónica</a>.</p>`,
  },
  'que-es-la-declaracion-de-renta-y-con-que-documentos-debo-contar-para-elaborarla': {
    title: 'Declaración de renta: qué es y qué documentos reunir',
    seoTitle: 'Declaración de renta Colombia: documentos y topes vigentes',
    seoDescription:
      'Qué es la declaración de renta y qué documentos reunir. Los topes en pesos de 2018 ya no aplican. La regla vigente para persona natural se consulta con la UVT del año gravable.',
    seoKeywords: [
      'declaración de renta',
      'documentos declaración de renta',
      'quién declara renta',
      'certificado de ingresos y retenciones',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> la declaración de renta informa patrimonio, ingresos, costos y retenciones de un año gravable, para liquidar el impuesto. Se presenta al año siguiente. Los topes se miden con la UVT de ese año gravable.</p>
<p>Esta página ya no usa las cifras de 2018. Revisión: ${REVISION}.</p>
<h2>Qué año se declara</h2>
<ul>
<li>En 2026 se declara el año gravable 2025.</li>
<li>En 2027 se declara el año gravable 2026.</li>
</ul>
<p>La regla vigente de quién está obligado, con topes en UVT, está en <a href="/quien-declara-renta-colombia">quién declara renta</a>. Hoy varios topes de persona natural siguen en 1.400 UVT. El Congreso aprobó un umbral distinto en la reforma de 2026; ese umbral no rige mientras la ley no se sancione y publique. Estado: <a href="/reforma-tributaria-colombia">reforma tributaria 2026</a>.</p>
<h2>Documentos que conviene reunir</h2>
<ol>
<li>RUT actualizado.</li>
<li><a href="/formulario-220-certificado-ingresos-retenciones">Formulario 220</a>, si tuviste salario o pensión.</li>
<li>Certificados de retención por otros conceptos, artículo 381.</li>
<li>Certificados bancarios, de deudas y de rendimientos.</li>
<li>Soportes de medicina prepagada, intereses de vivienda, dependientes y demás deducciones, si aplican.</li>
<li>Declaración del año anterior, si la presentaste.</li>
</ol>
<p>El valor de la UVT vigente está en <a href="/valor-uvt-colombia">valor UVT Colombia</a>. La UVT 2027 sigue en proyecto.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Declarar es lo mismo que pagar?</h3>
<p>No. Puedes estar obligado a declarar y que el impuesto a cargo sea cero, según ingresos, costos, rentas exentas y retenciones.</p>
<h3>¿El formulario 220 reemplaza siempre la declaración?</h3>
<p>Solo en los casos que la norma permite. Si superas los topes o tienes otras rentas, presentas declaración.</p>`,
  },
  'plazos-para-presentar-informacion-exogena-por-el-ano-2018-en-2019': {
    title: 'Información exógena: plazos y obligados',
    seoTitle: 'Información exógena DIAN: plazos en días hábiles',
    seoDescription:
      'La información exógena del año gravable 2026 se reporta en 2027. Los plazos vigentes están en días hábiles según el NIT. Las fechas de 2018 de esta página ya no aplican.',
    seoKeywords: [
      'informacion exogena 2027',
      'información exógena',
      'plazos información exógena',
      'obligados a presentar información exógena',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> la información exógena es el reporte de operaciones con terceros que ciertos obligados envían a la DIAN. El reporte del año gravable 2026 se presenta en 2027. Los plazos se cuentan en días hábiles según el NIT.</p>
<p>Las fechas de 2018 y 2019 que tenía esta URL ya no aplican. El slug se conserva. Revisión: ${REVISION}.</p>
<h2>Norma vigente</h2>
<p>Los plazos están en el artículo 1.3.9.1.3 de la Resolución DIAN 000227 de 2025. La Resolución 000033 del 30 de octubre de 2026 modificó formatos y conceptos; hay que mirar qué cambios aplican al año gravable 2026 y cuáles empiezan en 2027.</p>
<h2>Cómo se cuenta el plazo</h2>
<p>Grandes contribuyentes: según el último dígito del NIT, entre el décimo séptimo día hábil de abril y el octavo día hábil de mayo.</p>
<p>Personas jurídicas y naturales: según los dos últimos dígitos, entre el noveno día hábil de mayo y el noveno día hábil de junio.</p>
<p>El reporte de industria y comercio de ese artículo vence el último día hábil de agosto.</p>
<p>La fecha de calendario de cada grupo depende de los festivos del año y de cualquier ajuste que la DIAN publique para ese reporte. Por eso esta página no copia tablas de terceros. Cuando la DIAN publique el calendario del reporte, esa fecha manda.</p>
<h2>Quién suele estar obligado</h2>
<p>La lista concreta está en la resolución. En términos generales, reportan quienes superan los topes de ingresos que la norma fija en UVT, además de otros informantes expresamente obligados, como agentes de retención en los casos previstos. Una persona natural no reporta solo por declarar renta.</p>
<p>Los ingresos en UVT del año gravable 2026 se miden con la UVT de ese año, $52.374. La UVT 2027 no cambia el reporte del año gravable 2026.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Exógena y declaración de renta son lo mismo?</h3>
<p>No. La declaración liquida el impuesto. La exógena informa operaciones a la DIAN.</p>
<h3>¿Qué pasa si se reporta tarde?</h3>
<p>Puede haber sanción por no enviar, enviar tarde o enviar con errores, según el artículo 651 del Estatuto Tributario. El monto depende del caso y de la UVT aplicable.</p>`,
  },
  'que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato': {
    title: 'Certificado de retención en la fuente: qué es y plazo',
    seoTitle: 'Certificado de retención en la fuente: plazo y formulario 220',
    seoDescription:
      'El certificado de retención lo expide quien retuvo. Los certificados anuales de renta se entregan a más tardar el último día hábil de marzo. El de salarios es el formulario 220.',
    seoKeywords: [
      'certificado de retención en la fuente',
      'certificado retención plazo',
      'formulario 220',
      'certificado artículo 381',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el certificado de retención prueba cuánto te retuvieron. Quien practicó la retención debe expedirlo. Para los certificados anuales de renta, el plazo es el último día hábil de marzo del año siguiente.</p>
<p>Revisión: ${REVISION}.</p>
<h2>Dos certificados distintos</h2>
<ul>
<li><strong>Formulario 220:</strong> ingresos y retenciones por rentas de trabajo y pensiones. Artículo 378. Guía: <a href="/formulario-220-certificado-ingresos-retenciones">formulario 220</a>.</li>
<li><strong>Certificado del artículo 381:</strong> retenciones por honorarios, servicios, compras, arrendamientos y otros pagos que no son salario. El formato de apoyo está en <a href="/formato-certificado-retencion-en-la-fuente-excel">certificado de retención en Excel</a>.</li>
</ul>
<h2>Para qué lo pide quien fue retenido</h2>
<p>Al declarar renta, las retenciones que le practicaron pueden restarse del impuesto, si están certificadas y corresponden al año. Sin el certificado, esa resta queda sin soporte.</p>
<h2>Qué debe contener</h2>
<p>Año gravable, datos de quien retuvo y de quien fue retenido, concepto, base, tarifa o valor retenido, y fecha de expedición. El formulario 220 tiene casillas propias; no se reemplaza con una carta libre.</p>
<p>Plazo del año gravable 2026: 31 de marzo de 2027, último día hábil de marzo.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿El Excel de Contabilizalo es el formulario 220?</h3>
<p>No. El Excel apoya el certificado del artículo 381. El formulario 220 se expide con el diseño de la DIAN.</p>
<h3>¿Hay que pedir el certificado?</h3>
<p>El agente retenedor debe expedirlo. Si no llega, pídelo por escrito y guarda la solicitud.</p>`,
  },
  'documento-equivalente-a-factura': {
    title: 'Documento equivalente a factura: qué es',
    seoTitle: 'Documento equivalente a factura: diferencia con documento soporte',
    seoDescription:
      'El documento equivalente reemplaza la factura en los casos que fija la norma. No es el documento soporte DIAN de compras a no obligados a facturar.',
    seoKeywords: [
      'documento equivalente a factura',
      'qué es el documento equivalente',
      'documento equivalente y documento soporte',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el documento equivalente es un soporte que, en los casos previstos por la norma, hace las veces de factura. No es el documento soporte que genera el comprador cuando le compra a alguien no obligado a facturar.</p>
<p>Revisión: ${REVISION}. El video de esta página es una explicación antigua. La distinción vigente es la de abajo.</p>
<h2>Documento equivalente</h2>
<p>Lo expide quien vende o presta el servicio, cuando la norma autoriza ese documento en lugar de la factura. Ejemplos habituales: tiquete de máquina registradora, boletos o extractos, según el caso y los requisitos vigentes. Hay que confirmar en la DIAN cuáles documentos equivalentes siguen autorizados y si deben ser electrónicos.</p>
<h2>Documento soporte</h2>
<p>Lo genera el comprador para respaldar una compra a un no obligado a facturar. Guía: <a href="/documento-soporte-dian">documento soporte DIAN</a>.</p>
<h2>El Excel del sitio</h2>
<p>El <a href="/formato-documento-equivalente-factura-excel">formato de documento equivalente en Excel</a> es una plantilla de práctica contable. No genera documento equivalente electrónico ni documento soporte DIAN.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Si el vendedor no me da factura, hago documento equivalente?</h3>
<p>No por eso. Si el vendedor no está obligado a facturar, el comprador que necesita el soporte evalúa el documento soporte. El documento equivalente lo expide quien realiza la venta, en los casos autorizados.</p>`,
  },
  'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian': {
    title: 'Formulario 350: declarar retención en la fuente',
    seoTitle: 'Formulario 350 DIAN: declarar retención y plazo enero 2027',
    seoDescription:
      'El formulario 350 declara la retención en la fuente. La de diciembre 2026 vence en enero 2027 según el último dígito del NIT. El Excel no presenta la declaración.',
    seoKeywords: [
      'formulario 350',
      'declarar retención en la fuente',
      'formulario 350 dian',
      'retención diciembre 2026',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el formulario 350 es la declaración mensual de retención en la fuente. Se presenta y se paga en la DIAN. El video de esta página muestra un ejercicio de diligenciamiento.</p>
<p>Revisión: ${REVISION}.</p>
<h2>Plazo de la retención de diciembre 2026</h2>
<p>Vence entre el 13 y el 26 de enero de 2027, según el último dígito del NIT sin el dígito de verificación.</p>
<table>
<thead><tr><th>Último dígito</th><th>Vence</th></tr></thead>
<tbody>
<tr><td>1</td><td>13 de enero de 2027</td></tr>
<tr><td>2</td><td>14 de enero de 2027</td></tr>
<tr><td>3</td><td>15 de enero de 2027</td></tr>
<tr><td>4</td><td>18 de enero de 2027</td></tr>
<tr><td>5</td><td>19 de enero de 2027</td></tr>
<tr><td>6</td><td>20 de enero de 2027</td></tr>
<tr><td>7</td><td>21 de enero de 2027</td></tr>
<tr><td>8</td><td>22 de enero de 2027</td></tr>
<tr><td>9</td><td>25 de enero de 2027</td></tr>
<tr><td>0</td><td>26 de enero de 2027</td></tr>
</tbody>
</table>
<p>Más obligaciones del mismo mes: <a href="/vencimientos-dian-enero-2027">vencimientos DIAN de enero 2027</a>. Consulta por NIT: <a href="/herramientas/calendario-tributario">calendario tributario</a>.</p>
<h2>Antes de declarar</h2>
<ol>
<li>Cierra el mes: bases, tarifas y retenciones practicadas.</li>
<li>Cuadra esas retenciones con la contabilidad.</li>
<li>Lleva los totales al formulario 350 del periodo.</li>
<li>Presenta y paga en la DIAN. El archivo del ejercicio no es la declaración.</li>
</ol>
<p>Tarifas y bases vigentes: <a href="/tabla-retencion-en-la-fuente-excel">tabla de retención en la fuente</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿La retención de diciembre se declara en diciembre?</h3>
<p>No. Se declara en enero del año siguiente, en la fecha del NIT.</p>
<h3>¿El Excel reemplaza el formulario 350?</h3>
<p>No. Sirve para preparar el cálculo.</p>`,
  },
  'que-es-un-salario-integral-en-colombia-laboral': {
    title: 'Salario integral en Colombia: mínimo de 13 salarios',
    seoTitle: 'Salario integral Colombia 2026: 13 salarios mínimos',
    seoDescription:
      'El salario integral exige al menos 13 salarios mínimos: 10 de salario y un factor prestacional de mínimo 30%. Con el mínimo 2026, el piso es $22.761.765. El 2027 sigue sin decreto.',
    seoKeywords: [
      'salario integral colombia',
      'salario integral 2026',
      '13 salarios mínimos',
      'factor prestacional',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> el salario integral no es cualquier sueldo “que ya incluye todo”. Debe ser de al menos 13 salarios mínimos legales: 10 de salario ordinario y un factor prestacional de mínimo el 30% de esos 10. Además, debe pactarse por escrito.</p>
<p>Revisión: ${REVISION}. Cifra vigente de 2026: salario mínimo $1.750.905.</p>
<h2>Cuánto es el piso en 2026</h2>
<p>13 × $1.750.905 = <strong>$22.761.765</strong> al mes. Por debajo de ese monto, el pacto no cumple el mínimo del salario integral.</p>
<p>De esos 13 salarios, 10 corresponden a la remuneración ordinaria y al menos 3 al factor prestacional. Ese factor cubre prestaciones, recargos y beneficios que la ley permite incluir, salvo vacaciones. Las vacaciones se siguen pagando aparte.</p>
<h2>Qué no cambia por pactar salario integral</h2>
<ul>
<li>La base de aportes a seguridad social tiene reglas propias. No se toma automáticamente el 100% del salario integral.</li>
<li>El salario integral no elimina el pago de vacaciones.</li>
<li>Tiene que constar por escrito.</li>
</ul>
<h2>2027 todavía no está en decreto</h2>
<p>El salario mínimo 2027 fue anunciado en $1.927.746. Mientras no salga el decreto, el piso de 13 salarios de 2027 no se publica aquí como cifra vigente. Seguimiento: <a href="/salario-minimo-2027">salario mínimo 2027</a> y <a href="/salario-minimo-colombia">salario mínimo 2026</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Un salario alto ya es integral?</h3>
<p>No. Hace falta el pacto escrito y el mínimo de 13 salarios mínimos.</p>
<h3>¿El factor prestacional puede ser menor al 30%?</h3>
<p>No. La ley pide un factor prestacional de mínimo el 30% de los 10 salarios que forman la base del salario integral.</p>`,
  },
  'sancion-por-extemporaneidad-en-las-declaraciones-tributarias': {
    title: 'Sanción por extemporaneidad en declaraciones tributarias',
    seoTitle: 'Sanción por extemporaneidad DIAN: 5% y mínimo 10 UVT',
    seoDescription:
      'La sanción por declarar tarde es, en la regla general, 5% del impuesto o retención por cada mes o fracción, sin pasar del 100%. En 2026 la sanción mínima es 10 UVT. El ejemplo de 2019 ya no se usa.',
    seoKeywords: [
      'sanción por extemporaneidad',
      'sanción declaración extemporánea',
      'artículo 641 estatuto tributario',
      'sanción mínima 10 uvt',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> si presentas una declaración después del vencimiento, la regla general del artículo 641 del Estatuto Tributario es una sanción del 5% del impuesto o de la retención por cada mes o fracción de mes de retraso, sin pasar del 100%. Esa sanción no puede quedar por debajo de la sanción mínima.</p>
<p>El ejemplo de 2019 que tenía esta página ya no se usa. Revisión: ${REVISION}.</p>
<h2>Cómo se lee la regla general</h2>
<ol>
<li>Cuenta los meses o fracciones desde el día siguiente al vencimiento hasta la presentación.</li>
<li>Aplica 5% por cada mes o fracción, sobre el impuesto a cargo o la retención objeto de la declaración.</li>
<li>El tope de esa sanción es el 100% del impuesto o de la retención.</li>
<li>Compara con la sanción mínima. En 2026, la sanción mínima es 10 UVT. La UVT 2026 es $52.374, así que 10 UVT son $523.740 antes de la aproximación del artículo 868. La <a href="/herramientas/sancion-minima-uvt">calculadora de sanción mínima</a> muestra el valor aproximado.</li>
</ol>
<h2>Ejemplo con UVT 2026</h2>
<p>Impuesto a cargo: $6.000.000. Retraso: un mes o fracción. Sanción del 5%: $300.000. Como $300.000 es mayor que la sanción mínima, esa sería la sanción de la regla general, antes de mirar si el caso tiene una reducción, un emplazamiento o una regla especial.</p>
<p>Si el 5% da menos que la sanción mínima, se aplica la mínima, salvo las excepciones de la norma.</p>
<h2>Qué no cubre este ejemplo</h2>
<p>Hay reglas distintas si la DIAN ya emplazó, si no hay impuesto a cargo, o si se corrige. El artículo 641 y el 642 no se aplican igual en todos los casos. Confirma el procedimiento antes de liquidar.</p>
<p>Para no llegar tarde al cierre de 2026, mira los <a href="/vencimientos-dian-enero-2027">vencimientos DIAN de enero 2027</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿La sanción se calcula sobre el saldo a pagar?</h3>
<p>La regla general habla del impuesto a cargo o de la retención objeto de la declaración. El saldo a pagar, después de retenciones, no siempre es la misma base. Revisa el artículo aplicable.</p>
<h3>¿La UVT 2027 ya cambia la sanción mínima?</h3>
<p>No mientras no salga la resolución. Hoy rige la UVT 2026.</p>`,
  },
};

export function getContentRefresh(slug: string): ContentRefresh | undefined {
  return CONTENT_REFRESH[slug];
}
