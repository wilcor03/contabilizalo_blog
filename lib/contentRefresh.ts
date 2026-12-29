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
    title: 'Formulario 300 de IVA: cómo liquidar y declarar',
    seoTitle: 'Formulario 300 DIAN: liquidar IVA y plazo de enero 2027',
    seoDescription:
      'IVA generado nace al facturar la venta gravada. IVA descontable es el de la compra que da derecho a descuento. El formulario 300 resta los dos y deja el saldo.',
    seoKeywords: [
      'formulario 300',
      'formulario 300 dian',
      'liquidar iva formulario 300',
      'formulario 300 enero 2027',
      'diligenciar formulario 300',
    ],
    bodyHtml: `<p>El formulario 300 es la declaración de IVA ante la DIAN. Se arma con el IVA generado, el IVA descontable y el saldo a pagar o a favor. La declaración se presenta en la DIAN. Un Excel liquida y revisa. Ese Excel no reemplaza la presentación.</p>
<h2>Cuándo se genera el IVA</h2>
<p>El IVA generado es el impuesto que el responsable causa en una operación gravada. No es un ingreso. Es un pasivo con la DIAN. En una venta de un bien gravado, el impuesto se causa en la fecha de la factura o del documento equivalente. Si no hay factura, se causa con la entrega. En un servicio, se causa con la factura, con la terminación del servicio o con el pago, lo que ocurra primero. En una importación, se causa al nacionalizar el bien. Así lo dispone el artículo 429 del Estatuto Tributario. El cobro al cliente puede llegar después: la factura ya generó el IVA.</p>
<p>Venta gravada a crédito por $2.000.000. IVA del 19%: $380.000. El cliente queda debiendo $2.380.000. El ingreso es $2.000.000. El IVA generado es $380.000.</p>
<table><thead><tr><th>Cuenta</th><th>Débito</th><th>Crédito</th></tr></thead><tbody><tr><td>Clientes</td><td>$2.380.000</td><td></td></tr><tr><td>Ingresos por ventas</td><td></td><td>$2.000.000</td></tr><tr><td>IVA generado</td><td></td><td>$380.000</td></tr></tbody></table>
<p>Si el bien es excluido, la venta no causa IVA y no hay IVA generado. El exento tiene tarifa 0% y no es lo mismo que el excluido. Esa diferencia está en <a href="/que-es-iva">qué es el IVA</a>. Una nota crédito por devolución de una venta gravada reduce el IVA generado de esa venta.</p>
<h2>Qué IVA puede ser descontable</h2>
<p>El IVA descontable es el impuesto que el responsable pagó en una compra o en una importación y que puede restar del IVA generado. El artículo 485 del Estatuto Tributario lo define así: el IVA facturado por la adquisición de bienes corporales muebles y servicios, y el IVA pagado al importar bienes corporales muebles.</p>
<p>No todo IVA pagado se descuenta. El artículo 488 pide dos condiciones: la compra tiene que ser costo o gasto de la empresa, y tiene que destinarse a operaciones gravadas. La factura debe cumplir los requisitos del artículo 771-2. Una operación exenta puede dar el mismo derecho cuando la ley de ese bien o servicio lo permite. Si la compra se destina solo a una operación excluida, ese IVA no se descuenta y aumenta el costo o el gasto.</p>
<p>Compra a crédito de mercancía para revender, gravada. Base $1.000.000. IVA del 19%: $190.000. La mercancía entra por $1.000.000. El IVA descontable es $190.000. El proveedor queda por $1.190.000.</p>
<table><thead><tr><th>Cuenta</th><th>Débito</th><th>Crédito</th></tr></thead><tbody><tr><td>Inventarios</td><td>$1.000.000</td><td></td></tr><tr><td>IVA descontable</td><td>$190.000</td><td></td></tr><tr><td>Proveedores</td><td></td><td>$1.190.000</td></tr></tbody></table>
<p>Ese $190.000 es descontable porque la mercancía es costo, se va a vender gravada y el IVA viene discriminado en la factura. Si el mismo almacén le compra a un no responsable y el soporte no trae IVA, no hay IVA descontable: el vendedor no lo cobró.</p>
<h2>IVA pagado que no se descuenta</h2>
<p>El IVA de un activo fijo no se lleva como descontable en el formulario 300. El artículo 491 niega ese descuento, salvo el caso especial del artículo 485-2. El IVA se suma al costo del activo.</p>
<p>Compra de un computador para uso de la empresa, no para revenderlo. Base $2.000.000. IVA $380.000. El equipo queda en $2.380.000. No se debita IVA descontable.</p>
<table><thead><tr><th>Cuenta</th><th>Débito</th><th>Crédito</th></tr></thead><tbody><tr><td>Equipo de cómputo</td><td>$2.380.000</td><td></td></tr><tr><td>Bancos</td><td></td><td>$2.380.000</td></tr></tbody></table>
<p>Si una compra sirve al mismo tiempo a ventas gravadas y a ventas excluidas, y no se puede separar, el artículo 490 prorratea el descuento. La parte de las operaciones excluidas no se descuenta.</p>
<p>El descontable se contabiliza en el periodo en que se causa, o dentro del plazo del artículo 496. Quien declara cada dos meses puede contabilizarlo en ese bimestre o en uno de los tres siguientes. Quien declara cada cuatro meses puede hacerlo en ese cuatrimestre o en el siguiente. Se pide en la declaración del periodo en que se contabilizó.</p>
<h2>Cómo se llega al saldo del formulario</h2>
<p>Se suman los ingresos gravados, exentos y excluidos. Se suma el IVA generado. Se suma el IVA descontable que sí da derecho a descuento. Se resta. Si el generado es mayor, hay saldo a pagar. Si el descontable es mayor, hay saldo a favor.</p>
<p>En un periodo, IVA generado $1.900.000 e IVA descontable $1.250.000 dejan saldo a pagar de $650.000. Esas sumas salen de las facturas del periodo, después de devoluciones y notas. Declarar sin restar una nota crédito deja el IVA generado alto.</p>
<p>Las casillas del formulario vigente se confirman en la DIAN. Un formato de un año anterior sirve para entender el orden de la liquidación. Las cuentas de IVA generado y descontable deben cuadrar con la liquidación antes de declarar. El ajuste posterior está en <a href="/como-ajustar-las-cuentas-del-iva-luego-de-la-declaracion">ajustar las cuentas del IVA</a>.</p>
<p>El IVA bimestral de noviembre y diciembre de 2026, y el cuatrimestral de septiembre a diciembre, vencen entre el 13 y el 26 de enero de 2027, según el último dígito del NIT.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Cuándo se genera el IVA?</h3>
<p>Cuando el responsable factura una venta gravada. Si no hay factura, se genera con la entrega. En un servicio, con la factura, la terminación o el pago, lo que ocurra primero. El pago posterior del cliente no vuelve a generar el impuesto.</p>
<h3>¿Qué IVA de una compra es descontable?</h3>
<p>El IVA facturado en una compra que es costo o gasto y se destina a operaciones gravadas. La mercancía para revender gravada es el caso típico. El IVA tiene que venir en la factura.</p>
<h3>¿El IVA de un computador de uso de la empresa es descontable?</h3>
<p>No en el formulario 300. El activo fijo no da ese descuento, salvo el caso especial de la ley. El IVA se suma al costo del equipo.</p>
<h3>¿Quién presenta el formulario 300?</h3>
<p>Los responsables de IVA, en el periodo que les corresponda.</p>
<h3>¿El Excel reemplaza la declaración?</h3>
<p>No. Ayuda a calcular. La declaración se presenta en la DIAN.</p>
<h3>¿Cuándo vence el IVA de cierre de 2026?</h3>
<p>Entre el 13 y el 26 de enero de 2027, según el último dígito del NIT.</p>`,
  },
  'que-es-el-calendario-tributario-y-como-entenderlo': {
    title: 'Qué es el calendario tributario y cómo leerlo',
    seoTitle: 'Calendario tributario DIAN: cómo saber la fecha de vencimiento',
    seoDescription:
      'El calendario tributario dice hasta cuándo declarar y pagar. Muchas fechas cambian con el último dígito del NIT. El ICA tiene calendario municipal propio.',
    seoKeywords: [
      'calendario tributario',
      'calendario dian',
      'vencimientos dian por nit',
      'cómo entender el calendario tributario',
    ],
    bodyHtml: `<p>El calendario tributario es la lista de fechas en las que vence cada obligación: retención, IVA, renta y otras. En la DIAN, muchas fechas cambian con el último dígito del NIT, sin el dígito de verificación. Otras vencen el mismo día para todos.</p><h2>Qué es</h2><p>Para leerlo se mira la obligación, el periodo que se declara y el dígito del NIT. La retención de un mes se declara al mes siguiente. El IVA se declara según la periodicidad del responsable.</p><p>El cierre de 2026 tiene vencimientos en enero de 2027. La retención de diciembre y el IVA de ese cierre vencen entre el 13 y el 26 de enero de 2027, según el dígito. La tabla de esas fechas está en la guía de vencimientos de enero.</p><h2>Cómo se registra</h2><p>El ICA no sale en el calendario de la DIAN. Lo administra el municipio y tiene su propio plazo. La nómina electrónica también tiene un plazo mensual distinto.</p><p>Una herramienta por NIT ayuda a ver solo lo que aplica. La fecha que manda es la que publique la DIAN para ese año, no la de un calendario de un año anterior.</p><h2>Ejemplo</h2><p>NIT terminado en 4, sin contar el dígito de verificación: la retención de diciembre de 2026 vence el 18 de enero de 2027. El mismo dígito no se usa igual en todas las obligaciones; hay que leer la fila de esa obligación.</p><p>Declarar el 19 cuando el dígito vencía el 18 ya es extemporáneo. El calendario se revisa antes de cerrar el mes, no el día del vencimiento.</p><h2>Qué revisar antes de cerrar</h2><p>Revisa el dígito, el periodo y si la obligación es nacional o municipal. El registro queda completo cuando el soporte, el asiento y el auxiliar cuentan el mismo hecho. Si una de esas tres piezas falta, el saldo del cierre no se puede explicar. Por eso se revisa el documento antes de dar por terminado el ejercicio, y se deja el cálculo en pesos con la base y el impuesto separados. Conviene dejar una nota corta del cálculo: fecha, valor en pesos, cuentas usadas y el saldo que queda después del asiento. Esa nota permite retomar el ejercicio otro día sin reconstruir de memoria lo que se hizo. Si el saldo no coincide con el auxiliar, se corrige con un asiento nuevo y se conserva el soporte original, para que el rastro del hecho no se pierda. Al terminar, el saldo de la cuenta debe poder leerse en una frase: qué entró, qué salió y por qué quedó ese valor. Si esa frase no se puede escribir, falta un soporte o un asiento.</p><p>Las fechas de enero están en <a href="/vencimientos-dian-enero-2027">vencimientos DIAN de enero 2027</a>. La consulta por NIT está en <a href="/herramientas/calendario-tributario">calendario tributario</a>.</p><h2>Preguntas frecuentes</h2><h3>¿El último dígito del NIT incluye el de verificación?</h3><p>No. Se usa el último dígito del NIT, sin el dígito de verificación.</p><h3>¿El ICA aparece en el calendario DIAN?</h3><p>No. El ICA lo fija cada municipio.</p><h3>¿La retención de diciembre se declara en diciembre?</h3><p>No. Se declara en enero del año siguiente, en la fecha del NIT.</p><h3>¿Sirve el calendario de un año anterior?</h3><p>Sirve para entender el orden. Las fechas vigentes son las del año que se declara.</p>`,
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
<p>La regla de quién está obligado, con topes en UVT, está en <a href="/quien-declara-renta-colombia">quién declara renta</a>. En 2027 se declara el año gravable 2026 y varios topes siguen en 1.400 UVT. El tope de 1.040 UVT de la Ley 2646 de 2026 es para el año gravable 2027, que se declara en 2028, y está en la misma guía de <a href="/quien-declara-renta-colombia#ano-gravable-2027">quién declara renta</a>. Estado de la ley: <a href="/reforma-tributaria-colombia">reforma tributaria 2026</a>. El calendario de 2027 está en <a href="/reforma-tributaria-2027">reforma tributaria 2027</a>.</p>
<h2>Documentos que conviene reunir</h2>
<ol>
<li>RUT actualizado.</li>
<li><a href="/formulario-220-certificado-ingresos-retenciones">Formulario 220</a>, si tuviste salario o pensión.</li>
<li>Certificados de retención por otros conceptos, artículo 381.</li>
<li>Certificados bancarios, de deudas y de rendimientos.</li>
<li>Soportes de medicina prepagada, intereses de vivienda, dependientes y demás deducciones, si aplican.</li>
<li>Declaración del año anterior, si la presentaste.</li>
</ol>
<p>El valor de la UVT vigente está en <a href="/valor-uvt-colombia">valor UVT Colombia</a>. La UVT 2027 es $55.673.</p>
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
    title: 'Certificado de retención en la fuente: qué es y cuándo se entrega',
    seoTitle: 'Certificado de retención en la fuente: plazo y formulario 220',
    seoDescription:
      'El certificado de retención lo expide quien retuvo. Los anuales de renta se entregan a más tardar el último día hábil de marzo. El de salarios es el 220.',
    seoKeywords: [
      'certificado de retención en la fuente',
      'certificado retención plazo',
      'formulario 220',
      'certificado artículo 381',
    ],
    bodyHtml: `<p>El certificado de retención prueba cuánto se retuvo. Lo expide quien practicó la retención. Quien fue retenido lo usa para restar ese anticipo en su declaración. Sin certificado, la resta queda sin soporte.</p><h2>Qué es</h2><p>Hay dos certificados distintos. El formulario 220 certifica ingresos y retenciones por rentas de trabajo y pensiones. El certificado del artículo 381 certifica retenciones por honorarios, servicios, compras, arrendamientos y otros pagos que no son salario.</p><p>Los certificados anuales de renta se entregan a más tardar el último día hábil de marzo del año siguiente. Para el año gravable 2026, ese plazo es el 31 de marzo de 2027.</p><h2>Cómo se registra</h2><p>El certificado debe decir el año, los datos de las dos partes, el concepto, la base, el valor retenido y la fecha. El formulario 220 tiene casillas propias y no se reemplaza con una carta libre.</p><p>El formato en Excel apoya el certificado del artículo 381. No es el formulario 220. La descarga vigente está en la guía del formato de certificado.</p><h2>Ejemplo</h2><p>A un proveedor se le retuvieron $240.000 en el año por compras. El certificado del artículo 381 debe decir $240.000, la base y el año. Si los libros dicen $255.000, se corrige antes de expedirlo.</p><p>Entregar el certificado en abril, cuando el plazo era el último día hábil de marzo, deja la obligación fuera de tiempo.</p><h2>Qué revisar antes de cerrar</h2><p>Revisa el cuadre con la contabilidad, el tipo de certificado y el plazo de marzo. El registro queda completo cuando el soporte, el asiento y el auxiliar cuentan el mismo hecho. Si una de esas tres piezas falta, el saldo del cierre no se puede explicar. Por eso se revisa el documento antes de dar por terminado el ejercicio, y se deja el cálculo en pesos con la base y el impuesto separados. Conviene dejar una nota corta del cálculo: fecha, valor en pesos, cuentas usadas y el saldo que queda después del asiento. Esa nota permite retomar el ejercicio otro día sin reconstruir de memoria lo que se hizo. Si el saldo no coincide con el auxiliar, se corrige con un asiento nuevo y se conserva el soporte original, para que el rastro del hecho no se pierda. Al terminar, el saldo de la cuenta debe poder leerse en una frase: qué entró, qué salió y por qué quedó ese valor. Si esa frase no se puede escribir, falta un soporte o un asiento.</p><p>El formato de apoyo está en <a href="/formato-certificado-retencion-en-la-fuente-excel">certificado de retención en Excel</a>. El formulario de salarios está en <a href="/formulario-220-certificado-ingresos-retenciones">formulario 220</a>.</p><h2>Preguntas frecuentes</h2><h3>¿Quién expide el certificado?</h3><p>Quien practicó la retención.</p><h3>¿El formulario 220 y el certificado del artículo 381 son lo mismo?</h3><p>No. El 220 es para salarios y pensiones. El del artículo 381 es para otros pagos.</p><h3>¿Cuál es el plazo del año gravable 2026?</h3><p>El 31 de marzo de 2027, último día hábil de marzo.</p><h3>¿El Excel de Contabilizalo es el formulario 220?</h3><p>No. Apoya el certificado del artículo 381.</p>`,
  },
  'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian': {
    title: 'Formulario 350: cómo declarar la retención en la fuente',
    seoTitle: 'Formulario 350 DIAN: declarar retención y plazo de enero 2027',
    seoDescription:
      'El formulario 350 declara la retención del mes. La de diciembre 2026 vence en enero 2027 según el NIT. El Excel prepara el cálculo y no presenta.',
    seoKeywords: [
      'formulario 350',
      'declarar retención en la fuente',
      'formulario 350 dian',
      'retención diciembre 2026',
    ],
    bodyHtml: `<p>El formulario 350 es la declaración mensual de retención en la fuente ante la DIAN. Se arma con las retenciones practicadas en el mes, por concepto. Se presenta y se paga en los servicios de la DIAN. Un Excel sirve para sumar y revisar. No reemplaza la declaración.</p><h2>Qué es</h2><p>Antes de declarar se cierra el mes: bases, tarifas y retenciones de salarios, honorarios, compras, arrendamientos y demás conceptos. Esas cifras deben coincidir con la cuenta de retenciones por pagar.</p><p>La retención de diciembre de 2026 vence entre el 13 y el 26 de enero de 2027, según el último dígito del NIT. El NIT terminado en 1 vence el 13 de enero; el terminado en 0, el 26 de enero.</p><h2>Cómo se registra</h2><p>Las casillas del formulario vigente se confirman en la DIAN. Un formato de un año anterior sirve para entender el orden, no para presentar.</p><p>Si el mes no tuvo retenciones, la obligación de presentar depende de la calidad de agente retenedor y de las reglas de ese periodo. No se omite la revisión solo porque el valor sea bajo.</p><h2>Ejemplo</h2><p>Retenciones del mes: salarios $420.000, honorarios $180.000 y compras $95.000. El total a declarar es $695.000, si no hay sanciones ni saldos anteriores. Ese total debe ser el saldo de retenciones por pagar.</p><p>Declarar $695.000 y tener en libros $710.000 deja una diferencia que hay que explicar antes de enviar.</p><h2>Qué revisar antes de cerrar</h2><p>Revisa el cuadre con la contabilidad, el dígito del NIT y que el pago corresponda al mismo periodo. El registro queda completo cuando el soporte, el asiento y el auxiliar cuentan el mismo hecho. Si una de esas tres piezas falta, el saldo del cierre no se puede explicar. Por eso se revisa el documento antes de dar por terminado el ejercicio, y se deja el cálculo en pesos con la base y el impuesto separados. Conviene dejar una nota corta del cálculo: fecha, valor en pesos, cuentas usadas y el saldo que queda después del asiento. Esa nota permite retomar el ejercicio otro día sin reconstruir de memoria lo que se hizo. Si el saldo no coincide con el auxiliar, se corrige con un asiento nuevo y se conserva el soporte original, para que el rastro del hecho no se pierda. Al terminar, el saldo de la cuenta debe poder leerse en una frase: qué entró, qué salió y por qué quedó ese valor. Si esa frase no se puede escribir, falta un soporte o un asiento.</p><p>El plazo por NIT está en <a href="/vencimientos-dian-enero-2027">vencimientos de enero 2027</a>. Las tarifas están en <a href="/tabla-retencion-en-la-fuente-excel">tabla de retención</a>.</p><h2>Preguntas frecuentes</h2><h3>¿El formulario 350 se presenta cada mes?</h3><p>Sí, la retención en la fuente se declara por mes, en la fecha del NIT.</p><h3>¿El Excel presenta la declaración?</h3><p>No. Prepara el cálculo. La declaración se envía a la DIAN.</p><h3>¿La retención de diciembre se declara en diciembre?</h3><p>No. Se declara en enero del año siguiente.</p><h3>¿Qué debe cuadrar antes de declarar?</h3><p>La suma de retenciones del mes con la cuenta de retenciones por pagar.</p>`,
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
  'introduccion-a-excel-2013': {
    title: 'Introducción a Excel desde cero',
    seoTitle: 'Introducción a Excel desde cero: primeros pasos',
    seoDescription:
      'Excel es una hoja de cálculo. Curso gratis desde cero: libro, ventana, celdas y la primera suma, sin conocimientos previos.',
    seoKeywords: [
      'introduccion a excel',
      'que es excel',
      'primeros pasos con excel',
      'aprender excel desde cero',
      'curso de excel gratis',
      'tutorial de excel',
    ],
    bodyHtml: `<p>Excel es la hoja de cálculo de Microsoft. Sirve para organizar datos en filas y columnas y para hacer cuentas con fórmulas. Esta es la primera clase del curso gratis desde cero. No hace falta haber usado el programa.</p>
<p>El video presenta el recorrido. La grabación se hizo en Excel 2013. Las mismas tareas sirven en Excel 2010, 2007 y en versiones posteriores. Si un menú se ve distinto, sigue el paso de cada clase.</p>
<h2>Qué es Excel y para qué sirve</h2>
<p>Un archivo de Excel se llama libro y puede tener varias hojas. En cada hoja hay celdas, que son el cruce de una columna y una fila. Ahí se escribe un texto, un número, una fecha o una fórmula. Cuando cambia un dato, la fórmula vuelve a calcular.</p>
<p>Con eso se arma una lista de gastos, un presupuesto, un inventario pequeño o el control de ventas de un negocio. Las clases siguientes muestran cada parte en pantalla.</p>
<h2>Qué aprender primero</h2>
<p>Para empezar desde cero, el orden es este:</p>
<ol>
<li><a href="/abrir-libro-excel-guardarlo">Abrir un libro y guardarlo</a>, para no perder el trabajo.</li>
<li><a href="/interfaz-de-excel-2013">Reconocer la ventana</a>: la cinta, la hoja y las celdas.</li>
<li><a href="/que-son-celdas-filas-columnas-y-rangos-en-excel">Usar celdas, filas, columnas y rangos</a>.</li>
<li><a href="/formulas-como-sumar-en-excel">Hacer la primera suma con una fórmula</a>.</li>
</ol>
<p>Después vienen el formato de celdas, la validación de datos y el formato condicional. El temario completo está en el <a href="/categoria/curso-de-excel-gratis">curso de Excel gratis desde cero</a>.</p>
<h2>Funciones básicas</h2>
<p>Cuando ya sabes sumar con una fórmula, estas funciones cubren las cuentas más usadas:</p>
<ul>
<li><a href="/formulas-como-sumar-en-excel">SUMA</a> suma un rango de números.</li>
<li><a href="/funcion-promedio-ejemplo-y-uso-practico">PROMEDIO</a> calcula el valor medio.</li>
<li><a href="/funcion-contar-y-contara-que-celdas-contienen-datos">CONTAR</a> cuenta las celdas que tienen números. CONTARA cuenta las celdas que no están vacías.</li>
<li><a href="/funciones-min-max-mina-maxa-de-excel-encontra-minimo-y-maximos">MAX y MIN</a> devuelven el valor más alto y el más bajo.</li>
</ul>
<p>El curso avanzado sigue con filtros, tablas dinámicas y macros: <a href="/categoria/curso-de-excel-avanzado-gratis">curso de Excel avanzado</a>.</p>
<h2>Cómo seguir las clases</h2>
<p>Sigue el temario en orden. Termina esta introducción y pasa a abrir y guardar el libro. Si ya habías empezado, el aviso de arriba te devuelve a la clase donde quedaste.</p>
<p>El curso se abre en Contabilizalo.com, sin registro. Esta clase no trae archivo de práctica: el primer ejercicio llega en las clases siguientes.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Qué es Excel?</h3>
<p>Es la hoja de cálculo de Microsoft. Organiza datos en celdas y hace cuentas con fórmulas.</p>
<h3>¿Qué es lo primero que debo aprender?</h3>
<p>Abrir y guardar un libro, reconocer la ventana, escribir en una celda y hacer la primera suma.</p>
<h3>¿Cómo empiezo Excel desde cero?</h3>
<p>Empieza por esta clase y sigue el temario. La siguiente clase abre el primer libro.</p>
<h3>¿Cuáles son las funciones básicas de Excel?</h3>
<p>SUMA, PROMEDIO, CONTAR, MAX y MIN. La primera suma se practica en la clase de fórmulas.</p>
<h3>¿Necesito conocimientos previos?</h3>
<p>No. Esta clase es el punto de partida del curso.</p>
<h3>¿Sirve si no tengo Excel 2013?</h3>
<p>Sí. El video muestra Excel 2013. Las tareas se pueden hacer en otras versiones. Algunos nombres de menú pueden cambiar.</p>
<h3>¿El curso es gratis?</h3>
<p>Sí. Las clases y los archivos de práctica se abren en el sitio, sin registro.</p>`,
  },
  'funcion-contar-y-contara-que-celdas-contienen-datos': {
    title: 'CONTAR y CONTARA en Excel: diferencia, video explicativo y ejemplo',
    seoTitle: 'CONTAR y CONTARA en Excel: video explicativo y ejemplo',
    seoDescription:
      'Video explicativo de CONTAR y CONTARA en Excel. Descarga el ejemplo de las fórmulas y revisa la fecha y el espacio que cambian el conteo.',
    seoKeywords: [
      'diferencia entre contar y contara',
      'contar y contara excel',
      'video explicativo funcion contar',
      'video explicativo funcion contara',
      'descargar ejemplo formula contara',
      'descargar ejemplo funcion contar excel',
      'funcion contar excel',
      'funcion contara excel',
      'contar celdas con datos en excel',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> CONTAR y CONTARA cuentan celdas, y cada una mira un tipo de dato. CONTAR cuenta solo las celdas con número. CONTARA cuenta las celdas que tienen algún dato: un número, un texto o una fecha.</p>
<p>Para contar celdas con datos, usa CONTARA. Para contar solo cantidades numéricas, usa CONTAR. El video explicativo muestra las dos funciones sobre una tabla de ventas por ciudad. El ejemplo de esas fórmulas se descarga en esta misma página.</p>
<h2>Video explicativo y ejemplo para descargar</h2>
<p>Si prefieres ver el procedimiento, abre el <a href="#video-guia">video explicativo de CONTAR y CONTARA</a>. Dura 5 minutos y 18 segundos y usa la tabla de ventas por ciudad.</p>
<p>Para repetir las fórmulas, descarga el ejemplo de CONTAR y CONTARA. El archivo trae esa misma tabla, con las ventas de Bogotá y de Bucaramanga. Así comparas el resultado de Excel con el conteo a mano.</p>
<h2>Cuál es la diferencia entre CONTAR y CONTARA</h2>
<p>CONTAR responde cuántas celdas del rango tienen un número. Un nombre, una sede o una celda vacía quedan fuera de esa cuenta.</p>
<p>CONTARA responde cuántas celdas del rango tienen contenido. Cuenta el número, el texto y la fecha. La celda vacía queda fuera.</p>
<p>La fórmula es la misma en las dos: el nombre de la función y el rango entre paréntesis. <code>=CONTAR(B2:B10)</code> cuenta números. <code>=CONTARA(B2:B10)</code> cuenta celdas con datos.</p>
<h2>CONTAR cuenta números y también fechas</h2>
<p>En el ejemplo del video, CONTAR se usa sobre las ventas de Bogotá para saber cuántas ventas quedaron registradas. El resultado es 6. En el rango hay 5 valores de venta. El sexto es una fecha.</p>
<p>Excel guarda una fecha como número y solo cambia la forma de mostrarla. Por eso CONTAR incluye esa fecha. Si conviertes la celda a formato número, ves el valor que Excel está contando.</p>
<p>Un texto en esa misma columna no entra en CONTAR. Si el conteo sale más alto de lo esperado, revisa si hay fechas mezcladas con las ventas.</p>
<h2>CONTARA cuenta celdas con datos</h2>
<p>CONTARA sirve cuando la pregunta es cuántas celdas están llenas. En ventas de Bucaramanga, el video aplica CONTARA al rango y el resultado es 9.</p>
<p>A simple vista hay 8 celdas con dato y 2 que parecen vacías. Una de esas dos tiene un espacio. CONTARA trata ese espacio como contenido, así que la cuenta sube a 9.</p>
<p>Para verlo, el video usa ESBLANCO en cada celda del rango. Casi todas dan FALSO, porque tienen dato. La celda que parecía vacía también da FALSO: el espacio hace que Excel no la considere vacía. Al borrar el espacio, CONTARA deja de contarla.</p>
<p>Un espacio, un punto o una coma invisible cambian el conteo. Antes de usar el resultado, revisa las celdas que deberían estar vacías. La comprobación de celda vacía está en <a href="/validar-si-una-celda-esta-vacia-funcion-excel-contarblanco-esblanco">CONTAR.BLANCO y ESBLANCO</a>.</p>
<h2>Qué función usar en cada caso</h2>
<ul>
<li>Cuántas ventas o cantidades numéricas hay: CONTAR.</li>
<li>Cuántas celdas tienen cualquier dato: CONTARA.</li>
<li>Cuántas celdas cumplen una condición: <a href="/funcion-contarsi-contar-celdas-segun-una-condicion-excel">CONTAR.SI</a>.</li>
<li>Cuántas celdas están vacías de verdad: CONTAR.BLANCO.</li>
</ul>
<p>El ejemplo descargable trae la tabla del video. Ábrelo, repite CONTAR y CONTARA y compara el resultado con el conteo a mano.</p>
<p>Si quieres seguir con funciones y tablas, el temario está en el <a href="/categoria/curso-de-excel-avanzado-gratis">curso de Excel avanzado</a>. Los cursos con certificado de Udemy están en <a href="/cursos/certificados">cursos certificados</a>.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Cuál es la diferencia entre CONTAR y CONTARA en Excel?</h3>
<p>CONTAR cuenta celdas con número. CONTARA cuenta celdas con cualquier dato, incluido el texto.</p>
<h3>¿CONTAR cuenta fechas?</h3>
<p>Sí. En Excel una fecha es un número con formato de fecha, así que CONTAR la incluye.</p>
<h3>¿Cómo cuento las celdas con datos en Excel?</h3>
<p>Usa CONTARA sobre el rango. Cuenta números, textos y fechas. Deja fuera solo las celdas vacías.</p>
<h3>¿Por qué CONTARA cuenta una celda que parece vacía?</h3>
<p>Porque puede tener un espacio. ESBLANCO ayuda a verlo: si devuelve FALSO, la celda tiene contenido.</p>
<h3>¿CONTARA cuenta celdas vacías?</h3>
<p>No. CONTARA cuenta las celdas que tienen dato. Las vacías se cuentan con CONTAR.BLANCO.</p>
<h3>¿Hay un video explicativo de la función CONTAR?</h3>
<p>Sí. El video explicativo de esta página muestra CONTAR y CONTARA sobre una tabla de ventas. Dura 5 minutos y 18 segundos.</p>
<h3>¿Dónde descargo el ejemplo de la fórmula CONTARA?</h3>
<p>En esta página. El ejemplo trae la tabla de ventas del video para repetir CONTAR y CONTARA en Excel.</p>`,
  },
  'descarga-gratis-plantilla-excel-avanzada-control-inventario': {
    title: 'Plantillas de inventario en Excel: entradas, salidas y macros',
    seoTitle: 'Plantilla de inventario en Excel con macros: entradas y salidas',
    seoDescription:
      'Descarga la plantilla de inventario en Excel con macros: entradas, salidas y saldos. ADMIX FREE 2.0.0 trae kardex, productos e informe. La guía y FREE vs PRO están en el sitio.',
    seoKeywords: [
      'plantillas de inventario en excel entradas y salidas con macros',
      'sistema de inventarios en excel con macros gratis',
      'control de inventarios en excel con macros gratis',
      'macro control de inventarios en excel gratis',
      'plantilla excel control de inventarios',
      'plantilla admix excel',
      'descargar plantilla excel inventarios',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> esta plantilla de inventario en Excel registra entradas y salidas con macros y deja el saldo de cada producto. La descarga de esta página es ADMIX FREE 2.0.0. El kardex se valoriza con promedio ponderado.</p>
<p>Sirve para practicar el curso y para llevar existencias en un negocio pequeño. El archivo se descarga en esta misma página. La comparación entre FREE y PRO, y los videos de uso, están en <a href="/admix">ADMIX</a>.</p>
<h2>Qué descargas en esta página</h2>
<p>El botón de descarga abre el modal. La versión recomendada es <strong>ADMIX FREE v2.0.0</strong>. El paquete trae el libro <code>ConTabilizalo_ADMIX_INVENTARIOS_V2.xlsm</code>. La versión clásica 1.0.0 sigue disponible para quien sigue un video antiguo del curso. El taller en PDF también se descarga aquí.</p>
<p>La guía del formato, con el orden de uso, está en <a href="/plantilla-admix-inventarios-excel-gratis">plantilla ADMIX de inventarios</a>. El listado completo está en <a href="/descargas">descargas</a>. Si solo necesitas una tarjeta por producto, usa el <a href="/formato-kardex-inventarios-excel-gratis">formato kardex</a>.</p>
<h2>Plantilla Excel para control de inventarios</h2>
<p>Cuando arrancamos este curso, mencionamos que trabajaríamos con dos plantillas: una básica, creada por nosotros paso a paso, y otra avanzada, creada con macros de Excel y VBA. Esa plantilla avanzada usa formularios, gestión de productos, exportación de datos, informes e ingreso de mercancías.</p>
<p>La descarga sigue en esta página, de forma gratuita. El video de abajo muestra las mismas transacciones del curso, hechas en la plantilla avanzada.</p>
<p>Si prefieres ver el procedimiento, abre el <a href="#video-guia">video explicativo de la plantilla</a>.</p>
<h2>Entradas, salidas y saldo</h2>
<p>Una entrada suma unidades al inventario. Una salida las resta. El saldo es lo que queda después de esos movimientos. En ADMIX cada movimiento queda en el kardex, con la cantidad y el costo.</p>
<p>El motor de costo de FREE es el promedio ponderado. La hoja de métodos de costo explica PEPS y UEPS como concepto. El cálculo operativo sigue en promedio.</p>
<p>Antes de registrar una salida, la plantilla avisa si no hay stock suficiente. Un producto con movimientos en el kardex no se borra.</p>
<h2>Pantallas de la plantilla</h2>
<p>El recorrido del curso pasa por estas pantallas:</p>
<ul>
<li>Pantalla principal</li>
<li>Pantalla de gestión del kardex</li>
<li>Administración de productos</li>
<li>Administración de terceros</li>
<li>Análisis de inventarios</li>
</ul>
<p>Desde el panel también se registran devoluciones, se abre el informe y se exportan terceros, kardex y documentos. El paso a paso de cada botón está en los videos de <a href="/admix">ADMIX</a>.</p>
<h2>Cómo empezar</h2>
<ol>
<li>Descarga ADMIX FREE v2.0.0 y extrae la carpeta.</li>
<li>Abre el archivo <code>.xlsm</code> en Excel para Windows y habilita las macros.</li>
<li>Crea productos y terceros.</li>
<li>Registra una entrada y una salida.</li>
<li>Revisa el saldo en el kardex o en el informe.</li>
</ol>
<p>Si Windows o Excel bloquean el archivo descargado, el primer video de uso en <a href="/admix">ADMIX</a> muestra cómo desbloquearlo. Las macros se pueden usar. El código VBA de FREE está bloqueado y no se edita.</p>
<h2>FREE y PRO</h2>
<p>ADMIX FREE se descarga gratis en esta página. Incluye kardex, productos, terceros, documentos, entradas, salidas, devoluciones e informe.</p>
<p>ADMIX PRO está próximamente. Sumará cuentas por cobrar, cuentas por pagar, más capacidad y reportes de cartera. El aviso de lanzamiento está en <a href="/admix">la landing de ADMIX</a>. PRO no reemplaza la descarga gratuita.</p>
<p><strong>Aviso:</strong> ADMIX es control extracontable y de práctica. No es un ERP y no emite factura electrónica con CUFE ante la DIAN.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿Cuál versión debo descargar?</h3>
<p>Elige ADMIX FREE v2.0.0, que es la recomendada. La 1.0.0 histórica sigue disponible en el modal.</p>
<h3>¿ADMIX FREE es lo mismo que ADMIX PRO?</h3>
<p>No. FREE se descarga gratis en esta página y en /descargas. PRO está próximamente y su aviso está en /admix. PRO no sustituye la descarga gratuita del curso.</p>
<h3>¿Qué incluye la plantilla de inventario?</h3>
<p>Productos, terceros, documentos, entradas, salidas, devoluciones, kardex con promedio ponderado e informe de existencias. También exporta esos datos.</p>
<h3>¿Cómo registro entradas y salidas?</h3>
<p>Abre el kardex desde el panel, elige entrada o salida, indica el producto y la cantidad, y guarda. El saldo del producto se actualiza con ese movimiento.</p>
<h3>¿Cómo desbloqueo las macros?</h3>
<p>Extrae el ZIP, abre el archivo en Excel para Windows y habilita el contenido. Si el archivo llega bloqueado, sigue el video de desbloqueo enlazado en /admix.</p>
<h3>¿Funciona en cualquier Excel?</h3>
<p>La plantilla usa macros y formularios. Está pensada para Excel en Windows. Hay que habilitar las macros al abrirla.</p>
<h3>¿Dónde veo FREE y PRO?</h3>
<p>La descarga gratuita está en esta página. La comparación y los videos de uso están en la landing de ADMIX.</p>`,
  },
  'retencion-en-la-fuente': {
    title: 'Retención en la fuente: quién retiene, tarifas y cómo se contabiliza',
    seoTitle: 'Retención en la fuente: quién retiene, tarifas y asientos',
    seoDescription:
      'La retención en la fuente la practica el agente al pagar. La tarifa depende del concepto y de si quien cobra declara renta. Incluye asientos.',
    seoKeywords: [
      'retención en la fuente',
      'quién practica la retención en la fuente',
      'tarifa retención en la fuente',
      'contabilización retención en la fuente',
      'retención a no declarante',
      'autorretenedor retención',
    ],
    bodyHtml: `<p><strong>Respuesta rápida:</strong> la retención en la fuente es un anticipo del impuesto. Quien paga, si es agente de retención, descuenta un porcentaje al pagar o al abonar en cuenta y lo consigna a la DIAN. La tarifa sale del concepto y de la calidad de quien cobra. El nombre viejo «régimen común» habla del IVA. No decide la tarifa de renta.</p>
<p>La definición corta está en <a href="/que-es-retencion-en-la-fuente">qué es la retención en la fuente</a>. Las bases y los porcentajes de la tabla están en <a href="/tabla-retencion-en-la-fuente-excel">tabla de retención en Excel</a>. El cálculo con las dos partes y el asiento está en la <a href="/herramientas/retencion-fuente-asientos">herramienta de retención y asientos</a>.</p>
<h2>Quién practica la retención</h2>
<p>El artículo 368 del Estatuto Tributario nombra agentes de retención a las entidades de derecho público, los fondos, los consorcios, las uniones temporales y las demás personas jurídicas, sucesiones ilíquidas y sociedades de hecho que intervienen en pagos sujetos a retención.</p>
<p>Una persona natural también retiene si es comerciante y en el año anterior tuvo patrimonio bruto o ingresos brutos superiores a 30.000 UVT. Así lo dice el artículo 368-2. Esa obligación cubre honorarios, comisiones, servicios, arrendamientos, rendimientos financieros y compras. Para los pagos de 2027 se mira el año 2026: con la UVT de ese año, $52.374, 30.000 UVT son $1.571.220.000.</p>
<p>El contribuyente del régimen SIMPLE no practica retención de renta ni de ICA. Las excepciones son los pagos laborales y los pagos a no residentes. El artículo 911, modificado por el artículo 76 de la Ley 2646 de 2026, dice que los contribuyentes del SIMPLE <em>«no estarán sujetos a retención en la fuente, incluida la retención a título del impuesto de industria y comercio consolidado, y tampoco estarán obligados a practicar retenciones y autorretenciones en la fuente, incluidas las del impuesto de industria y comercio, avisos y tableros y sobretasa bomberil, con excepción de las correspondientes a pagos laborales»</em>.</p>
<p>Desde el 1 de enero de 2027, quien le vende a un contribuyente del SIMPLE ya no tiene la autorretención que ordenaba el texto anterior de ese artículo. La reteIVA sigue: el SIMPLE que es responsable de IVA la practica cuando le compra a otro contribuyente del SIMPLE, según el numeral 9 del artículo 437-2.</p>
<p>Si quien paga no es agente de retención, el pago sale completo. La retención de renta de ese pago es cero.</p>
<h2>A quién se le retiene y con qué tarifa</h2>
<p>Se le retiene a quien recibe el pago, cuando ese pago está sujeto a retención. La tarifa de compras y de servicios cambia si quien cobra declara renta.</p>
<p>En compras generales, el declarante soporta 2,5% y la persona natural no declarante soporta 3,5%. La base mínima es 10 UVT. En servicios generales, el declarante soporta 4% y el no declarante 6%. La base mínima es 2 UVT. Esas bases son las del Decreto 572 de 2025. El beneficiario informa si declaró renta el año anterior o si está obligado a declararla.</p>
<p>Los honorarios no tienen base mínima. La persona jurídica soporta 11%. La persona natural soporta 10%, y 11% cuando los pagos del año superan 3.300 UVT, si opta por tomar costos y gastos. Si no los toma, la retención se lee en la tabla del artículo 383: <a href="/tabla-retencion-laboral">retención a trabajadores</a>. La misma regla cubre las comisiones y los servicios personales de una persona natural, según el parágrafo 1 de ese artículo.</p>
<p>El arrendamiento de inmuebles retiene 3,5% desde 10 UVT. El arrendamiento de muebles retiene 4% y no tiene base mínima.</p>
<p>La base es el valor antes de IVA, cuando el impuesto está discriminado en la factura. El corte se mide con la UVT de 2027, que es $55.673: 10 UVT quedan en $557.000 y 2 UVT en $111.000, con la aproximación del artículo 868.</p>
<h2>Cuándo no se retiene renta</h2>
<p>No se retiene renta cuando el pago es inferior a la base mínima del concepto. Tampoco se retiene a un no contribuyente o a un exento de renta, según el artículo 1.2.4.1 del Decreto 1625 de 2016.</p>
<p>Al contribuyente del SIMPLE no se le retiene renta ni ICA. Si entregó el RUT con esa calidad antes del pago y aun así le retienen, puede exigir la devolución al agente, con intereses de mora pasados treinta días de la solicitud. La retención de IVA puede seguir, si el comprador es responsable de IVA y la operación está gravada.</p>
<p>Al autorretenedor de renta designado por la DIAN, con la responsabilidad 15 en el RUT, el comprador no le practica la retención de renta. El autorretenedor se la practica a sí mismo, a la tarifa del concepto. Si quien paga es una persona natural que no es agente de retención, esa autorretención no procede: artículo 1.2.6.4 del Decreto 1625 de 2016. La autorretención especial de renta, la que varias sociedades practican por su actividad, convive con la retención ordinaria: el comprador sí retiene cuando la norma lo ordena. Ser gran contribuyente no convierte, por sí solo, a la empresa en autorretenedor.</p>
<h2>Retención de IVA</h2>
<p>La reteIVA es otra retención. La tarifa general es el 15% del IVA facturado, artículo 437-1. Los agentes están en el artículo 437-2: entre ellos, las entidades estatales, los grandes contribuyentes y el responsable de IVA que le compra a un contribuyente del SIMPLE.</p>
<p>Dos responsables de IVA que no son grandes contribuyentes no se practican reteIVA entre sí. Si el vendedor no cobra IVA, no hay reteIVA. La cuantía mínima es la misma de renta: 2 UVT en servicios y 10 UVT en compras.</p>
<h2>Ejemplo: compra entre dos sociedades</h2>
<p>Una sociedad agente de retención le compra mercancía a otra sociedad declarante. Las dos son responsables de IVA. Ninguna es gran contribuyente. La compra es de $1.200.000 más IVA del 19%, $228.000. La base supera 10 UVT. La retención de renta es el 2,5% de $1.200.000: $30.000. No hay reteIVA. El proveedor recibe $1.398.000.</p>
<table>
<thead><tr><th>Cuenta</th><th>Concepto</th><th>Débito</th><th>Crédito</th></tr></thead>
<tbody>
<tr><td>1435</td><td>Mercancías no fabricadas por la empresa</td><td>$1.200.000</td><td></td></tr>
<tr><td>2408</td><td>IVA descontable</td><td>$228.000</td><td></td></tr>
<tr><td>236540</td><td>Retención en la fuente, compras</td><td></td><td>$30.000</td></tr>
<tr><td>2205</td><td>Proveedores nacionales</td><td></td><td>$1.398.000</td></tr>
</tbody>
</table>
<p>El vendedor registra el ingreso completo. La retención baja lo que el cliente le debe y queda como saldo a favor.</p>
<table>
<thead><tr><th>Cuenta</th><th>Concepto</th><th>Débito</th><th>Crédito</th></tr></thead>
<tbody>
<tr><td>1305</td><td>Clientes</td><td>$1.398.000</td><td></td></tr>
<tr><td>135515</td><td>Retención en la fuente</td><td>$30.000</td><td></td></tr>
<tr><td>4135</td><td>Comercio al por mayor y al por menor</td><td></td><td>$1.200.000</td></tr>
<tr><td>2408</td><td>IVA generado</td><td></td><td>$228.000</td></tr>
</tbody>
</table>
<p>La cuenta 135515 se llama retención en la fuente. El anticipo de renta es la 135505. El costo de la mercancía vendida se registra en un asiento aparte.</p>
<h2>Ejemplo: el vendedor es autorretenedor</h2>
<p>La misma compra, $1.200.000 más IVA de $228.000, se le hace a una sociedad autorretenedora de renta. El comprador paga $1.428.000 y no acredita retención de renta.</p>
<table>
<thead><tr><th>Cuenta</th><th>Concepto</th><th>Débito</th><th>Crédito</th></tr></thead>
<tbody>
<tr><td>1435</td><td>Mercancías no fabricadas por la empresa</td><td>$1.200.000</td><td></td></tr>
<tr><td>2408</td><td>IVA descontable</td><td>$228.000</td><td></td></tr>
<tr><td>2205</td><td>Proveedores nacionales</td><td></td><td>$1.428.000</td></tr>
</tbody>
</table>
<p>El vendedor cobra la factura completa. La autorretención de compras, 2,5%, es $30.000. Se debita en 135515 y se acredita en 2365, porque es a la vez un saldo a favor y un valor por pagar a la DIAN.</p>
<table>
<thead><tr><th>Cuenta</th><th>Concepto</th><th>Débito</th><th>Crédito</th></tr></thead>
<tbody>
<tr><td>1305</td><td>Clientes</td><td>$1.428.000</td><td></td></tr>
<tr><td>4135</td><td>Comercio al por mayor y al por menor</td><td></td><td>$1.200.000</td></tr>
<tr><td>2408</td><td>IVA generado</td><td></td><td>$228.000</td></tr>
<tr><td>135515</td><td>Retención en la fuente</td><td>$30.000</td><td></td></tr>
<tr><td>2365</td><td>Retención en la fuente</td><td></td><td>$30.000</td></tr>
</tbody>
</table>
<h2>Compra a un no declarante y pago de quien no es agente</h2>
<p>Si la misma compra de $1.200.000 se le hace a una persona natural no declarante, y el comprador es agente, la tarifa es 3,5%. La retención es $42.000. El resto del asiento sigue el mismo orden: inventario, IVA descontable si el comprador es responsable, retención por pagar y neto al proveedor.</p>
<p>Si quien paga es una persona natural que no llega al tope del artículo 368-2, no practica retención de renta. El proveedor recibe la base y el IVA. El asiento del comprador no lleva la cuenta 2365.</p>
<h2>Cuentas del PUC</h2>
<p>En el plan de cuentas de comerciantes, Decreto 2650 de 1993, la retención que la empresa practica se acredita en 2365 y en el auxiliar del concepto: 236540 compras, 236525 servicios, 236515 honorarios y 236530 arrendamientos. La reteIVA practicada va a 2367. La reteICA practicada va a 2368.</p>
<p>Quien sufre la retención debita 135515 por renta, 135517 por IVA retenido y 135518 por ICA retenido. El IVA de la operación se registra en 2408: al débito el descontable y al crédito el generado. Cada empresa puede abrir auxiliares. El nombre de la cuenta tiene que coincidir con el hecho.</p>
<p>El ICA es municipal. La reteICA depende del municipio, de la actividad y de si quien paga es agente de reteICA en ese territorio. Una tarifa de ejemplo sirve solo para esa ciudad.</p>
<h2>Preguntas frecuentes</h2>
<h3>¿El régimen común decide la tarifa de retención?</h3>
<p>El régimen común es el nombre anterior de responsable de IVA. La tarifa de renta depende del concepto y de si quien cobra declara renta. El IVA se mira aparte.</p>
<h3>¿Una sociedad le retiene el 2,5% a otra sociedad?</h3>
<p>Sí, en una compra general, si quien paga es agente, quien cobra es declarante, la base llega a 10 UVT y el vendedor no es autorretenedor ni del SIMPLE. En el ejemplo de $1.200.000, la retención es $30.000.</p>
<h3>¿A una persona no declarante se le retiene más?</h3>
<p>En compras generales, sí: 3,5% en lugar de 2,5%. En servicios generales, 6% en lugar de 4%, mientras el no declarante no supere 3.300 UVT en el año con el mismo agente.</p>
<h3>¿La retención se calcula sobre el IVA?</h3>
<p>La retención de renta se calcula sobre la base, sin el IVA discriminado. La reteIVA se calcula sobre el IVA, y la tarifa general es el 15%.</p>
<h3>¿Dónde calculo el valor y el asiento?</h3>
<p>En la <a href="/herramientas/retencion-fuente-asientos">herramienta de retención y asientos</a>. Indicas el concepto y la calidad de quien paga y de quien cobra. Usa la UVT de 2027.</p>
<h2>Fuentes</h2>
<ul>
<li>Estatuto Tributario, artículos 368, 368-2, 383, 392, 395, 401, 437-1, 437-2, 868 y 911.</li>
<li>Decreto 1625 de 2016, artículos 1.2.4.1, 1.2.4.3.1, 1.2.4.4.1, 1.2.4.4.14, 1.2.4.9.1, 1.2.6.4 y 1.3.2.1.12.</li>
<li>Ley 2646 de 2026, artículos 53 y 76, que modifican los artículos 383 y 911 del Estatuto Tributario.</li>
<li>Decreto 572 de 2025, bases mínimas de servicios y compras.</li>
<li>Decreto 2650 de 1993, plan de cuentas de comerciantes.</li>
<li>Resolución DIAN 000045 de 2026, UVT 2027 de $55.673. Resolución DIAN 000238 de 2025, UVT 2026 de $52.374, para el tope del artículo 368-2.</li>
</ul>
<p>Aviso: contenido informativo. Confirma el RUT de cada parte y la norma vigente antes de practicar la retención.</p>`,
  },
};

export function getContentRefresh(slug: string): ContentRefresh | undefined {
  return CONTENT_REFRESH[slug];
}
