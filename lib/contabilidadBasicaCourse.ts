import {
  courseLessonEntryByRouteSlug,
  lessonSlugFromPublic,
} from '@/lib/courseLessonCatalog';
import { excelPublicCategoryHref } from '@/lib/excelCourses';

export const CONTABILIDAD_BASICA_SLUG = 'contabilidad-basica';
export const CONTABILIDAD_BASICA_COURSE_SLUG = 'contabilidad-basica';
export const CONTABILIDAD_BASICA_COURSE_PATH = '/curso-gratis/contabilidad-basica';
export const CONTABILIDAD_BASICA_MAP_PATH = '/guias/contabilidad-excel-tributaria';
/** Nombre visible del mapa y del menú. El slug de la categoría se conserva. */
export const CONTABILIDAD_HUB_LABEL = 'Contabilidad, Excel y Tributaria';
/** Curso anterior de contabilidad avanzada. Su mapa se unifica en contabilidad-basica. */
export const CONTABILIDAD_AVANZADA_SLUG = 'curso-contabilidad-avanzada-gratis-colombia';
/** Categoría interna de las guías públicas. No se lista en el menú ni en el sitemap de categorías. */
export const GUIAS_CONTABILIDAD_SLUG = 'guias-contabilidad';
export const CONTABILIDAD_BASICA_PROGRESS_KEY = 'contabilizalo-curso-contabilidad-basica';

export type LessonStatus = 'vigente' | 'cambio' | 'historico';

export interface CourseModule {
  id: string;
  title: string;
  slugs: readonly string[];
  /** El temario del curso conserva el módulo. El mapa público no lo lista. */
  hubHidden?: boolean;
}

