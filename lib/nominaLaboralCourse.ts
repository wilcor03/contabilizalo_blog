import {
  nominaLaboralEntryByRouteSlug,
  nominaLaboralLessonSlugFromPublic,
} from '@/lib/nominaLaboralLessonCatalog';
import type { CourseModule, LessonStatus } from '@/lib/contabilidadBasicaCourse';
import { lessonStatusLabel } from '@/lib/contabilidadBasicaCourse';

export { lessonStatusLabel };
export type { LessonStatus };

/** Categoría pública del mapa laboral. El slug se conserva. */
export const NOMINA_LABORAL_SLUG = 'curso-nomina-y-laboral-gratis-en-video-online';
export const NOMINA_LABORAL_COURSE_PATH = '/curso-gratis/nomina-y-laboral';
export const NOMINA_LABORAL_MAP_PATH = `/categoria/${NOMINA_LABORAL_SLUG}`;
export const NOMINA_LABORAL_LANDING_SLUG = 'curso-nomina-y-laboral-gratis-en-video-online';
export const NOMINA_LABORAL_PROGRESS_KEY = 'contabilizalo-curso-nomina-laboral';
export const NOMINA_LABORAL_HUB_LABEL = 'Laboral';

export const NOMINA_LABORAL_MODULES: readonly CourseModule[] = [
  {
    id: 'entrada',
    title: 'Para empezar',
    slugs: ['curso-nomina-y-laboral-gratis-en-video-online'],
  },
  {
    id: 'contrato',
    title: 'Contrato y empleador',
    slugs: [
      'obligaciones-de-los-empresarios-en-colombia',
      'tipos-contratos-de-trabajo-y-sus-caracteristicas',
      'causales-de-terminacion-del-contrato-laboral',
      'suspension-del-contrato-laboral',
    ],
  },
  {
    id: 'salario',
    title: 'Salario y auxilio',
    slugs: [
      'pagos-que-constituyen-salario-segun-la-ley',
      'que-es-un-salario-integral-en-colombia-laboral',
      'auxilio-de-trasporte-y-sus-caracteristicas',
    ],
  },
  {
    id: 'jornada',
    title: 'Jornada y recargos',
    slugs: [
      'jornadas-de-trabajo-en-colombia',
      'trabajo-extra-suplementario-y-recargo-nocturno',
      'liquidacion-del-trabajo-en-dias-de-descanso-obligatorio',
    ],
  },
  {
    id: 'prestaciones',
    title: 'Prestaciones y descansos',
    slugs: [
      'calculo-de-la-prima-de-servicios-y-definicion',
      'auxilio-de-cesantia-y-su-liquidacion',
      'definicion-y-calculo-del-interes-de-cesantia',
      'vacaciones-liquidacion-definicion-y-caracteristicas',
      'manejo-de-la-licencia-de-maternidad-por-un-empleador',
      'suministro-de-dotacion-a-trabajadores-calzado-vestido',
    ],
  },
  {
    id: 'seguridad',
    title: 'Seguridad social y aportes',
    slugs: [
      'seguridad-social-en-colombia-contabilizalo',
      'quienes-deben-pagar-los-aportes-parafiscales',
      'impuesto-cree-y-parafiscales-beneficios',
    ],
  },
  {
    id: 'retencion',
    title: 'Retención a trabajadores',
    slugs: [
      'retencion-en-la-fuente-a-trabajadores',
      'requisitos-para-pertenecer-a-la-categoria-de-empleado',
      'trabajador-por-cuenta-propia-segun-ley-tributaria',
      'categoría-otros-en-rete-fuente-trabajadores',
      'rete-fuente-a-trabajadores-procedimiento-1',
      'tabla-art-383-y-su-aplicacion-practica',
      'retencion-en-prima-de-servicios',
      'aplicación-de-la-tabla-articulo-384-estatuto-tributario',
    ],
  },
  {
    id: 'nomina',
    title: 'Liquidar la nómina',
    slugs: [
      'liquidacion-nomina-excel-parte-del-trabajador-parte-1',
      'nomina-empleador-parte-2',
    ],
  },
  {
    id: 'cierre',
    title: 'Cierre',
    slugs: ['final-curso-nomina-y-laboral-contabilizalo'],
  },
];

