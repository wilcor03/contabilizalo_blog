import { HERRAMIENTAS_CATALOG, type HerramientaItem } from '@/lib/herramientas/catalog';

export interface CompanionArticle {
  href: string;
  title: string;
}

interface CompanionSet {
  articles: CompanionArticle[];
  tools: string[];
}

const MAX_ARTICLES = 4;
const MAX_TOOLS = 2;

const A = {
  arriendo: {
    href: '/contabilizacion-de-arrendamiento',
    title: 'Contabilización de un arrendamiento pagado',
  },
  arriendoAjuste: {
    href: '/34-ajuste-de-diferidos-gastos-pagados-por-anticipado-por-arrendamiento',
    title: 'Ajuste del arriendo pagado por anticipado',
  },
  anticipados: {
    href: '/9-contabilizacion-de-gastos-pagados-por-anticipado',
    title: 'Gastos pagados por anticipado: asiento y amortización',
  },
  diferidos: {
    href: '/que-son-diferidos-que-son-amortizaciones',
    title: 'Qué son los diferidos y las amortizaciones',
  },
  egreso: {
    href: '/el-comprobante-de-egreso',
    title: 'Comprobante de egreso o comprobante de pago',
  },
  seccion20: {
    href: '/arrendamientos-seccion-20',
    title: 'Arrendamientos, Sección 20',
  },
  retencion: {
    href: '/retencion-en-la-fuente',
    title: 'Retención en la fuente: quién retiene, tarifas y asientos',
  },
  queEsRetencion: {
    href: '/que-es-retencion-en-la-fuente',
    title: 'Qué es la retención en la fuente',
  },
  tablaRetencion: {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en la fuente 2026 en Excel',
  },
  autorretencion: {
    href: '/contabilizacion-de-autoretenciones',
    title: 'Contabilización de autorretenciones de renta',
  },
  quienAutorretiene: {
    href: '/quien-practica-las-autorretenciones-de-un-impuesto-en-una-operacion',
    title: 'Quién practica la autorretención en una operación',
  },
  pagoRetencion: {
    href: '/como-se-contabiliza-el-pago-de-retención-en-la-fuente',
    title: 'Cómo se contabiliza el pago de la retención',
  },
  certificado: {
    href: '/que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato',
    title: 'Certificado de retención en la fuente',
  },
  reteIva: {
    href: '/que-es-rete-iva-que-es-iva-teorico',
    title: 'Qué es reteIVA y qué es el IVA teórico',
  },
  reteIca: {
    href: '/que-es-rete-ica-retencion-de-industria-y-comercio',
    title: 'Qué es reteICA',
  },
  pagoReteIca: {
    href: '/como-se-contabiliza-el-pago-de-las-retenciones-por-ica',
    title: 'Pago de las retenciones de ICA',
  },
  form350: {
    href: '/como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian',
    title: 'Formulario 350: cómo declarar la retención',
  },
  compra: {
    href: '/contabilizacion-de-compra-de-inventario',
    title: 'Contabilización de compra de mercancías',
  },
  venta: {
    href: '/contabilizacion-de-una-venta-de-mercancias',
    title: 'Contabilización de una venta de mercancías',
  },
  peps: {
    href: '/metodo-de-inventario-peps',
    title: 'Método PEPS de inventarios',
  },
  promedio: {
    href: '/metodo-promedio-ponderado-inventarios',
    title: 'Método promedio ponderado de inventarios',
  },
  ueps: {
    href: '/ultimas-en-entrar-primeras-en-salir-ueps',
    title: 'Método UEPS',
  },
  kardex: {
    href: '/tarjeta-de-kardex',
    title: 'Tarjeta de kardex',
  },
  periodico: {
    href: '/que-es-inventario-periodico',
    title: 'Sistema de inventario periódico',
  },
  tiposInventario: {
    href: '/tipos-de-inventario-en-contabilidad',
    title: 'Tipos de inventario en contabilidad',
  },
  sistemas: {
    href: '/sistema-de-inventarios-y-metodos-aceptados-por-la-niif',
    title: 'Inventario periódico, permanente, PEPS y promedio',
  },
  pucExcel: {
    href: '/plan-unico-de-cuentas-puc-excel-gratis',
    title: 'Plan único de cuentas en Excel',
  },
  cuentas: {
    href: '/cuentas-contables-de-contabilidad',
    title: 'Cuentas contables y PUC',
  },
  libroDiario: {
    href: '/formato-libro-diario-excel-gratis',
    title: 'Formato libro diario en Excel',
  },
  libroMayor: {
    href: '/formato-libro-mayor-excel-gratis',
    title: 'Formato libro mayor en Excel',
  },
  nominaExcel: {
    href: '/formato-nomina-excel-gratis-colombia',
    title: 'Formato de nómina en Excel',
  },
  colillaPago: {
    href: '/formato-colilla-de-pago-nomina-excel',
    title: 'Formato colilla de pago de nómina en Excel',
  },
  netoMinimo: {
    href: '/salario-minimo-2027-neto',
    title: 'Salario mínimo 2027: bruto y neto',
  },
  balancePrueba: {
    href: '/que-es-y-cómo-elaborar-un-balance-de-prueba-o-comprobacion',
    title: 'Balance de prueba',
  },
  uvt: {
    href: '/que-es-la-uvt-unidad-de-valor-tributario',
    title: 'Qué es la UVT',
  },
  valorUvt: {
    href: '/valor-uvt-colombia',
    title: 'Valor UVT 2026 Colombia',
  },
  calendario: {
    href: '/que-es-el-calendario-tributario-y-como-entenderlo',
    title: 'Qué es el calendario tributario',
  },
  prima: {
    href: '/cuando-y-como-se-paga-la-prima-de-servicios-plazos',
    title: 'Cuándo se paga la prima de servicios',
  },
  primaConsulta: {
    href: '/prima-servicios-diciembre-2026',
    title: 'Prima de servicios diciembre 2026',
  },
  provisionesNomina: {
    href: '/40-4-como-se-calculan-las-provisiones-de-nomina-prestaciones-sociales',
    title: 'Provisiones de nómina y prestaciones sociales',
  },
  rut: {
    href: '/que-es-el-rut',
    title: 'Qué es el RUT',
  },
  nitExcel: {
    href: '/plantilla-digito-verificacion-nit-excel',
    title: 'Dígito de verificación del NIT en Excel',
  },
  sancion: {
    href: '/sancion-por-extemporaneidad-en-las-declaraciones-tributarias',
    title: 'Sanción por extemporaneidad',
  },
  iva: {
    href: '/que-es-iva',
    title: 'Qué es el IVA',
  },
  servicios: {
    href: '/contabilizacion-servicios-publicos',
    title: 'Contabilización de servicios públicos',
  },
  causacion: {
    href: '/que-es-causacion-en-contabilidad',
    title: 'Qué es la causación en contabilidad',
  },
  regimenComun: {
    href: '/que-es-regimen-comun',
    title: 'Régimen común: qué era y qué es hoy',
  },
  regimenSimplificado: {
    href: '/que-es-regimen-simplificado',
    title: 'Régimen simplificado: qué era y qué es hoy',
  },
  ica: {
    href: '/que-es-el-ica',
    title: 'Qué es el ICA',
  },
} as const;