/** Agrupación por tema. El temario y anterior/siguiente siguen este orden. El mapa público omite los módulos con hubHidden. */
export const CONTABILIDAD_BASICA_MODULES: readonly CourseModule[] = [
  {
    id: 'fundamentos',
    title: 'Fundamentos',
    slugs: [
      'curso-de-contabilidad-gratis',
      'que-es-la-contabilidad',
      'que-es-la-cuenta-t',
      'cuentas-contables-de-contabilidad',
      'que-es-la-naturaleza-de-las-cuentas',
      'que-es-la-partida-doble',
      'clasificacion-de-las-cuentas-contables',
      'que-son-asientos-contables',
      'definicion-de-hechos-economicos',
      'ejercicios-de-contabilidad-gratis',
    ],
  },
  {
    id: 'empresas',
    title: 'Empresas, sociedades y capital',
    slugs: [
      'clasificacion-de-las-empresas',
      'que-son-las-sociedades-comerciales',
      'aportes-en-sociedades-de-personas',
      'aportes-en-sociedades-de-capital',
      'capital-suscrito-pagado-y-autorizado-sas',
      'consignacion-de-aportes-sociales',
      'contabilizacion-del-capital-inicial-de-una-sas',
      '03-contabilizacion-de-aportes-iniciales-en-la-empresa',
    ],
  },
  {
    id: 'soportes',
    title: 'Soportes y documentos',
    slugs: [
      'documentos-contables-y-no-contables',
      'requisitos-de-la-factura-de-venta',
      'formato-recibo-de-caja-menor',
      'comprobante-de-ingreso',
      'el-comprobante-de-egreso',
      'que-es-nota-credito-y-debito',
      'tipos-de-cheques',
      'tarjeta-de-kardex',
      'formato-de-cotizacion',
    ],
  },
  {
    id: 'impuestos',
    title: 'Impuestos',
    slugs: [
      'que-es-causacion-en-contabilidad',
      'actividades-mercantiles-y-no-mercantiles',
      'que-es-iva',
      'que-es-regimen-simplificado',
      'que-es-regimen-comun',
      'que-es-el-rut',
      'que-es-el-ica',
      'que-es-retencion-en-la-fuente',
      'que-es-rete-iva-que-es-iva-teorico',
      'que-es-rete-ica-retencion-de-industria-y-comercio',
      'que-es-el-cree-impuesto-para-la-equidad',
      'que-es-el-rete-cree',
      'autoretencion-por-cree-y-su-contabilizacion',
      'cree-en-ingresos-no-operacionales',
    ],
  },
  {
    id: 'operaciones',
    title: 'Operaciones y retenciones',
    slugs: [
      'regimen-comun-compra-a-regimen-simplificado',
      'regimen-simplificado-compra-a-regimen-comun',
      'regimen-comun-compra-a-regimen-comun',
      'gran-contribuyente-compra-a-regimen-comun',
      'regimen-comun-compra-a-gran-contribuyente-no-auto-retenedor',
      'contabilizacion-de-autoretenciones',
      'operaciones-entre-regimenes',
      'contabilizacion-de-compra-de-inventario',
      'contabilizacion-de-una-venta-de-mercancias',
      'documento-equivalente-a-factura',
      'comprando-al-regimen-simplificado',
      'contabilizacion-servicios-publicos',
      'que-son-diferidos-que-son-amortizaciones',
      'contabilizacion-de-arrendamiento',
      'que-son-activos-fijos-y-su-contabilizacion',
    ],
  },
  {
    id: 'inventarios',
    title: 'Inventarios',
    slugs: [
      'tipos-de-inventario-en-contabilidad',
      'metodo-de-inventario-peps',
      'ultimas-en-entrar-primeras-en-salir-ueps',
      'metodo-promedio-ponderado-inventarios',
      'que-es-inventario-periodico',
    ],
  },
  {
    id: 'conciliacion',
    title: 'Conciliación bancaria',
    slugs: [
      'conciliacion-bancaria',
      'conciliacion-bancaria-parte-2-extracto-y-auxiliar',
      'formato-de-conciliacion-bancaria',
      'contabilizacion-conciliacion-bancaria',
      'dinero-en-efectivo-se-consigna-en-el-banco',
    ],
  },
  {
    id: 'talleres',
    title: 'Nómina y talleres',
    slugs: [
      'tipos-de-contrato-de-trabajo',
      'salario-integral-y-factor-prestacional-en-colombia',
      'planteamiento-inicial-de-una-nomina',
    ],
  },
  {
    id: 'taller',
    title: 'Taller práctico',
    hubHidden: true,
    slugs: [
      'metodologia-curso-de-contabilidad-gratis-en-colombia',
      'curso-de-contabilidad-gratis-en-colombia',
    ],
  },
  {
    id: 'caja-bancos',
    title: 'Caja, bancos y caja menor',
    slugs: [
      'que-es-el-fondo-de-caja-menor-contabilidad',
      '28-como-se-hace-un-arqueo-de-caja-en-video',
      '29-causacion-de-la-caja-menor',
      '30-reembolso-de-caja-menor-y-su-contabilizacion',
      '33-como-se-contabilizan-los-sobrantes-en-caja',
      'consignando-saldos-de-caja-en-bancos',
      '19-abrir-una-cuenta-de-ahorros-contablemente',
      '32-contabilizacion-de-rendimientos-financieros',
    ],
  },
  {
    id: 'compras-ventas',
    title: 'Compras, ventas y devoluciones',
    slugs: [
      '12-regimen-comun-compra-a-gran-contribuyente-autorretenedor',
      '13-contabilizacion-de-entradas-de-mercancias-en-tarjetas-kardex',
      '14-contabilizacion-compra-de-mercancia-50credito-50-cheque',
      '15-como-contabilizar-una-venta-en-contabilidad',
      '16-compra-de-mercancias-a-persona-natural-declarante-de-renta',
      '17-regimen-comun-vende-a-regimen-comun',
      '18-nota-credito-devolucion-en-venta',
      '20-gran-contribuyente-autorretenedor-vende-a-regimen-comun',
      '22-devolucion-en-compras-manejo-contable',
      '24-contabilizacion-de-ventas-a-otra-ciudad',
      'descuentos-comerciales-condicionados-y-cancelacion-de-cuentas-por-pagar',
    ],
  },
  {
    id: 'gastos-ajustes',
    title: 'Gastos, diferidos y ajustes',
    slugs: [
      '8-contabilizacion-gastos-del-registro-mercantil',
      '9-contabilizacion-de-gastos-pagados-por-anticipado',
      'contabilizacion-de-reparaciones-locativas',
      'contabilizacion-de-gastos-por-publicidad-y-propaganda',
      '21-contabilizacion-de-gastos-no-operacionales',
      '27-como-contabilizar-un-ingreso-no-operacional-de-una-empresa',
      '31-re-clasificacion-de-cuentas-contables',
      '34-ajuste-de-diferidos-gastos-pagados-por-anticipado-por-arrendamiento',
      '35-ajuste-amortizacion-de-gasto-pagado-por-anticipado-por-papeleria',
      '36-sobrante-de-inventario-y-su-contabilizacion',
      '37-faltantes-de-inventario-y-su-contabilizacion',
    ],
  },
  {
    id: 'prestamos',
    title: 'Préstamos e intereses',
    slugs: [
      '25-como-contabilizar-un-credito-bancario',
      '26-como-contabilizar-un-prestamo-a-un-empleado',
      '38-ajuste-contable-por-cuotas-pagadas-segun-prestamo',
      'causacion-y-pago-de-intereses-y-cuota-prestamo',
    ],
  },
  {
    id: 'conciliacion-taller',
    title: 'Conciliación del taller',
    slugs: [
      '39-1-como-se-realiza-una-conciliacion-bancaria-paso-a-paso',
      '39-2-como-establecer-diferencias-en-una-conciliacion-bancaria',
      '39-3-formato-de-conciliacion-bancaria-y-su-diligenciamiento',
      '39-4-como-se-contabiliza-la-conciliacion-bancaria',
    ],
  },
  {
    id: 'nomina-taller',
    title: 'Nómina, PILA y liquidación',
    slugs: [
      'clasificacion-de-los-empleados-segun-reforma-tributaria-2014',
      'tabla-del-articulo-383-empleados-independientes-no-declarantes',
      'contabilizacion-pago-de-honorarios-persona-natural-empleado',
      '40-1-como-liquidar-la-nomina-paso-a-paso-facil-total-devengado',
      '40-2-que-son-las-deducciones-de-nomina',
      '40-3-liquidacion-de-aportes-por-parte-del-empleador',
      '40-4-como-se-calculan-las-provisiones-de-nomina-prestaciones-sociales',
      '40-5-como-se-contabiliza-la-nomina-paso-a-paso',
      '40-6-registro-contable-de-las-provisiones-de-nomina-y-aportes-del-empleador',
      '41-contabilizacion-del-pago-de-la-nomina',
      '42-contabilizacion-pago-de-servicios-a-persona-natural-categoria-empleado',
      '43-todo-sobre-contabilizacion-y-pago-de-la-seguridad-social-y-operadores-de-pila',
      'cuando-y-como-se-paga-la-prima-de-servicios-plazos',
      'como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso',
    ],
  },
  {
    id: 'formularios',
    title: 'Formularios y pagos de impuestos',
    slugs: [
      'que-es-el-calendario-tributario-y-como-entenderlo',
      'que-es-la-firma-digital-y-donde-adquirirla-obligados-virtualmente',
      'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian',
      'como-se-contabiliza-el-pago-de-retención-en-la-fuente',
      'quien-practica-las-autorretenciones-de-un-impuesto-en-una-operacion',
      'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso',
      'como-ajustar-las-cuentas-del-iva-luego-de-la-declaracion',
      'como-diligenciar-el-formulario-de-ica-paso-a-paso',
      'como-se-contabiliza-el-pago-del-ica-Imp-Industria-y-comercio',
      'liquidación-y-pago-del-reteica-diligenciamiento-de-formulario',
      'como-se-contabiliza-el-pago-de-las-retenciones-por-ica',
      'como-diligenciar-y-pagar-formulario-de-las-autorretenciones-por-cree',
      'que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato',
    ],
  },
  {
    id: 'cierre',
    title: 'Cierre y estados financieros',
    slugs: [
      'que-es-y-cómo-elaborar-un-balance-de-prueba-o-comprobacion',
      'que-son-los-estados-financieros-balance-general',
      'que-es-y-como-elaborar-un-estado-de-resultados-paso-a-paso',
      'que-es-el-balance-general-y-como-elaborarlo-en-excel-paso-a-paso',
      'que-es-y-como-elaborar-y-comprobante-de-cierre-contable',
      'que-es-la-provision-de-cartera-tipos-calculo-y-contabilizacion',
      'final-del-curso-taller-practico-de-contabilidad',
    ],
  },
];