const HISTORICO = new Set([
  'impuesto-cree-y-parafiscales-beneficios',
  'aplicación-de-la-tabla-articulo-384-estatuto-tributario',
]);

const CAMBIO = new Set([
  'obligaciones-de-los-empresarios-en-colombia',
  'tipos-contratos-de-trabajo-y-sus-caracteristicas',
  'causales-de-terminacion-del-contrato-laboral',
  'pagos-que-constituyen-salario-segun-la-ley',
  'que-es-un-salario-integral-en-colombia-laboral',
  'auxilio-de-trasporte-y-sus-caracteristicas',
  'jornadas-de-trabajo-en-colombia',
  'trabajo-extra-suplementario-y-recargo-nocturno',
  'liquidacion-del-trabajo-en-dias-de-descanso-obligatorio',
  'calculo-de-la-prima-de-servicios-y-definicion',
  'auxilio-de-cesantia-y-su-liquidacion',
  'definicion-y-calculo-del-interes-de-cesantia',
  'vacaciones-liquidacion-definicion-y-caracteristicas',
  'manejo-de-la-licencia-de-maternidad-por-un-empleador',
  'suministro-de-dotacion-a-trabajadores-calzado-vestido',
  'seguridad-social-en-colombia-contabilizalo',
  'quienes-deben-pagar-los-aportes-parafiscales',
  'retencion-en-la-fuente-a-trabajadores',
  'requisitos-para-pertenecer-a-la-categoria-de-empleado',
  'trabajador-por-cuenta-propia-segun-ley-tributaria',
  'categoría-otros-en-rete-fuente-trabajadores',
  'tabla-art-383-y-su-aplicacion-practica',
  'retencion-en-prima-de-servicios',
  'rete-fuente-a-trabajadores-procedimiento-1',
  'liquidacion-nomina-excel-parte-del-trabajador-parte-1',
  'nomina-empleador-parte-2',
  'final-curso-nomina-y-laboral-contabilizalo',
]);

export interface CourseVideoNote {
  lead: string;
  points: readonly string[];
}

