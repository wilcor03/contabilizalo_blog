import { COURSE_LESSON_CATALOG_AVANZADA } from '@/lib/courseLessonCatalogAvanzada';

/** Slug público de la guía → slug y título de la clase del curso. */
export interface CourseLessonCatalogEntry {
  publicSlug: string;
  lessonSlug: string;
  title: string;
  seoTitle: string;
}

const COURSE_LESSON_CATALOG_BASE: readonly CourseLessonCatalogEntry[] = [
  { publicSlug: 'curso-de-contabilidad-gratis', lessonSlug: 'empezar-el-curso', title: 'Cómo empezar el curso de contabilidad', seoTitle: 'Empezar el curso de contabilidad gratis: orden de las clases' },
  { publicSlug: 'que-es-la-contabilidad', lessonSlug: 'concepto-de-contabilidad', title: 'Qué registra la contabilidad', seoTitle: 'Qué es la contabilidad: clase del curso' },
  { publicSlug: 'que-es-la-cuenta-t', lessonSlug: 'cuenta-t', title: 'La cuenta T: debe, haber y saldo', seoTitle: 'Cuenta T: clase del curso de contabilidad' },
  { publicSlug: 'cuentas-contables-de-contabilidad', lessonSlug: 'plan-de-cuentas', title: 'Cómo se lee el plan de cuentas', seoTitle: 'Plan de cuentas: clase del curso de contabilidad' },
  { publicSlug: 'que-es-la-naturaleza-de-las-cuentas', lessonSlug: 'naturaleza-de-las-cuentas', title: 'Naturaleza de las cuentas: cuándo debitar y acreditar', seoTitle: 'Naturaleza de las cuentas: clase del curso' },
  { publicSlug: 'que-es-la-partida-doble', lessonSlug: 'partida-doble', title: 'Partida doble: cada hecho mueve al menos dos cuentas', seoTitle: 'Partida doble: clase del curso de contabilidad' },
  { publicSlug: 'clasificacion-de-las-cuentas-contables', lessonSlug: 'clasificacion-de-cuentas', title: 'Cuentas de balance y cuentas de resultado', seoTitle: 'Clasificación de cuentas: clase del curso' },
  { publicSlug: 'que-son-asientos-contables', lessonSlug: 'asientos-contables', title: 'Cómo se arma un asiento contable', seoTitle: 'Asientos contables: clase del curso' },
  { publicSlug: 'definicion-de-hechos-economicos', lessonSlug: 'hechos-economicos', title: 'Qué es un hecho económico', seoTitle: 'Hechos económicos: clase del curso de contabilidad' },
  { publicSlug: 'ejercicios-de-contabilidad-gratis', lessonSlug: 'ejercicios-de-registro', title: 'Ejercicios para practicar el registro', seoTitle: 'Ejercicios de contabilidad: clase del curso' },
  { publicSlug: 'clasificacion-de-las-empresas', lessonSlug: 'clasificacion-de-empresas', title: 'Cómo se clasifican las empresas', seoTitle: 'Clasificación de las empresas: clase del curso' },
  { publicSlug: 'que-son-las-sociedades-comerciales', lessonSlug: 'sociedades-comerciales', title: 'Sociedades de personas y sociedades de capital', seoTitle: 'Sociedades comerciales: clase del curso' },
  { publicSlug: 'aportes-en-sociedades-de-personas', lessonSlug: 'aportes-sociedad-de-personas', title: 'Aportes de socios en una sociedad de personas', seoTitle: 'Aportes en sociedad de personas: clase del curso' },
  { publicSlug: 'aportes-en-sociedades-de-capital', lessonSlug: 'aportes-sociedad-de-capital', title: 'Aportes de accionistas en una sociedad de capital', seoTitle: 'Aportes en sociedad de capital: clase del curso' },
  { publicSlug: 'capital-suscrito-pagado-y-autorizado-sas', lessonSlug: 'capital-autorizado-suscrito-pagado', title: 'Capital autorizado, suscrito y pagado en la SAS', seoTitle: 'Capital de una SAS: clase del curso' },
  { publicSlug: 'consignacion-de-aportes-sociales', lessonSlug: 'consignar-aportes-sociales', title: 'Consignar el aporte: de caja a bancos', seoTitle: 'Consignación de aportes: clase del curso' },
  { publicSlug: 'contabilizacion-del-capital-inicial-de-una-sas', lessonSlug: 'capital-inicial-sas', title: 'Registrar el capital inicial de una SAS', seoTitle: 'Capital inicial de una SAS: clase del curso' },
  { publicSlug: '03-contabilizacion-de-aportes-iniciales-en-la-empresa', lessonSlug: 'aportes-iniciales', title: 'Aportes iniciales: efectivo, bienes y cuentas', seoTitle: 'Aportes iniciales: clase del curso de contabilidad' },
  { publicSlug: 'documentos-contables-y-no-contables', lessonSlug: 'documentos-contables', title: 'Documentos que soportan la contabilidad', seoTitle: 'Documentos contables: clase del curso' },
  { publicSlug: 'requisitos-de-la-factura-de-venta', lessonSlug: 'requisitos-factura-venta', title: 'Qué debe tener la factura de venta', seoTitle: 'Requisitos de la factura: clase del curso' },
  { publicSlug: 'formato-recibo-de-caja-menor', lessonSlug: 'recibo-de-caja-menor', title: 'Recibo de caja menor: cuándo se usa', seoTitle: 'Recibo de caja menor: clase del curso' },
  { publicSlug: 'comprobante-de-ingreso', lessonSlug: 'recibo-de-caja', title: 'Comprobante de ingreso o recibo de caja', seoTitle: 'Comprobante de ingreso: clase del curso' },
  { publicSlug: 'el-comprobante-de-egreso', lessonSlug: 'comprobante-de-egreso', title: 'Comprobante de egreso: soportar el pago', seoTitle: 'Comprobante de egreso: clase del curso' },
  { publicSlug: 'que-es-nota-credito-y-debito', lessonSlug: 'notas-credito-y-debito', title: 'Notas crédito y débito: corregir una factura', seoTitle: 'Notas crédito y débito: clase del curso' },
  { publicSlug: 'tipos-de-cheques', lessonSlug: 'tipos-de-cheque', title: 'Tipos de cheque y cuándo se registran', seoTitle: 'Tipos de cheques: clase del curso' },
  { publicSlug: 'tarjeta-de-kardex', lessonSlug: 'tarjeta-kardex', title: 'Tarjeta de kardex: entradas, salidas y saldo', seoTitle: 'Kardex: clase del curso de contabilidad' },
  { publicSlug: 'formato-de-cotizacion', lessonSlug: 'cotizacion', title: 'La cotización no es una factura', seoTitle: 'Cotización: clase del curso de contabilidad' },
  { publicSlug: 'que-es-causacion-en-contabilidad', lessonSlug: 'causacion', title: 'Causación: registrar cuando ocurre el hecho', seoTitle: 'Causación contable: clase del curso' },
  { publicSlug: 'actividades-mercantiles-y-no-mercantiles', lessonSlug: 'actividades-mercantiles', title: 'Actividades mercantiles y no mercantiles', seoTitle: 'Actividades mercantiles: clase del curso' },
  { publicSlug: 'que-es-iva', lessonSlug: 'iva-gravado-exento-excluido', title: 'IVA: gravado, exento y excluido', seoTitle: 'Qué es el IVA: clase del curso de contabilidad' },
  { publicSlug: 'que-es-regimen-simplificado', lessonSlug: 'no-responsable-de-iva', title: 'Del régimen simplificado al no responsable de IVA', seoTitle: 'No responsable de IVA: clase del curso' },
  { publicSlug: 'que-es-regimen-comun', lessonSlug: 'responsable-de-iva', title: 'Del régimen común al responsable de IVA', seoTitle: 'Responsable de IVA: clase del curso' },
  { publicSlug: 'que-es-el-rut', lessonSlug: 'rut', title: 'El RUT: identificar al contribuyente', seoTitle: 'Qué es el RUT: clase del curso' },
  { publicSlug: 'que-es-el-ica', lessonSlug: 'impuesto-ica', title: 'ICA: impuesto municipal de industria y comercio', seoTitle: 'Qué es el ICA: clase del curso' },
  { publicSlug: 'que-es-retencion-en-la-fuente', lessonSlug: 'retencion-en-la-fuente', title: 'Retención en la fuente: anticipo del impuesto', seoTitle: 'Retención en la fuente: clase del curso' },
  { publicSlug: 'que-es-rete-iva-que-es-iva-teorico', lessonSlug: 'reteiva-e-iva-teorico', title: 'ReteIVA e IVA teórico', seoTitle: 'ReteIVA e IVA teórico: clase del curso' },
  { publicSlug: 'que-es-rete-ica-retencion-de-industria-y-comercio', lessonSlug: 'reteica', title: 'ReteICA y la actividad del municipio', seoTitle: 'ReteICA: clase del curso de contabilidad' },
  { publicSlug: 'que-es-el-cree-impuesto-para-la-equidad', lessonSlug: 'cree-historico', title: 'El CREE: qué fue y por qué ya no se liquida', seoTitle: 'CREE histórico: clase del curso' },
  { publicSlug: 'que-es-el-rete-cree', lessonSlug: 'retecree-historico', title: 'ReteCREE: retención que ya no se practica', seoTitle: 'ReteCREE histórico: clase del curso' },
  { publicSlug: 'autoretencion-por-cree-y-su-contabilizacion', lessonSlug: 'autoretencion-cree-historica', title: 'Autorretención de CREE y la autorretención de hoy', seoTitle: 'Autorretención de CREE: clase del curso' },
  { publicSlug: 'cree-en-ingresos-no-operacionales', lessonSlug: 'cree-ingresos-no-operacionales', title: 'CREE en ingresos no operacionales', seoTitle: 'CREE en otros ingresos: clase del curso' },
  { publicSlug: 'regimen-comun-compra-a-regimen-simplificado', lessonSlug: 'compra-responsable-a-no-responsable', title: 'Compra de un responsable a un no responsable', seoTitle: 'Compra a no responsable de IVA: clase del curso' },
  { publicSlug: 'regimen-simplificado-compra-a-regimen-comun', lessonSlug: 'compra-no-responsable-a-responsable', title: 'Compra de un no responsable a un responsable', seoTitle: 'No responsable compra a responsable: clase del curso' },
  { publicSlug: 'regimen-comun-compra-a-regimen-comun', lessonSlug: 'compra-entre-responsables', title: 'Compra entre responsables de IVA', seoTitle: 'Compra entre responsables de IVA: clase del curso' },
  { publicSlug: 'gran-contribuyente-compra-a-regimen-comun', lessonSlug: 'gran-contribuyente-compra', title: 'Cuando compra un gran contribuyente', seoTitle: 'Gran contribuyente compra: clase del curso' },
  { publicSlug: 'regimen-comun-compra-a-gran-contribuyente-no-auto-retenedor', lessonSlug: 'compra-a-gran-contribuyente', title: 'Compra a un gran contribuyente', seoTitle: 'Compra a gran contribuyente: clase del curso' },
  { publicSlug: 'contabilizacion-de-autoretenciones', lessonSlug: 'autoretenciones', title: 'Cómo se registra una autorretención', seoTitle: 'Autorretenciones: clase del curso de contabilidad' },
  { publicSlug: 'operaciones-entre-regimenes', lessonSlug: 'operaciones-entre-responsables', title: 'Operaciones según quién compra y quién vende', seoTitle: 'Operaciones de IVA: clase del curso' },
  { publicSlug: 'contabilizacion-de-compra-de-inventario', lessonSlug: 'compra-de-inventario', title: 'Registrar la compra de mercancía', seoTitle: 'Compra de inventario: clase del curso' },
  { publicSlug: 'contabilizacion-de-una-venta-de-mercancias', lessonSlug: 'venta-de-inventario', title: 'Registrar la venta y el costo', seoTitle: 'Venta de mercancías: clase del curso' },
  { publicSlug: 'documento-equivalente-a-factura', lessonSlug: 'documento-equivalente-y-soporte', title: 'Documento equivalente y documento soporte', seoTitle: 'Documento equivalente: clase del curso' },
  { publicSlug: 'comprando-al-regimen-simplificado', lessonSlug: 'compra-a-no-obligado', title: 'Comprar a quien no está obligado a facturar', seoTitle: 'Compra a no obligado a facturar: clase del curso' },
  { publicSlug: 'contabilizacion-servicios-publicos', lessonSlug: 'servicios-publicos', title: 'Contabilizar agua, luz y teléfono', seoTitle: 'Servicios públicos: clase del curso de contabilidad' },
  { publicSlug: 'que-son-diferidos-que-son-amortizaciones', lessonSlug: 'diferidos-y-amortizaciones', title: 'Pagos anticipados y amortización', seoTitle: 'Diferidos y amortizaciones: clase del curso' },
  { publicSlug: 'contabilizacion-de-arrendamiento', lessonSlug: 'arrendamiento', title: 'Arrendamiento pagado por anticipado', seoTitle: 'Arrendamiento: clase del curso de contabilidad' },
  { publicSlug: 'que-son-activos-fijos-y-su-contabilizacion', lessonSlug: 'activos-fijos', title: 'Activos fijos y depreciación', seoTitle: 'Activos fijos: clase del curso de contabilidad' },
  { publicSlug: 'tipos-de-inventario-en-contabilidad', lessonSlug: 'tipos-de-inventario', title: 'Tipos de inventario', seoTitle: 'Tipos de inventario: clase del curso' },
  { publicSlug: 'metodo-de-inventario-peps', lessonSlug: 'metodo-peps', title: 'Método PEPS en el kardex', seoTitle: 'Método PEPS: clase del curso de contabilidad' },
  { publicSlug: 'ultimas-en-entrar-primeras-en-salir-ueps', lessonSlug: 'metodo-ueps', title: 'Método UEPS y lo que permite la norma', seoTitle: 'Método UEPS: clase del curso de contabilidad' },
  { publicSlug: 'metodo-promedio-ponderado-inventarios', lessonSlug: 'promedio-ponderado', title: 'Promedio ponderado en el inventario', seoTitle: 'Promedio ponderado: clase del curso' },
  { publicSlug: 'que-es-inventario-periodico', lessonSlug: 'inventario-periodico', title: 'Inventario periódico: el conteo al cierre', seoTitle: 'Inventario periódico: clase del curso' },
  { publicSlug: 'conciliacion-bancaria', lessonSlug: 'conciliacion-bancaria', title: 'Para qué sirve la conciliación bancaria', seoTitle: 'Conciliación bancaria: clase del curso' },
  { publicSlug: 'conciliacion-bancaria-parte-2-extracto-y-auxiliar', lessonSlug: 'extracto-y-libro-de-bancos', title: 'Comparar el extracto con el libro de bancos', seoTitle: 'Extracto y libro de bancos: clase del curso' },
  { publicSlug: 'formato-de-conciliacion-bancaria', lessonSlug: 'armar-conciliacion-bancaria', title: 'Armar la conciliación bancaria', seoTitle: 'Formato de conciliación: clase del curso' },
  { publicSlug: 'contabilizacion-conciliacion-bancaria', lessonSlug: 'asientos-de-conciliacion', title: 'Asientos después de conciliar', seoTitle: 'Contabilizar la conciliación: clase del curso' },
  { publicSlug: 'dinero-en-efectivo-se-consigna-en-el-banco', lessonSlug: 'consignar-efectivo', title: 'Consignar el efectivo en el banco', seoTitle: 'Consignación de efectivo: clase del curso' },
  { publicSlug: 'tipos-de-contrato-de-trabajo', lessonSlug: 'contratos-de-trabajo', title: 'Tipos de contrato de trabajo', seoTitle: 'Contratos de trabajo: clase del curso' },
  { publicSlug: 'salario-integral-y-factor-prestacional-en-colombia', lessonSlug: 'salario-integral', title: 'Salario integral y factor prestacional', seoTitle: 'Salario integral: clase del curso' },
  { publicSlug: 'planteamiento-inicial-de-una-nomina', lessonSlug: 'primera-nomina', title: 'Primer planteamiento de una nómina', seoTitle: 'Nómina inicial: clase del curso de contabilidad' },
];