const HISTORICO = new Set([
  'que-es-el-cree-impuesto-para-la-equidad',
  'que-es-el-rete-cree',
  'autoretencion-por-cree-y-su-contabilizacion',
  'cree-en-ingresos-no-operacionales',
  'como-diligenciar-y-pagar-formulario-de-las-autorretenciones-por-cree',
]);

const CAMBIO = new Set([
  'cuentas-contables-de-contabilidad',
  'clasificacion-de-las-empresas',
  'que-son-las-sociedades-comerciales',
  'documentos-contables-y-no-contables',
  'requisitos-de-la-factura-de-venta',
  'que-es-nota-credito-y-debito',
  'tipos-de-cheques',
  'actividades-mercantiles-y-no-mercantiles',
  'que-es-iva',
  'que-es-regimen-simplificado',
  'que-es-regimen-comun',
  'que-es-el-rut',
  'que-es-el-ica',
  'que-es-retencion-en-la-fuente',
  'que-es-rete-iva-que-es-iva-teorico',
  'que-es-rete-ica-retencion-de-industria-y-comercio',
  'regimen-comun-compra-a-regimen-simplificado',
  'regimen-simplificado-compra-a-regimen-comun',
  'regimen-comun-compra-a-regimen-comun',
  'gran-contribuyente-compra-a-regimen-comun',
  'regimen-comun-compra-a-gran-contribuyente-no-auto-retenedor',
  'contabilizacion-de-autoretenciones',
  'operaciones-entre-regimenes',
  'contabilizacion-de-compra-de-inventario',
  'contabilizacion-de-una-venta-de-mercancias',
  'documento-equivalente-a-factura',
  'comprando-al-regimen-simplificado',
  'contabilizacion-servicios-publicos',
  'que-son-diferidos-que-son-amortizaciones',
  'contabilizacion-de-arrendamiento',
  'que-son-activos-fijos-y-su-contabilizacion',
  'ultimas-en-entrar-primeras-en-salir-ueps',
  'tipos-de-contrato-de-trabajo',
  'salario-integral-y-factor-prestacional-en-colombia',
  'planteamiento-inicial-de-una-nomina',
  'clasificacion-de-los-empleados-segun-reforma-tributaria-2014',
  'tabla-del-articulo-383-empleados-independientes-no-declarantes',
  '12-regimen-comun-compra-a-gran-contribuyente-autorretenedor',
  '16-compra-de-mercancias-a-persona-natural-declarante-de-renta',
  '17-regimen-comun-vende-a-regimen-comun',
  '20-gran-contribuyente-autorretenedor-vende-a-regimen-comun',
  'que-es-la-firma-digital-y-donde-adquirirla-obligados-virtualmente',
  'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso',
  'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian',
]);