const VIDEO_NOTES: Record<string, CourseVideoNote> = {
  'curso-nomina-y-laboral-gratis-en-video-online': {
    lead: 'Esta bienvenida solo presenta el orden del curso.',
    points: [
      'Siguen el contrato, el salario, la jornada, las prestaciones, los aportes y la liquidación del mes.',
      'En {{anio}} el salario mínimo es {{smmlv}} y el auxilio de transporte es {{auxilio}}.',
    ],
  },
  'obligaciones-de-los-empresarios-en-colombia': {
    lead: 'La lista del video sigue sirviendo. Estas piezas cambiaron.',
    points: [
      'Jornada máxima: 42 horas a la semana. La noche empieza a las 7:00 p. m. El domingo trabajado tiene recargo de {{recargoDomingo}}.',
      'La caja del 4 % se sigue pagando. SENA, ICBF y la salud del empleador pueden quedar en cero con el artículo 114-1.',
      'Maternidad: 18 semanas. Paternidad: 2 semanas.',
    ],
  },
  'tipos-contratos-de-trabajo-y-sus-caracteristicas': {
    lead: 'Las modalidades del video se mantienen. Cambió cómo se pactan.',
    points: [
      'El término fijo máximo es de 4 años y debe ir por escrito. El video hablaba de 3 años.',
      'Se puede prorrogar por escrito. Después de la cuarta prórroga, el plazo no baja de un año.',
      'La obra o labor también debe ir por escrito. El aprendizaje es un contrato laboral especial, hasta 3 años.',
    ],
  },
  'causales-de-terminacion-del-contrato-laboral': {
    lead: 'Las causas de terminación del video siguen. El despido por una falta pide más cuidado.',
    points: [
      'Siguen el vencimiento del plazo, el fin de la obra, la renuncia, el mutuo acuerdo y las demás causas del video.',
      'Antes de terminar por una falta: proceso escrito, pruebas, al menos 5 días para defenderse y una decisión motivada.',
      'Si no hay justa causa, la indemnización se liquida aparte de la nómina del mes.',
    ],
  },
  'suspension-del-contrato-laboral': {
    lead: 'Durante la suspensión no se paga el salario de esos días y el contrato sigue vigente.',
    points: [
      'El video enumera las causas: fuerza mayor, licencia, servicio militar, detención y huelga dentro de la ley.',
      'Ese tiempo se descuenta de vacaciones, cesantías y tiempo de servicio.',
      'La incapacidad y la maternidad no se tratan como esta suspensión sin pago.',
    ],
  },
  'pagos-que-constituyen-salario-segun-la-ley': {
    lead: 'El criterio del video para saber qué pago es salario se mantiene.',
    points: [
      'Son salario el sueldo, las horas extra, los recargos, las comisiones y los pagos habituales que retribuyen el trabajo.',
      'No son salario las prestaciones, el auxilio de transporte ni los viáticos accidentales. El auxilio sí entra a prima y cesantías.',
      'Llamar “no salarial” a un pago habitual no cambia su naturaleza. En {{anio}} el mínimo es {{smmlv}}.',
    ],
  },
  'que-es-un-salario-integral-en-colombia-laboral': {
    lead: 'La cuenta del salario integral del video se mantiene. Las cifras del ejemplo no.',
    points: [
      'Hace falta pacto escrito, al menos 10 mínimos y un factor de al menos 30 %. Las vacaciones se pagan aparte.',
      'Si el factor es 30 %, el total se divide entre 1,3. Los aportes van sobre el 70 %.',
      'En {{anio}}, diez mínimos son {{diezSmmlv}} y el integral mínimo, con el 30 %, es {{integralMinimo}}.',
    ],
  },
  'auxilio-de-trasporte-y-sus-caracteristicas': {
    lead: 'La regla del auxilio se mantiene. Las cifras del video no son las de {{anio}}.',
    points: [
      'Lo recibe, en la regla general, quien gana hasta 2 mínimos y se desplaza al trabajo.',
      'Se paga por los días con desplazamiento, no según las horas del día.',
      'En {{anio}} el mínimo es {{smmlv}}, dos mínimos son {{dosSmmlv}} y el auxilio es {{auxilio}}.',
    ],
  },
  'jornadas-de-trabajo-en-colombia': {
    lead: 'El máximo de la semana ya no es el que muestra el video.',
    points: [
      'El video habla de 8 horas al día y 48 a la semana. Desde el 15 de julio de 2026 el máximo es 42 horas semanales, sin bajar el salario.',
      'La jornada flexible de hoy va de 4 a 9 horas al día, no de 4 a 10.',
      'El turno de 36 horas sigue sin recargo nocturno ni de domingo. La hora ordinaria sale de dividir el salario entre 210, no entre 240.',
    ],
  },
  'trabajo-extra-suplementario-y-recargo-nocturno': {
    lead: 'Los porcentajes del video se mantienen. El horario, el domingo y el valor de la hora cambiaron.',
    points: [
      'Siguen la extra diurna al 25 %, la extra nocturna al 75 % y el recargo nocturno al 35 %. El tope sigue en 2 horas extra al día y 12 a la semana.',
      'El video pone la noche desde las 10:00 p. m. Hoy la noche va de 7:00 p. m. a 6:00 a. m.',
      'El domingo del video se paga al 75 %. Desde el 1 de julio de 2026 el recargo es {{recargoDomingo}}. La hora sale de dividir el salario entre 210.',
    ],
  },
  'liquidacion-del-trabajo-en-dias-de-descanso-obligatorio': {
    lead: 'La diferencia entre domingo ocasional y habitual se mantiene. El porcentaje y el conteo cambiaron.',
    points: [
      'El video paga el domingo al 75 %. El recargo vigente es {{recargoDomingo}}. El 100 % rige desde el 1 de julio de 2027.',
      'Ocasional sigue siendo hasta 2 domingos o festivos en el mes: se elige el recargo o el día compensatorio.',
      'Habitual es trabajar 3 o más de esos días en el mes, aunque no sean seguidos. Ahí corresponden el recargo y el compensatorio.',
    ],
  },
  'calculo-de-la-prima-de-servicios-y-definicion': {
    lead: 'La cuenta de la prima del video se mantiene. Hay trabajadores que el video deja por fuera.',
    points: [
      'Son 30 días de salario por año, o la proporción. La mitad se paga a más tardar el 30 de junio y la otra el 20 de diciembre.',
      'La base incluye el salario y el auxilio. La fórmula es base × días / 360.',
      'El servicio doméstico, el conductor familiar y el trabajador de finca sí tienen prima. En {{anio}}, mínimo más auxilio da una base de {{smmlvMasAuxilio}}.',
    ],
  },
  'auxilio-de-cesantia-y-su-liquidacion': {
    lead: 'La fórmula de cesantías del video se mantiene. La fecha de consignación no.',
    points: [
      'Es un mes de salario por año, o la proporción. La base incluye el auxilio. La fórmula es base × días / 360.',
      'El video dice 15 de febrero. El plazo para consignar al fondo es el 14 de febrero.',
      'Si el contrato termina, las cesantías se pagan con la liquidación. En {{anio}}, mínimo más auxilio da una base de {{smmlvMasAuxilio}}.',
    ],
  },
  'definicion-y-calculo-del-interes-de-cesantia': {
    lead: 'La fórmula de intereses del video sigue vigente. El ejemplo no se copia.',
    points: [
      'Los intereses son el 12 % anual. La fórmula es cesantías × días × 12 % / 360.',
      'Se pagan al trabajador a más tardar el 31 de enero. No se consignan al fondo.',
      'Si el contrato termina, se pagan con la liquidación. El ejemplo de $256.000 es de otro año.',
    ],
  },
  'vacaciones-liquidacion-definicion-y-caracteristicas': {
    lead: 'La liquidación de vacaciones del video se mantiene. La licencia que menciona ya cambió.',
    points: [
      'Siguen siendo 15 días hábiles por año. El sábado cuenta como hábil, salvo pacto distinto.',
      'Si se disfrutan, no entran horas extra ni auxilio. Si se pagan en dinero, sí entran los pagos salariales.',
      'El video habla de 14 semanas de maternidad. Hoy son 18. Esa licencia no se mezcla con las vacaciones.',
    ],
  },
  'manejo-de-la-licencia-de-maternidad-por-un-empleador': {
    lead: 'Las duraciones del video ya no son las vigentes. El trámite con la EPS se mantiene.',
    points: [
      'El video dice 14 semanas de maternidad. Hoy son 18.',
      'El video dice 8 días hábiles de paternidad. Hoy son 2 semanas, es decir, 14 días calendario.',
      'Si el empleador está al día, la EPS reconoce el valor. El despido de una trabajadora embarazada sigue necesitando autorización del Ministerio del Trabajo.',
    ],
  },
  'suministro-de-dotacion-a-trabajadores-calzado-vestido': {
    lead: 'Las fechas de la dotación se mantienen. El tope en pesos es el de este año.',
    points: [
      'Tiene derecho quien gana hasta 2 mínimos y lleva al menos 3 meses.',
      'Se entrega a más tardar el 30 de abril, el 31 de agosto y el 20 de diciembre.',
      'En {{anio}} dos mínimos son {{dosSmmlv}}. La dotación no es salario.',
    ],
  },
  'seguridad-social-en-colombia-contabilizalo': {
    lead: 'Los porcentajes de salud y pensión del video se mantienen.',
    points: [
      'Salud 12,5 %: 4 % el trabajador y 8,5 % el empleador. Pensión 16 %: 4 % el trabajador y 12 % el empleador.',
      'El video nombra al ISS. Hoy la prima media la administra Colpensiones.',
      'El artículo 114-1 puede dejar en cero la salud del empleador, no el 4 % del trabajador ni la pensión.',
    ],
  },
  'quienes-deben-pagar-los-aportes-parafiscales': {
    lead: 'Las tarifas del video se mantienen. La exoneración ya no depende del CREE.',
    points: [
      'El empleador paga 9 %: caja 4 %, ICBF 3 % y SENA 2 %. No se descuenta del salario.',
      'La caja del 4 % se sigue pagando. El artículo 114-1 puede exonerar SENA e ICBF si el trabajador gana menos de 10 mínimos.',
      'En {{anio}} ese tope es {{diezSmmlv}}.',
    ],
  },
  'impuesto-cree-y-parafiscales-beneficios': {
    lead: 'Esta clase explica un beneficio atado al CREE. Ese impuesto ya no se liquida.',
    points: [
      'El video condiciona la exoneración a declarar CREE. Esa pregunta ya no se hace.',
      'Hoy la revisión es el artículo 114-1: puede dejar en cero salud del empleador, SENA e ICBF bajo 10 mínimos.',
      'La pensión, el 4 % de salud del trabajador y la caja del 4 % no entran en esa exoneración.',
    ],
  },
  'retencion-en-la-fuente-a-trabajadores': {
    lead: 'La retención sigue siendo un anticipo del impuesto. La segunda tabla del video ya no se usa.',
    points: [
      'Primero se clasifica a la persona: empleado, cuenta propia u otros.',
      'El video compara la tabla 383 con la tabla 384 y se queda con la mayor. El artículo 384 fue derogado.',
      'La retención del pago laboral se calcula con la tabla del artículo 383. En {{uvtAnio}} la UVT es {{uvt}}.',
    ],
  },
  'requisitos-para-pertenecer-a-la-categoria-de-empleado': {
    lead: 'Las preguntas del 80 % del video siguen sirviendo para clasificar.',
    points: [
      'Es empleado quien obtuvo el año anterior el 80 % o más de sus ingresos por servicio personal, aunque el contrato diga otra cosa.',
      'Comercio o agro no se suman para completar ese 80 %.',
      'La clasificación mira los ingresos del año anterior.',
    ],
  },
  'trabajador-por-cuenta-propia-segun-ley-tributaria': {
    lead: 'La clasificación del video se mantiene. Las cifras de UVT del ejemplo no.',
    points: [
      'Cuenta propia es, en esa explicación, una actividad como comercio o agro, con renta gravable alternativa de hasta 27.000 UVT.',
      'El video usa UVT de otro año. En {{uvtAnio}} la UVT es {{uvt}}.',
      'Si hay jefe, horario y un solo contratante, no se clasifica como cuenta propia solo por el nombre del contrato.',
    ],
  },
  'categoría-otros-en-rete-fuente-trabajadores': {
    lead: 'La categoría de otros sigue siendo la residual.',
    points: [
      'Queda en otros quien no cumple empleado ni cuenta propia.',
      'Si esa persona tiene contrato laboral, se usa la tabla del artículo 383. La tabla 384 no se usa.',
      'Los honorarios de un independiente usan la tarifa del año, no el porcentaje del video. La UVT de {{uvtAnio}} es {{uvt}}.',
    ],
  },
  'rete-fuente-a-trabajadores-procedimiento-1': {
    lead: 'El orden del procedimiento 1 se mantiene. La UVT y los topes del video no.',
    points: [
      'Se suma el pago del mes, se resta lo permitido, se pasa a UVT y se lee la tabla. La prima va aparte.',
      'El video limita el 25 % exento a 240 UVT. Hoy ese tope es 790 UVT al año, y el conjunto no puede pasar del 40 %.',
      'Al final se usa la tabla del artículo 383. No se agrega la tabla 384. En {{uvtAnio}} la UVT es {{uvt}}.',
    ],
  },
  'tabla-art-383-y-su-aplicacion-practica': {
    lead: 'La tabla del artículo 383 se sigue leyendo en UVT. El resultado en pesos cambió.',
    points: [
      'El orden del video se mantiene: base depurada, UVT, rango y fórmula.',
      'Hasta 95 UVT esta tabla sigue en cero. El ejemplo entre 150 y 360 UVT usa la misma fórmula.',
      'No copies los pesos del video. En {{uvtAnio}} la UVT es {{uvt}}. No compares con el artículo 384.',
    ],
  },
  'retencion-en-prima-de-servicios': {
    lead: 'La prima se sigue reteniendo aparte del salario. El tope y la UVT del video cambiaron.',
    points: [
      'Se saca la prima del salario del mes y se le calcula su propia retención.',
      'El video no deja pasar de 240 UVT al año. Hoy el 25 % está limitado a 790 UVT al año.',
      'Hay que dividir entre la UVT de {{uvtAnio}}, {{uvt}}. La retención en pesos del video no se copia.',
    ],
  },
  'aplicación-de-la-tabla-articulo-384-estatuto-tributario': {
    lead: 'Esta clase compara la tabla 383 con la retención mínima del artículo 384. Esa comparación ya no se hace.',
    points: [
      'El video resta salud y pensión, pasa a UVT y se queda con el valor mayor entre las dos tablas.',
      'El artículo 384 fue derogado. La retención se calcula con la tabla del artículo 383.',
      'El resultado de $1.680.000 del ejemplo no se usa.',
    ],
  },
  'liquidacion-nomina-excel-parte-del-trabajador-parte-1': {
    lead: 'El orden de liquidar al trabajador se mantiene. La hoja del video usa reglas viejas.',
    points: [
      'Se suma lo devengado, se revisa el auxilio, se restan salud 4 % y pensión 4 %, y se llega al neto.',
      'La hora sale de dividir el salario entre 210, no entre 240. La noche empieza a las 7:00 p. m. El domingo tiene recargo de {{recargoDomingo}}.',
      'En {{anio}} el mínimo es {{smmlv}} y el auxilio es {{auxilio}}. Un Excel no reemplaza la nómina electrónica.',
    ],
  },
  'nomina-empleador-parte-2': {
    lead: 'Los porcentajes y las provisiones del video se mantienen. La exoneración ya no se decide con el CREE.',
    points: [
      'Siguen pensión 12 %, salud del empleador 8,5 %, caja 4 %, ICBF 3 % y SENA 2 %.',
      'Las provisiones siguen: prima 8,33 %, cesantías 8,33 %, intereses 1 % y vacaciones 4,17 %.',
      'Si aplica el artículo 114-1, la caja y la pensión se siguen pagando. En {{anio}}, 10 mínimos son {{diezSmmlv}}.',
    ],
  },
  'final-curso-nomina-y-laboral-contabilizalo': {
    lead: 'El cierre despide el curso. Estos datos son los de hoy.',
    points: [
      'Jornada máxima: 42 horas. La hora sale de dividir el salario entre 210. La noche empieza a las 7:00 p. m.',
      'Maternidad: 18 semanas. Paternidad: 2 semanas.',
      'En {{anio}} el mínimo es {{smmlv}}, el auxilio es {{auxilio}} y la UVT de {{uvtAnio}} es {{uvt}}. La retención usa la tabla del artículo 383.',
    ],
  },
};