export const COURSE_LESSON_CATALOG: readonly CourseLessonCatalogEntry[] = [
  ...COURSE_LESSON_CATALOG_BASE,
  ...COURSE_LESSON_CATALOG_AVANZADA,
];

const BY_PUBLIC = new Map(COURSE_LESSON_CATALOG.map((entry) => [entry.publicSlug, entry]));
const BY_LESSON = new Map(COURSE_LESSON_CATALOG.map((entry) => [entry.lessonSlug, entry]));

export function courseLessonEntryByPublicSlug(
  publicSlug: string | undefined
): CourseLessonCatalogEntry | undefined {
  if (!publicSlug) return undefined;
  return BY_PUBLIC.get(publicSlug);
}

export function courseLessonEntryByRouteSlug(
  routeSlug: string | undefined
): CourseLessonCatalogEntry | undefined {
  if (!routeSlug) return undefined;
  return BY_LESSON.get(routeSlug) ?? BY_PUBLIC.get(routeSlug);
}

export function lessonSlugFromPublic(publicSlug: string): string {
  return BY_PUBLIC.get(publicSlug)?.lessonSlug ?? publicSlug;
}

export function publicSlugFromLessonRoute(routeSlug: string): string | undefined {
  return courseLessonEntryByRouteSlug(routeSlug)?.publicSlug;
}