export interface CourseChangeNote {
  lead: string;
  points: readonly string[];
}

const VIDEO_NOTES: Record<string, CourseChangeNote> = {
  'curso-de-contabilidad-gratis': {
    lead: 'La ruta del curso se mantiene: primero los conceptos y después la práctica en Excel.',
    points: ['Las clases de impuestos avisan qué nombre, tarifa o norma cambió.'],
  },
  'que-es-la-contabilidad': {
    lead: 'La idea de la contabilidad como registro, medición e información para decidir sigue vigente.',
    points: ['El marco actual en Colombia se lee en la explicación de hoy.'],
  },
  'cuentas-contables-de-contabilidad': {
    lead: 'El video recorre el PUC de comerciantes: clase, grupo, cuenta y subcuenta. Esa lectura sigue sirviendo para estudiar.',
    points: [
      'Hoy cada empresa arma su plan según el marco de información financiera que le aplica, bajo la Ley 1314 de 2009.',
      'El PUC de comerciantes queda como referencia de estudio y de práctica. En ese catálogo, 1105 es caja, 1305 es clientes y 2205 es proveedores.',
      'El Excel de la clase sirve para consultar ese catálogo. El asiento se lee por el nombre de la cuenta.',
    ],
  },
  'clasificacion-de-las-empresas': {
    lead: 'Los criterios del video siguen sirviendo como mapa: actividad, propietarios, capital y lucro.',
    points: [
      'El tamaño legal se confirma con ingresos, activos o personal, según la norma del trámite.',
      'Una SAS es un tipo societario. El tamaño se mira después, con las cifras del periodo.',
    ],
  },
  'que-son-las-sociedades-comerciales': {
    lead: 'La distinción entre sociedad de personas y sociedad de capital sigue sirviendo.',
    points: [
      'En la práctica también existe la sociedad de un solo accionista, como ocurre en muchas SAS.',
      'El tipo societario se confirma en el documento de constitución. El capital suscrito y el pagado se registran por separado.',
    ],
  },
  'documentos-contables-y-no-contables': {
    lead: 'La diferencia entre documento que asienta y documento informativo se mantiene.',
    points: [
      'Hoy el soporte principal de una venta, cuando hay obligación de facturar, es la factura electrónica validada por la DIAN.',
      'La cotización y el pedido siguen sin asiento. Un Excel de práctica acompaña el control interno.',
    ],
  },
  'requisitos-de-la-factura-de-venta': {
    lead: 'El video explica la factura en papel. Hoy la factura de venta, cuando es obligatoria, es electrónica y la valida la DIAN.',
    points: [
      'Siguen el nombre, el NIT, el número, la fecha, el detalle y el valor. Se agregan la generación electrónica, la firma, el CUFE y la validación de la DIAN.',
      'La factura en papel pedía datos del impresor. Esos datos describen la factura física de antes.',
      'Un Excel sirve para practicar los campos. La factura electrónica es el documento que queda validado.',
    ],
  },
  'que-es-nota-credito-y-debito': {
    lead: 'El efecto de la nota sobre la factura original se mantiene. La forma del documento cambió.',
    points: [
      'La nota crédito disminuye una venta o una compra ya facturada. La nota débito aumenta ese valor.',
      'Cuando la factura es electrónica, la nota también se expide en forma electrónica.',
    ],
  },
  'tipos-de-cheques': {
    lead: 'La lectura del cheque al portador, nominativo, cruzado, de gerencia o posfechado sigue sirviendo.',
    points: [
      'En muchas pymes el pago de hoy es por transferencia. El cheque sigue apareciendo en cobros y en ejercicios.',
      'El registro espera el cobro efectivo. Si el banco lo devuelve, el cliente vuelve a deber.',
    ],
  },
  'actividades-mercantiles-y-no-mercantiles': {
    lead: 'La distinción del video entre actividad mercantil y no mercantil se mantiene.',
    points: [
      'La actividad inscrita se confirma en el RUT.',
      'La habitualidad importa: una venta aislada de un bien personal deja a la persona fuera del comercio habitual.',
    ],
  },
  'que-es-iva': {
    lead: 'La diferencia entre gravado, exento y excluido sigue siendo útil.',
    points: [
      'La tarifa general de hoy es 19 %. Hay tarifas diferenciales para ciertos bienes.',
      'Los nombres de régimen común y simplificado del video se leen hoy como responsable y no responsable de IVA.',
    ],
  },
  'que-es-regimen-simplificado': {
    lead: 'El régimen simplificado, el tope de 4.000 UVT y la forma de facturar del video cambiaron.',
    points: [
      'Hoy se habla de no responsable de IVA.',
      'En una compra a un no responsable no hay IVA descontable. El soporte, cuando aplica, es el documento soporte.',
    ],
  },
  'que-es-regimen-comun': {
    lead: 'El nombre régimen común se lee hoy como responsable de IVA.',
    points: [
      'El responsable factura, declara y lleva el IVA de las operaciones gravadas.',
      'La tarifa general del ejemplo de clase es 19 %.',
    ],
  },
  'que-es-el-rut': {
    lead: 'La función del RUT se mantiene: identificar, ubicar y clasificar al contribuyente.',
    points: [
      'El formulario gráfico del video puede haber cambiado.',
      'Antes de facturar o retener se revisan las responsabilidades vigentes: IVA, retención, facturación y autorretención.',
    ],
  },
  'que-es-el-ica': {
    lead: 'El ICA sigue siendo un impuesto municipal sobre la actividad.',
    points: [
      'La tarifa depende de la actividad y del acuerdo del municipio. Se expresa por mil.',
      'Avisos y tableros pueden ir como impuesto complementario, según el municipio.',
    ],
  },
  'que-es-retencion-en-la-fuente': {
    lead: 'La retención sigue siendo un anticipo del impuesto, descontado al pagar o al abonar en cuenta.',
    points: [
      'El mecanismo del video se mantiene. Bases y tarifas se toman de la regla vigente.',
      'A un autorretenedor no se le practica la retención de renta: él se practica su propio anticipo.',
    ],
  },
  'que-es-rete-iva-que-es-iva-teorico': {
    lead: 'La reteIVA sigue vigente. El IVA teórico de las compras a no responsables se derogó.',
    points: [
      'Los agentes y las bases de la reteIVA se confirman con la regla de hoy.',
      'En una compra actual a un no responsable no se calcula IVA teórico y no se practica reteIVA.',
    ],
  },
  'que-es-rete-ica-retencion-de-industria-y-comercio': {
    lead: 'La reteICA sigue siendo un anticipo municipal del ICA.',
    points: [
      'La tarifa sale de la actividad, del código CIIU y del municipio.',
      'Se declara y se paga en el municipio. Una tarifa de ejemplo sirve para esa ciudad y esa actividad.',
    ],
  },
  'que-es-el-cree-impuesto-para-la-equidad': {
    lead: 'El video explica el CREE de la Ley 1607 de 2012. Ese impuesto se derogó desde el año gravable 2017.',
    points: [
      'El video sirve para entender qué fue el CREE.',
      'Un cierre actual calcula la renta con la regla vigente.',
    ],
  },
  'que-es-el-rete-cree': {
    lead: 'La retención a título de CREE, las tarifas del Decreto 862 y el IVA del 16 % quedaron en los documentos de esos años.',
    points: [
      'Una factura de 2014 puede mostrar reteCREE. Una factura actual usa la tarifa de IVA vigente y la retención de renta que corresponda.',
    ],
  },
  'autoretencion-por-cree-y-su-contabilizacion': {
    lead: 'El video explica la autorretención a título de CREE. Desde 2017 esa autorretención dejó de practicarse.',
    points: ['Hoy el mecanismo vigente, cuando el RUT lo indica, es la autorretención de renta.'],
  },
  'cree-en-ingresos-no-operacionales': {
    lead: 'La autorretención de CREE sobre un ingreso no operacional dejó de aplicar desde el año gravable 2017.',
    points: ['Un interés de hoy se registra como ingreso financiero, sin CREE.'],
  },
  'como-diligenciar-y-pagar-formulario-de-las-autorretenciones-por-cree': {
    lead: 'El formulario de autorretención del CREE se usaba cuando ese impuesto existía. El CREE se derogó desde el año gravable 2017.',
    points: [
      'Ese formulario quedó para leer declaraciones de esos años.',
      'Hoy la autorretención de renta, cuando aplica, se declara en el formulario 350.',
    ],
  },
  'regimen-comun-compra-a-regimen-simplificado': {
    lead: 'El video usa los nombres régimen común y régimen simplificado. Hoy se lee responsable y no responsable de IVA.',
    points: [
      'El vendedor no responsable no discrimina IVA. El comprador registra el costo o el gasto por el valor pagado.',
      'El soporte de esa compra, cuando aplica, es el documento soporte.',
    ],
  },
  'regimen-simplificado-compra-a-regimen-comun': {
    lead: 'Cuando un no responsable le compra a un responsable, el vendedor sí cobra IVA si la venta está gravada.',
    points: [
      'El comprador no responsable lleva ese IVA al costo o al gasto.',
      'Los nombres del video se traducen a no responsable y responsable.',
    ],
  },
  'regimen-comun-compra-a-regimen-comun': {
    lead: 'La compra entre responsables registra el valor antes de impuesto, el IVA descontable y la cuenta por pagar.',
    points: [
      'El nombre de búsqueda sigue siendo régimen común. La regla de hoy habla de responsable de IVA.',
      'El soporte es la factura electrónica. La tarifa general del ejemplo es 19 %.',
    ],
  },
  'gran-contribuyente-compra-a-regimen-comun': {
    lead: 'La calidad de gran contribuyente deja igual el valor de la mercancía y puede cambiar quién practica retenciones.',
    points: [
      'Antes del asiento se revisa el RUT del vendedor: responsable de IVA y autorretenedor.',
      'El comprador gran contribuyente suele ser agente de retención de renta.',
    ],
  },
  'regimen-comun-compra-a-gran-contribuyente-no-auto-retenedor': {
    lead: 'Ser gran contribuyente y ser autorretenedor se leen por separado en el RUT.',
    points: [
      'Si el vendedor es gran contribuyente y no es autorretenedor, el comprador agente practica la retención de renta.',
      'Si el RUT muestra la responsabilidad de autorretenedor, el comprador deja de practicar esa retención.',
    ],
  },
  'contabilizacion-de-autoretenciones': {
    lead: 'La autorretención de hoy es la de renta, cuando el RUT muestra esa calidad.',
    points: [
      'La autorretención de CREE quedó en los registros de esos años.',
      'El cliente no ve ese descuento en la factura. La tarifa es la del concepto vigente.',
    ],
  },
  'operaciones-entre-regimenes': {
    lead: 'El mapa del video sigue sirviendo. Los nombres se leen hoy con responsable y no responsable de IVA.',
    points: [
      'Responsable que compra a responsable descuenta el IVA de la compra gravada.',
      'Responsable que compra a no responsable registra el valor pagado, sin IVA descontable.',
      'No responsable que compra a responsable lleva el IVA pagado al costo.',
    ],
  },
  'contabilizacion-de-compra-de-inventario': {
    lead: 'La compra de mercancía sigue entrando al inventario. El IVA se separa cuando es descontable.',
    points: [
      'Si el comprador es responsable y el IVA es descontable, el inventario entra por el valor antes del impuesto.',
      'Si el IVA no es descontable, entra al costo. El soporte es la factura del proveedor.',
    ],
  },
  'contabilizacion-de-una-venta-de-mercancias': {
    lead: 'La venta y el costo siguen siendo dos hechos cuando el inventario es permanente.',
    points: [
      'El ingreso se registra antes de IVA. El IVA generado es un pasivo.',
      'El costo sale del kardex. El soporte de la venta, cuando es obligatorio, es la factura electrónica.',
    ],
  },
  'documento-equivalente-a-factura': {
    lead: 'El documento equivalente y el documento soporte son soportes distintos.',
    points: [
      'El documento equivalente lo expide quien vende, en los casos que la norma autoriza.',
      'El documento soporte lo genera el comprador cuando le compra a alguien no obligado a facturar.',
      'Varios documentos equivalentes hoy se expiden de forma electrónica. La lista vigente se confirma en la DIAN.',
    ],
  },
  'comprando-al-regimen-simplificado': {
    lead: 'Comprar al régimen simplificado se lee hoy como comprarle a un no responsable o a un no obligado a facturar.',
    points: [
      'El asiento sigue sin IVA descontable, porque el vendedor no lo cobró.',
      'Cuando aplica, el soporte es el documento soporte electrónico.',
    ],
  },
  'contabilizacion-servicios-publicos': {
    lead: 'La causación del servicio público se mantiene: primero la factura y después el pago.',
    points: [
      'El gasto nace cuando llega la factura, aunque el pago sea en otra fecha.',
      'El IVA se separa solo cuando es descontable.',
    ],
  },
  'que-son-diferidos-que-son-amortizaciones': {
    lead: 'El ejemplo del pago anticipado sigue sirviendo. Hoy se habla de gastos pagados por anticipado.',
    points: [
      'Un pago que cubre varios meses se reparte. Cada mes lleva al gasto la parte de ese periodo.',
      'La amortización es ese paso mensual del anticipo al gasto.',
    ],
  },
  'contabilizacion-de-arrendamiento': {
    lead: 'El arriendo pagado por anticipado se sigue repartiendo entre los meses que cubre.',
    points: [
      'El canon del mes es gasto cuando el local sirve para administrar o vender, y costo cuando el inmueble se usa para producir.',
      'El soporte es el contrato y la factura o el documento de cobro.',
    ],
  },
  'que-son-activos-fijos-y-su-contabilizacion': {
    lead: 'La compra y la depreciación siguen siendo el registro básico. Las NIIF llaman a estos bienes propiedades, planta y equipo.',
    points: [
      'El activo entra por su costo. El IVA va aparte cuando es descontable.',
      'La depreciación reparte ese costo durante la vida útil.',
    ],
  },
  'ultimas-en-entrar-primeras-en-salir-ueps': {
    lead: 'El kardex UEPS sirve para estudiar el movimiento de costos.',
    points: [
      'En estados financieros bajo NIIF para Pymes el costo de inventario sale por PEPS o por promedio ponderado.',
    ],
  },
  'tipos-de-contrato-de-trabajo': {
    lead: 'Los tipos de contrato del video siguen: término fijo, indefinido, obra o labor y ocasional.',
    points: [
      'El término fijo máximo es de 4 años y debe ir por escrito. La obra o labor también debe ir por escrito.',
      'El contrato de prestación de servicios queda fuera del contrato de trabajo.',
    ],
  },
  'salario-integral-y-factor-prestacional-en-colombia': {
    lead: 'El salario integral sigue pidiendo pacto escrito, un monto de por lo menos 10 mínimos y un factor de por lo menos el 30 %.',
    points: [
      'En {{anio}}, diez mínimos son {{diezSmmlv}} y el integral mínimo, con el 30 %, es {{integralMinimo}}.',
      'Las cifras del video se comparan con las de la explicación de hoy.',
    ],
  },
  'planteamiento-inicial-de-una-nomina': {
    lead: 'La nómina se sigue armando con contrato, salario, devengados y deducciones.',
    points: [
      'En {{anio}} el mínimo es {{smmlv}} y el auxilio de transporte es {{auxilio}}.',
      'Salud y pensión del trabajador siguen en 4 % cada una. El neto es el devengado menos las deducciones.',
    ],
  },
  'clasificacion-de-los-empleados-segun-reforma-tributaria-2014': {
    lead: 'Las categorías de la reforma de 2014 se leen hoy con el contrato y el concepto del pago.',
    points: [
      'Un empleado tiene salario y retención por rentas de trabajo, con la tabla del artículo 383.',
      'Un independiente usa la tarifa y la base en UVT del concepto. En {{uvtAnio}} la UVT es {{uvt}}.',
    ],
  },
  'tabla-del-articulo-383-empleados-independientes-no-declarantes': {
    lead: 'La tabla del artículo 383 sigue siendo la de las rentas de trabajo.',
    points: [
      'Primero se depura el pago, luego se expresa en UVT y se ubica el rango.',
      'En {{uvtAnio}} la UVT es {{uvt}}. La retención en pesos del video se recalcula con esa UVT.',
    ],
  },
  '12-regimen-comun-compra-a-gran-contribuyente-autorretenedor': {
    lead: 'Antes de retener renta se mira el RUT del vendedor.',
    points: [
      'Con la responsabilidad de autorretenedor, el comprador deja de practicar la retención de renta.',
      'Ser gran contribuyente deja esa retención en manos de la regla del RUT. El nombre régimen común se lee como responsable de IVA.',
    ],
  },
  '16-compra-de-mercancias-a-persona-natural-declarante-de-renta': {
    lead: 'La etiqueta de declarante o no declarante ya no decide sola el soporte ni la tarifa.',
    points: [
      'Hoy se mira si el vendedor debe expedir factura, la base en UVT y la calidad del comprador.',
      'Si el vendedor no está obligado a facturar, el soporte es el documento soporte electrónico, cuando esa obligación aplica.',
      'En {{uvtAnio}} la UVT es {{uvt}}.',
    ],
  },
  '17-regimen-comun-vende-a-regimen-comun': {
    lead: 'La venta entre responsables registra el ingreso, el IVA generado y el cobro o la cuenta por cobrar.',
    points: [
      'El nombre régimen común se lee como responsable de IVA.',
      'El soporte, cuando la factura es obligatoria, es la factura electrónica.',
      'Un descuento por pronto pago se registra cuando el cliente cumple la condición.',
    ],
  },
  '20-gran-contribuyente-autorretenedor-vende-a-regimen-comun': {
    lead: 'El autorretenedor registra la venta y, aparte, su autorretención.',
    points: [
      'El comprador registra la compra y el IVA. La autorretención del vendedor queda en la contabilidad del vendedor.',
      'Lo que el cliente paga depende de la responsabilidad que muestre el RUT.',
    ],
  },
  'que-es-la-firma-digital-y-donde-adquirirla-obligados-virtualmente': {
    lead: 'La firma sigue identificando a quien presenta el trámite virtual. El procedimiento del video cambió.',
    points: [
      'Hoy el certificado o el instrumento de firma se pide a una entidad de certificación autorizada.',
      'La DIAN indica en su portal el mecanismo vigente. La firma permite enviar la declaración.',
    ],
  },
  'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso': {
    lead: 'El formulario 300 sigue siendo la declaración de IVA. Se arma con el IVA generado, el descontable y el saldo.',
    points: [
      'Las casillas del video se comparan con el formulario vigente en la DIAN.',
      'Un Excel liquida y revisa. La presentación se hace en los servicios de la DIAN.',
    ],
  },
  'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian': {
    lead: 'El formulario 350 sigue siendo la declaración de retención en la fuente.',
    points: [
      'Antes de declarar se cierra el mes: bases, tarifas y retenciones por concepto.',
      'La fecha de vencimiento depende del último dígito del NIT y del calendario de la DIAN.',
      'Un Excel suma y revisa. La presentación se hace en los servicios de la DIAN.',
    ],
  },
};