const DEFAULT_NOTE: CourseVideoNote = {
    lead: 'Si el video muestra una cifra o una regla distinta, quédate con el texto de esta clase.',
    points: [
      'El video sirve para seguir el método y el ejemplo.',
      'Las cifras y las reglas de hoy están en el resumen de esta clase.',
    ],
};

export function nominaLaboralLessonPath(publicSlug: string): string {
  return `${NOMINA_LABORAL_COURSE_PATH}/${nominaLaboralLessonSlugFromPublic(publicSlug)}`;
}

export function nominaLaboralLessonOrder(): string[] {
  return NOMINA_LABORAL_MODULES.flatMap((module) => [...module.slugs]);
}

export function nominaLaboralHubLessons<T extends { publicSlug: string }>(lessons: T[]): T[] {
  const hidden = new Set(
    NOMINA_LABORAL_MODULES.filter((module) => module.hubHidden).flatMap((module) => [...module.slugs])
  );
  return lessons.filter((lesson) => !hidden.has(lesson.publicSlug));
}

export function nominaLaboralLessonStatus(slug: string): LessonStatus {
  if (HISTORICO.has(slug)) return 'historico';
  if (CAMBIO.has(slug)) return 'cambio';
  return 'vigente';
}

export function nominaLaboralVideoNote(slug: string | undefined): CourseVideoNote {
  if (!slug) return DEFAULT_NOTE;
  return VIDEO_NOTES[slug] ?? DEFAULT_NOTE;
}

export function isNominaLaboralLessonSlug(slug: string | undefined): boolean {
  if (!slug) return false;
  return nominaLaboralLessonOrder().includes(slug);
}

export function isNominaLaboralLessonRouteSlug(slug: string | undefined): boolean {
  return Boolean(nominaLaboralEntryByRouteSlug(slug));
}

export function nominaLaboralPublicSlugForRoute(routeSlug: string | undefined): string | undefined {
  return nominaLaboralEntryByRouteSlug(routeSlug)?.publicSlug;
}

export function isNominaLaboralHistoricalSlug(slug: string): boolean {
  return HISTORICO.has(slug);
}

export function isNominaLaboralCategory(slug: string | undefined): boolean {
  return slug === NOMINA_LABORAL_SLUG;
}