const COMPANIONS: Record<string, CompanionSet> = {
  'contabilizacion-de-arrendamiento': {
    articles: [A.arriendoAjuste, A.diferidos, A.egreso, A.tablaRetencion],
    tools: ['retencion-asientos', 'uvt-convertidor'],
  },
  '34-ajuste-de-diferidos-gastos-pagados-por-anticipado-por-arrendamiento': {
    articles: [A.arriendo, A.anticipados, A.diferidos],
    tools: ['retencion-asientos', 'uvt-convertidor'],
  },
  '9-contabilizacion-de-gastos-pagados-por-anticipado': {
    articles: [A.diferidos, A.arriendo, A.arriendoAjuste],
    tools: ['puc-online'],
  },
  'que-son-diferidos-que-son-amortizaciones': {
    articles: [A.anticipados, A.arriendo, A.arriendoAjuste],
    tools: ['puc-online'],
  },
  'el-comprobante-de-egreso': {
    articles: [A.arriendo, A.compra, A.servicios],
    tools: ['retencion-asientos'],
  },
  'arrendamientos-seccion-20': {
    articles: [A.arriendo, A.arriendoAjuste, A.diferidos],
    tools: ['puc-online'],
  },
  'retencion-en-la-fuente': {
    articles: [A.queEsRetencion, A.tablaRetencion, A.form350, A.autorretencion],
    tools: ['retencion-asientos', 'uvt-convertidor'],
  },
  'que-es-retencion-en-la-fuente': {
    articles: [A.retencion, A.tablaRetencion, A.reteIva, A.reteIca],
    tools: ['retencion-asientos', 'uvt-convertidor'],
  },
  'tabla-retencion-en-la-fuente-excel': {
    articles: [A.retencion, A.form350, A.valorUvt, A.arriendo],
    tools: ['uvt-convertidor', 'retencion-asientos'],
  },
  'contabilizacion-de-autoretenciones': {
    articles: [A.quienAutorretiene, A.retencion, A.compra, A.venta],
    tools: ['retencion-asientos', 'uvt-convertidor'],
  },
  'quien-practica-las-autorretenciones-de-un-impuesto-en-una-operacion': {
    articles: [A.autorretencion, A.retencion, A.rut],
    tools: ['retencion-asientos'],
  },
  '20-gran-contribuyente-autorretenedor-vende-a-regimen-comun': {
    articles: [A.autorretencion, A.quienAutorretiene, A.retencion],
    tools: ['retencion-asientos'],
  },
  'como-se-contabiliza-el-pago-de-retención-en-la-fuente': {
    articles: [A.retencion, A.form350, A.certificado],
    tools: ['retencion-asientos'],
  },
  'que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato': {
    articles: [A.retencion, A.form350, A.tablaRetencion],
    tools: ['retencion-asientos'],
  },
  'que-es-rete-iva-que-es-iva-teorico': {
    articles: [A.iva, A.retencion, A.compra, A.pagoRetencion],
    tools: ['retencion-asientos'],
  },
  'que-es-rete-ica-retencion-de-industria-y-comercio': {
    articles: [A.retencion, A.reteIva, A.pagoReteIca, A.rut],
    tools: ['retencion-asientos'],
  },
  'como-se-contabiliza-el-pago-de-las-retenciones-por-ica': {
    articles: [A.reteIca, A.retencion, A.form350],
    tools: ['retencion-asientos'],
  },
  'como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian': {
    articles: [A.retencion, A.tablaRetencion, A.calendario, A.pagoRetencion],
    tools: ['calendario-tributario', 'retencion-asientos'],
  },
  'contabilizacion-de-compra-de-inventario': {
    articles: [A.venta, A.kardex, A.retencion, A.peps],
    tools: ['retencion-asientos', 'puc-online'],
  },
  'contabilizacion-de-una-venta-de-mercancias': {
    articles: [A.compra, A.kardex, A.peps, A.retencion],
    tools: ['retencion-asientos', 'puc-online'],
  },
  'tipos-de-inventario-en-contabilidad': {
    articles: [A.kardex, A.peps, A.periodico, A.compra],
    tools: ['puc-online'],
  },
  'metodo-de-inventario-peps': {
    articles: [A.promedio, A.kardex, A.periodico, A.venta],
    tools: ['puc-online'],
  },
  'metodo-promedio-ponderado-inventarios': {
    articles: [A.peps, A.kardex, A.ueps, A.venta],
    tools: ['puc-online'],
  },
  'ultimas-en-entrar-primeras-en-salir-ueps': {
    articles: [A.peps, A.promedio, A.kardex],
    tools: ['puc-online'],
  },
  'tarjeta-de-kardex': {
    articles: [A.peps, A.promedio, A.compra, A.venta],
    tools: ['puc-online'],
  },
  'que-es-inventario-periodico': {
    articles: [A.kardex, A.sistemas, A.compra, A.tiposInventario],
    tools: ['puc-online'],
  },
  'sistema-de-inventarios-y-metodos-aceptados-por-la-niif': {
    articles: [A.peps, A.promedio, A.periodico, A.kardex],
    tools: ['puc-online'],
  },
  'cuentas-contables-de-contabilidad': {
    articles: [A.pucExcel, A.libroDiario, A.libroMayor],
    tools: ['puc-online'],
  },
  'plan-unico-de-cuentas-puc-excel-gratis': {
    articles: [A.cuentas, A.libroDiario, A.libroMayor],
    tools: ['puc-online'],
  },
  'formato-libro-diario-excel-gratis': {
    articles: [A.libroMayor, A.pucExcel, A.balancePrueba],
    tools: ['puc-online'],
  },
  'formato-libro-mayor-excel-gratis': {
    articles: [A.libroDiario, A.balancePrueba, A.pucExcel],
    tools: ['puc-online'],
  },
  'formato-contrato-laboral-word': {
    articles: [
      { href: '/tipos-de-contrato-de-trabajo', title: 'Tipos de contrato de trabajo' },
      A.nominaExcel,
      A.colillaPago,
      { href: '/plantilla-liquidacion-contrato-trabajo-excel', title: 'Liquidación de contrato de trabajo' },
    ],
    tools: ['calculadora-prima-servicios'],
  },
  'formato-contrato-trabajador-independiente-word': {
    articles: [
      { href: '/formato-contrato-laboral-word', title: 'Formato de contrato laboral en Word' },
      {
        href: '/formato-certificacion-laboral-independiente-excel',
        title: 'Certificación de independiente',
      },
      { href: '/formato-documento-soporte-dian-excel', title: 'Documento soporte DIAN' },
      { href: '/que-es-retencion-en-la-fuente', title: 'Qué es la retención en la fuente' },
    ],
    tools: [],
  },
  'formato-colilla-de-pago-nomina-excel': {
    articles: [A.nominaExcel, A.netoMinimo, A.provisionesNomina],
    tools: ['calculadora-prima-servicios'],
  },
  'formato-nomina-excel-gratis-colombia': {
    articles: [A.colillaPago, A.provisionesNomina, A.netoMinimo],
    tools: ['calculadora-prima-servicios'],
  },
  'que-es-la-uvt-unidad-de-valor-tributario': {
    articles: [A.valorUvt, A.tablaRetencion, A.sancion],
    tools: ['uvt-convertidor', 'calculadora-4x1000'],
  },
  'que-es-el-calendario-tributario-y-como-entenderlo': {
    articles: [A.form350, A.tablaRetencion, A.rut],
    tools: ['calendario-tributario', 'digito-verificacion-nit'],
  },
  'calculo-de-la-prima-de-servicios-y-definicion': {
    articles: [A.prima, A.primaConsulta],
    tools: ['calculadora-prima-servicios'],
  },
  'cuando-y-como-se-paga-la-prima-de-servicios-plazos': {
    articles: [A.primaConsulta, A.provisionesNomina],
    tools: ['calculadora-prima-servicios'],
  },
  'que-es-el-rut': {
    articles: [A.nitExcel, A.calendario, A.retencion],
    tools: ['digito-verificacion-nit', 'retencion-asientos'],
  },
  'que-es-causacion-en-contabilidad': {
    articles: [A.iva, A.queEsRetencion, A.compra],
    tools: ['retencion-asientos'],
  },
  'actividades-mercantiles-y-no-mercantiles': {
    articles: [A.rut, A.iva, A.regimenComun],
    tools: ['retencion-asientos'],
  },
  'que-es-regimen-simplificado': {
    articles: [A.regimenComun, A.rut, A.iva],
    tools: ['retencion-asientos'],
  },
  'que-es-regimen-comun': {
    articles: [A.regimenSimplificado, A.rut, A.iva],
    tools: ['retencion-asientos'],
  },
  'que-es-el-ica': {
    articles: [A.reteIca, A.rut, A.queEsRetencion],
    tools: ['retencion-asientos'],
  },
  'que-es-el-cree-impuesto-para-la-equidad': {
    articles: [A.queEsRetencion, A.iva, A.rut],
    tools: ['retencion-asientos'],
  },
  'que-es-el-rete-cree': {
    articles: [A.queEsRetencion, A.reteIva, A.rut],
    tools: ['retencion-asientos'],
  },
  'autoretencion-por-cree-y-su-contabilizacion': {
    articles: [A.autorretencion, A.queEsRetencion, A.rut],
    tools: ['retencion-asientos'],
  },
  'cree-en-ingresos-no-operacionales': {
    articles: [A.queEsRetencion, A.iva, A.rut],
    tools: ['retencion-asientos'],
  },
  'plantilla-digito-verificacion-nit-excel': {
    articles: [A.rut, A.calendario],
    tools: ['digito-verificacion-nit'],
  },
  'sancion-por-extemporaneidad-en-las-declaraciones-tributarias': {
    articles: [A.valorUvt, A.calendario, A.form350],
    tools: ['sancion-minima-uvt', 'uvt-convertidor'],
  },
  'que-es-iva': {
    articles: [A.reteIva, A.compra, A.venta, A.servicios],
    tools: ['retencion-asientos'],
  },
  'impuesto-a-las-ventas-iva': {
    articles: [A.iva, A.reteIva, A.compra],
    tools: ['retencion-asientos'],
  },
  'contabilizacion-servicios-publicos': {
    articles: [A.egreso, A.iva, A.compra],
    tools: ['retencion-asientos', 'puc-online'],
  },
};

export function companionsForSlug(slug: string): {
  articles: CompanionArticle[];
  tools: HerramientaItem[];
} {
  const set = COMPANIONS[slug];
  if (!set) return { articles: [], tools: [] };
  const tools = set.tools
    .map((id) => HERRAMIENTAS_CATALOG.find((item) => item.id === id))
    .filter((item): item is HerramientaItem => Boolean(item && item.ready !== false))
    .slice(0, MAX_TOOLS);
  return { articles: set.articles.slice(0, MAX_ARTICLES), tools };
}

export const COMPANION_ARTICLE_LIMIT = MAX_ARTICLES;