const DEFAULT_NOTE: CourseChangeNote = {
  lead: 'Si una cifra o un nombre del video no coincide, vale el texto de esta clase.',
  points: ['La explicación de hoy deja la regla y el ejemplo escritos.'],
};

const ARTICLE_DEFAULT_NOTE =
  'Este video puede haber cambiado respecto a la norma actual. Si una cifra o un nombre no coincide, vale el artículo.';

export function courseLessonPath(slug: string): string {
  return `${CONTABILIDAD_BASICA_COURSE_PATH}/${lessonSlugFromPublic(slug)}`;
}

export function courseLessonRoutePath(routeSlug: string): string {
  const entry = courseLessonEntryByRouteSlug(routeSlug);
  return `${CONTABILIDAD_BASICA_COURSE_PATH}/${entry?.lessonSlug ?? routeSlug}`;
}

export function courseLessonOrder(): string[] {
  return CONTABILIDAD_BASICA_MODULES.flatMap((module) => [...module.slugs]);
}

/** Guías que el mapa público sí lista. El curso conserva el orden completo. */
export function contabilidadBasicaHubLessons<T extends { publicSlug: string }>(lessons: T[]): T[] {
  const hidden = new Set(
    CONTABILIDAD_BASICA_MODULES.filter((module) => module.hubHidden).flatMap((module) => [
      ...module.slugs,
    ])
  );
  return lessons.filter((lesson) => !hidden.has(lesson.publicSlug));
}

