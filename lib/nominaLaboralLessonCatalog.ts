/** Slug público de la guía laboral → slug y título de la clase. */
export interface NominaLaboralLessonEntry {
  publicSlug: string;
  lessonSlug: string;
  title: string;
}

export const NOMINA_LABORAL_LESSON_CATALOG: readonly NominaLaboralLessonEntry[] = [
  { publicSlug: 'curso-nomina-y-laboral-gratis-en-video-online', lessonSlug: 'empezar', title: 'Cómo empezar nómina y laboral' },
  { publicSlug: 'obligaciones-de-los-empresarios-en-colombia', lessonSlug: 'obligaciones-del-empleador', title: 'Obligaciones del empleador' },
  { publicSlug: 'tipos-contratos-de-trabajo-y-sus-caracteristicas', lessonSlug: 'contratos-por-duracion', title: 'Contratos según su duración' },
  { publicSlug: 'causales-de-terminacion-del-contrato-laboral', lessonSlug: 'terminacion-del-contrato', title: 'Cuándo termina el contrato' },
  { publicSlug: 'suspension-del-contrato-laboral', lessonSlug: 'suspension-del-contrato', title: 'Suspensión del contrato' },
  { publicSlug: 'pagos-que-constituyen-salario-segun-la-ley', lessonSlug: 'pagos-que-son-salario', title: 'Qué pagos son salario' },
  { publicSlug: 'que-es-un-salario-integral-en-colombia-laboral', lessonSlug: 'salario-integral-laboral', title: 'Salario integral y factor prestacional' },
  { publicSlug: 'auxilio-de-trasporte-y-sus-caracteristicas', lessonSlug: 'auxilio-de-transporte', title: 'Auxilio de transporte' },
  { publicSlug: 'jornadas-de-trabajo-en-colombia', lessonSlug: 'jornada-de-trabajo', title: 'Jornada de trabajo' },
  { publicSlug: 'trabajo-extra-suplementario-y-recargo-nocturno', lessonSlug: 'horas-extra-y-recargo-nocturno', title: 'Horas extra y recargo nocturno' },
  { publicSlug: 'liquidacion-del-trabajo-en-dias-de-descanso-obligatorio', lessonSlug: 'domingos-y-festivos', title: 'Trabajo en domingo y festivo' },
  { publicSlug: 'calculo-de-la-prima-de-servicios-y-definicion', lessonSlug: 'prima-de-servicios', title: 'Prima de servicios' },
  { publicSlug: 'auxilio-de-cesantia-y-su-liquidacion', lessonSlug: 'cesantias', title: 'Cesantías' },
  { publicSlug: 'definicion-y-calculo-del-interes-de-cesantia', lessonSlug: 'intereses-de-cesantias', title: 'Intereses de cesantías' },
  { publicSlug: 'vacaciones-liquidacion-definicion-y-caracteristicas', lessonSlug: 'vacaciones', title: 'Vacaciones' },
  { publicSlug: 'manejo-de-la-licencia-de-maternidad-por-un-empleador', lessonSlug: 'licencia-de-maternidad', title: 'Licencia de maternidad y paternidad' },
  { publicSlug: 'suministro-de-dotacion-a-trabajadores-calzado-vestido', lessonSlug: 'dotacion', title: 'Dotación' },
  { publicSlug: 'seguridad-social-en-colombia-contabilizalo', lessonSlug: 'seguridad-social', title: 'Seguridad social' },
  { publicSlug: 'quienes-deben-pagar-los-aportes-parafiscales', lessonSlug: 'parafiscales', title: 'Aportes parafiscales' },
  { publicSlug: 'impuesto-cree-y-parafiscales-beneficios', lessonSlug: 'cree-y-aportes', title: 'CREE y aportes: qué quedó vigente' },
  { publicSlug: 'retencion-en-la-fuente-a-trabajadores', lessonSlug: 'retencion-a-trabajadores', title: 'Retención a trabajadores' },
  { publicSlug: 'requisitos-para-pertenecer-a-la-categoria-de-empleado', lessonSlug: 'categoria-empleado', title: 'Categoría de empleado' },
  { publicSlug: 'trabajador-por-cuenta-propia-segun-ley-tributaria', lessonSlug: 'cuenta-propia', title: 'Trabajador por cuenta propia' },
  { publicSlug: 'categoría-otros-en-rete-fuente-trabajadores', lessonSlug: 'categoria-otros', title: 'Categoría de otros' },
  { publicSlug: 'rete-fuente-a-trabajadores-procedimiento-1', lessonSlug: 'procedimiento-1', title: 'Procedimiento 1' },
  { publicSlug: 'tabla-art-383-y-su-aplicacion-practica', lessonSlug: 'tabla-articulo-383', title: 'Tabla del artículo 383' },
  { publicSlug: 'retencion-en-prima-de-servicios', lessonSlug: 'retencion-en-la-prima', title: 'Retención en la prima' },
  { publicSlug: 'aplicación-de-la-tabla-articulo-384-estatuto-tributario', lessonSlug: 'tabla-articulo-384', title: 'Tabla del artículo 384' },
  { publicSlug: 'liquidacion-nomina-excel-parte-del-trabajador-parte-1', lessonSlug: 'liquidar-nomina-trabajador', title: 'Liquidar la nómina del trabajador' },
  { publicSlug: 'nomina-empleador-parte-2', lessonSlug: 'costo-y-provisiones', title: 'Costo del empleador y provisiones' },
  { publicSlug: 'final-curso-nomina-y-laboral-contabilizalo', lessonSlug: 'cierre', title: 'Cierre de la nómina del mes' },
];

const BY_PUBLIC = new Map(NOMINA_LABORAL_LESSON_CATALOG.map((entry) => [entry.publicSlug, entry]));
const BY_LESSON = new Map(NOMINA_LABORAL_LESSON_CATALOG.map((entry) => [entry.lessonSlug, entry]));

export function nominaLaboralEntryByRouteSlug(
  routeSlug: string | undefined
): NominaLaboralLessonEntry | undefined {
  if (!routeSlug) return undefined;
  return BY_LESSON.get(routeSlug) ?? BY_PUBLIC.get(routeSlug);
}

export function nominaLaboralLessonSlugFromPublic(publicSlug: string): string {
  return BY_PUBLIC.get(publicSlug)?.lessonSlug ?? publicSlug;
}