export function sortByCourseOrder<T extends { slug?: { current?: string } | string }>(
  items: T[]
): T[] {
  const order = new Map(courseLessonOrder().map((slug, index) => [slug, index]));
  const slugOf = (item: T): string => {
    if (!item.slug) return '';
    return typeof item.slug === 'string' ? item.slug : item.slug.current ?? '';
  };
  return [...items].sort((a, b) => {
    const ia = order.get(slugOf(a));
    const ib = order.get(slugOf(b));
    if (ia == null && ib == null) return 0;
    if (ia == null) return 1;
    if (ib == null) return -1;
    return ia - ib;
  });
}

export function lessonStatus(slug: string): LessonStatus {
  if (HISTORICO.has(slug)) return 'historico';
  if (CAMBIO.has(slug)) return 'cambio';
  return 'vigente';
}

export const VIDEO_MAY_DIFFER =
  'Este video puede haber cambiado respecto a la norma actual.';

export function lessonStatusLabel(status: LessonStatus): string {
  if (status === 'historico') return 'Tema histórico';
  if (status === 'cambio') return 'Puede haber cambios';
  return 'Sigue vigente';
}

export function videoNoteForSlug(slug: string | undefined): CourseChangeNote {
  if (!slug) return DEFAULT_NOTE;
  return VIDEO_NOTES[slug] ?? DEFAULT_NOTE;
}

export function courseChangeHeading(status: LessonStatus): string {
  if (status === 'vigente') return 'Qué sigue vigente del video';
  return 'Qué cambió respecto al video';
}

export function articleVideoNoteForSlug(slug: string | undefined): string {
  if (!slug) return ARTICLE_DEFAULT_NOTE;
  const note = VIDEO_NOTES[slug];
  if (!note) return ARTICLE_DEFAULT_NOTE;
  const text = [note.lead, ...note.points].join(' ');
  return text.replace(/\s*El artículo[^.]*\./g, '').trim() || ARTICLE_DEFAULT_NOTE;
}

export function isHistoricalDownloadSlug(slug: string): boolean {
  return HISTORICO.has(slug);
}

export function isHistoricalCourseSlug(slug: string): boolean {
  return HISTORICO.has(slug);
}

export function isCourseLessonSlug(slug: string | undefined): boolean {
  if (!slug) return false;
  return courseLessonOrder().includes(slug);
}

/** Slug de la URL de clase, nuevo o el slug público anterior. */
export function isCourseLessonRouteSlug(slug: string | undefined): boolean {
  return Boolean(courseLessonEntryByRouteSlug(slug));
}

export function publicSlugForLessonRoute(routeSlug: string | undefined): string | undefined {
  return courseLessonEntryByRouteSlug(routeSlug)?.publicSlug;
}

export function isGuiasContabilidadSlug(slug: string | undefined): boolean {
  return slug === GUIAS_CONTABILIDAD_SLUG;
}

export function isHiddenCategorySlug(slug: string | undefined): boolean {
  return isGuiasContabilidadSlug(slug) || slug === CONTABILIDAD_AVANZADA_SLUG;
}

/**
 * La guía pública es el artículo para quien llega directo.
 * El video de la grabación queda en la clase del curso.
 */
export function publicGuideShowsVideo(slug: string | undefined): boolean {
  const publicSlug = publicSlugForLessonRoute(slug) ?? slug;
  if (!publicSlug || !isCourseLessonSlug(publicSlug)) return true;
  return false;
}

/** Categoría visible de una guía: el mapa unificado de contabilidad, Excel y tributaria. */
export function publicCategorySlug(categorySlug: string | undefined): string | undefined {
  if (isGuiasContabilidadSlug(categorySlug) || categorySlug === CONTABILIDAD_AVANZADA_SLUG) {
    return CONTABILIDAD_BASICA_SLUG;
  }
  return categorySlug;
}

export function publicCategoryHref(categorySlug: string | undefined): string | undefined {
  const slug = publicCategorySlug(categorySlug);
  if (!slug) return undefined;
  if (slug === CONTABILIDAD_BASICA_SLUG) return CONTABILIDAD_BASICA_MAP_PATH;
  const excelHref = excelPublicCategoryHref(slug);
  if (excelHref) return excelHref;
  return `/categoria/${slug}`;
}
