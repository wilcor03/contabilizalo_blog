type ExcelLessonStatus = 'vigente' | 'cambio' | 'historico';

export const EXCEL_MAP_PATH = '/guias/excel';
export const EXCEL_BASICO_COURSE_PATH = '/curso-gratis/excel';
export const EXCEL_AVANZADO_COURSE_PATH = '/curso-gratis/excel-avanzado';
export const INVENTARIOS_EXCEL_COURSE_PATH = '/curso-gratis/inventarios-excel';

export const EXCEL_BASICO_CATEGORY_SLUG = 'curso-de-excel-gratis';
export const EXCEL_AVANZADO_CATEGORY_SLUG = 'curso-de-excel-avanzado-gratis';
export const EXCEL_MACROS_CATEGORY_SLUG = 'excel-macros-relax-online';
export const EXCEL_MASTERS_CATEGORY_SLUG = 'envivo-excel-masters-pro-01';
export const INVENTARIOS_EXCEL_CATEGORY_SLUG = 'curso-control-inventarios-en-excel';

export const EXCEL_BASICO_PROGRESS_KEY = 'contabilizalo-curso-excel';
export const EXCEL_AVANZADO_PROGRESS_KEY = 'contabilizalo-curso-excel-avanzado';
export const INVENTARIOS_EXCEL_PROGRESS_KEY = 'contabilizalo-curso-inventarios-excel';

export type ExcelCourseId = 'excel' | 'excel-avanzado' | 'inventarios';

export interface ExcelCourseDef {
  id: ExcelCourseId;
  progressId: ExcelCourseId;
  path: string;
  label: string;
  seoTitle: string;
  seoDescription: string;
  lessonSlugs: readonly string[];
  status: ExcelLessonStatus;
}

export const EXCEL_BASICO_LESSONS = [
  'introduccion-a-excel-2013',
  'abrir-libro-excel-guardarlo',
  'interfaz-de-excel-2013',
  'que-son-celdas-filas-columnas-y-rangos-en-excel',
  'formulas-como-sumar-en-excel',
  'dar-formato-a-celdas-en-excel',
  'validacion-de-datos-en-excel',
  'separar-texto-en-columnas-de-excel',
  'insertar-comentarios-en-excel',
  'proteger-celdas-hojas-y-libros-de-excel',
  'insertar-hipervinculo-en-excel',
  'aplicar-formato-condicional-en-excel',
] as const;

export const EXCEL_AVANZADO_LESSONS = [
  'como-abrir-excel',
  'como-imprimir-en-excel',
  'usar-opcion-ayuda-excel',
  'rangos-en-excel-filas-y-columnas',
  'teclas-rapidas-en-excel',
  'como-usar-las-opciones-de-autocompletar-en-excel-autocompletar-en-celdas',
  'formato-color-de-celdas-bordes-alineación-y-estilo-de-celdas-en-excel',
  'aplicar-condiciones-en-celdas-de-excel-uso-del-formato-condicional',
  'como-trabajar-con-referencias-absolutas-y-relativas-en-excel',
  'referencias-entre-hojas-y-libros-de-excel',
  'como-restar-y-o-sumar-horas-fechas-en-excel',
  'como-inmovilizar-paneles-fila-superior-y-columnas-en-excel',
  'separar-texto-de-una-celda-en-diferentes-columnas-de-excel',
  'prioridad-de-los-operadores-en-excel',
  'sumas-promedios-maximos-y-minimos-totales-y-subtotales-en-excel',
  'como-buscar-copiar-pegar-deshacer-y-rehacer-en-excel',
  'introduccion-a-las-funciones-de-excel',
  'ejemplo-del-uso-de-la-funcion-si-en-excel',
  'como-se-utiliza-la-funcion-buscar-v-de-excel',
  'video-ejemplo-de-las-funciones-y-y-o-de-excel',
  'como-ordenar-datos-de-forma-personalizada-excel',
  'video-uso-practico-de-los-filtros-de-excel',
  'video-ejemplo-de-filtros-avanzados-de-excel',
  'que-son-y-como-se-utilizan-las-tablas-en-excel-lista-de-datos',
  'como-se-crea-una-tabla-dinamica-en-excel',
  'origen-de-datos-y-agrupacion-de-fechas-en-tablas-dinamicas',
  'campos-calculados-en-tablas-dinamicas-de-excel',
  'formato-y-segmentacion-de-datos-tablas-dinamicas-de-excel',
  'que-son-y-como-utilizar-los-graficos-dinamicos-en-excel',
  'como-validar-datos-en-celdas-de-excel',
  'como-crear-un-macro-en-excel-grabadora-de-macros',
  'final-curso-de-excel-intermedio-avanzado',
] as const;

export const INVENTARIOS_EXCEL_LESSONS = [
  'curso-control-de-inventarios-plantillas-en-excel',
  'creacion-paso-a-paso-de-plantilla-excel-para-control-de-inventarios',
  'registro-de-entradas-de-mercancias-en-excel',
  'validacion-de-datos-en-excel-para-control-de-inventarios',
  'registro-de-salidas-de-inventario-en-plantilla-excel',
  'metodo-peps-como-valoracion-de-inventarios-en-excel',
  'metodo-ueps-valoracion-de-inventarios-en-excel',
  'ejemplo-metodo-promedio-ponderado-en-inventarios',
  'como-registrar-una-devolucion-en-entrada-en-kardex',
  'registro-de-devoluciones-en-ventas-salidas-de-inventario',
  'informe-dashboard-de-inventarios-en-excel',
] as const;

export const EXCEL_COURSES: Record<ExcelCourseId, ExcelCourseDef> = {
  excel: {
    id: 'excel',
    progressId: 'excel',
    path: `/categoria/${EXCEL_BASICO_CATEGORY_SLUG}`,
    label: 'Curso de Excel',
    seoTitle: 'Curso de Excel gratis: empieza por la primera clase',
    seoDescription:
      'Curso gratis de Excel desde cero. Clases con video: libro, celdas, formato, validación y formato condicional.',
    lessonSlugs: EXCEL_BASICO_LESSONS,
    status: 'vigente',
  },
  'excel-avanzado': {
    id: 'excel-avanzado',
    progressId: 'excel-avanzado',
    path: `/categoria/${EXCEL_AVANZADO_CATEGORY_SLUG}`,
    label: 'Curso de Excel avanzado',
    seoTitle: 'Curso de Excel avanzado: funciones, tablas dinámicas y macros',
    seoDescription:
      'Curso gratis de Excel avanzado. Clases con video: referencias, funciones, filtros, tablas dinámicas y grabadora de macros.',
    lessonSlugs: EXCEL_AVANZADO_LESSONS,
    status: 'vigente',
  },
  inventarios: {
    id: 'inventarios',
    progressId: 'inventarios',
    path: `/categoria/${INVENTARIOS_EXCEL_CATEGORY_SLUG}`,
    label: 'Inventarios en Excel',
    seoTitle: 'Curso de inventarios en Excel: kardex, entradas y salidas',
    seoDescription:
      'Curso gratis de control de inventarios en Excel. Clases con video: plantilla, kardex, PEPS, UEPS y promedio ponderado.',
    lessonSlugs: INVENTARIOS_EXCEL_LESSONS,
    status: 'vigente',
  },
};

/** Artículos de Excel que no son clase de un curso, agrupados por tema. La URL pública se conserva. */
export const EXCEL_LOOSE_GROUPS = [
  {
    id: 'busquedas',
    title: 'Búsquedas',
    slugs: [
      'uso-practico-de-funcion-buscarv-de-excel',
      'funcion-buscarh-busquedas-horizontales-como-buscarv',
      'funcion-indice-encontrar-celda-de-interseccion-entre-fila-y-columna',
      'para-que-sirve-la-funcion-coincidir-de-excel-devuelve-posicion',
      'uso-de-la-funcion-indice-y-coincidir-combinadas-excel',
      'comparacion-de-busquedas-buscarv-o-indice-y-coincidir-excel',
      'funcion-elegir-seleccionar-datos-aleatorios-con-excel',
    ],
  },
  {
    id: 'condiciones',
    title: 'Condiciones, sumas y conteos',
    slugs: [
      'funcion-si-como-insertar-condiciones-en-excel',
      'funciones-y-y-o-aplicar-varias-condiciones-en-una-formula-excel',
      'funcion-sumarsi-como-sumar-ciertas-celdas-en-excel',
      'sumarsiconjunto-sumar-con-multiples-condiciones-en-excel',
      'funcion-contarsi-contar-celdas-segun-una-condicion-excel',
      'funcion-contarsiconjunto-contar-celdas-segun-varias-condiciones',
      'funcion-contar-y-contara-que-celdas-contienen-datos',
      'validar-si-una-celda-esta-vacia-funcion-excel-contarblanco-esblanco',
    ],
  },
  {
    id: 'promedios',
    title: 'Promedios y valores',
    slugs: [
      'funcion-promedio-ejemplo-y-uso-practico',
      'funcion-mediana-y-como-se-calcula-en-excel',
      'funcion-promediosi-excel-calcular-promedios-con-condiciones',
      'funcion-promediosiconjunto-calculo-de-promedios-condicionados',
      'funciones-min-max-mina-maxa-de-excel-encontra-minimo-y-maximos',
      'ejercicio-practico-con-funcion-abs-de-excel',
    ],
  },
  {
    id: 'texto',
    title: 'Texto y fechas',
    slugs: [
      'ejemplo-de-uso-funcion-unircadenas-de-excel',
      'unir-una-palabra-con-multiples-celdas-en-excel',
      'funcion-texto-dar-formato-a-datos-dentro-de-celdas-de-excel',
      'como-insertar-salto-de-linea-dentro-de-celda-en-excel',
      'extraer-numeros-de-cadenas-en-excel-sin-macros',
      'calcular-dias-trabajados-con-fechas-de-excel',
      'generar-palabras-aleatorias-con-excel-sin-macros',
    ],
  },
  {
    id: 'hojas',
    title: 'Hojas, archivos y la cinta',
    slugs: [
      'como-personalizar-excel',
      'unificar-varias-hojas-de-excel-en-una-sola',
      'listar-archivos-de-carpetas-con-excel',
      'convertir-xml-a-excel',
      'consolidar-libro-diario-sedes-power-query',
      'unir-archivos-excel-txt-access-power-query',
    ],
  },
  {
    id: 'casos',
    title: 'Casos prácticos',
    slugs: [
      'cuentas-por-pagar-y-por-cobrar-en-excel',
      'curso-rapido-de-formulas-y-macros-de-excel-clases-en-vivo-youtube',
    ],
  },
  {
    id: 'macros',
    title: 'Macros prácticas',
    slugs: [
      'como-crear-una-macro-paso-a-paso-en-excel-video',
      'macro-en-excel-para-convertir-de-mayuscula-a-minuscula-y-viceversa',
      'convertir-cada-hoja-de-excel-en-un-archivo-independiente',
      'macro-para-extraer-numeros-de-cadenas-de-texto-excel',
      'macro-para-renombrar-archivos-e-imagenes-con-excel',
      'menu-personalizado-en-excel-con-vba-ventana-flotante',
    ],
  },
  {
    id: 'vba',
    title: 'Macros y VBA',
    slugs: [
      'que-es-la-grabadora-de-macros-y-seguridad',
      'grabadora-de-macros-y-seguridad-de-macros',
      'clase-2-ejemplo-de-una-macro-en-excel',
      'vivo-2-creacion-de-nuestra-primera-macro-en-excel',
      'clase-3-ejecucion-de-macros-paso-a-paso-y-vba',
      'codigo-visual-basic-en-las-macros-de-excel',
      'clase-4-llamado-de-macros-hijas-en-excel',
      'ejemplo-del-libro-de-macros-personal-de-excel',
      'referencias-relativas-y-absolutas-en-macros',
      'crear-funciones-personalizadas-en-excel-con-vba',
      'eventos-en-vba-detectar-cambios-en-hoja-de-calculo',
    ],
  },
] as const;

export const EXCEL_LOOSE_ARTICLES = EXCEL_LOOSE_GROUPS.flatMap((group) => [...group.slugs]);

export const EXCEL_ADMIX_GUIDES = [
  'uso-plantilla-excel-avanzada-para-control-de-inventario',
  'registro-de-salidas-de-productos-y-devoluciones-en-admix',
] as const;

export const EXCEL_MASTERS_ARTICLES = [
  '5-ventajas-de-excel',
  'mitos-sobre-excel',
  'introduccion-al-analisis-y-toma-de-desiciones-con-excel',
  'principales-errores-a-la-hora-de-crear-macros-en-excel',
  'lo-que-necesitamos-para-desarrollar-el-taller-practico-excel',
  'taller-practico-clase-1-27-agosto-funciones-tablas-dinamicas-y-mas',
  'clase-2-taller-online-28-agosto-excel-masters-pro',
  'clase-3-excel-masters-pro-en-vivo-clase-29-agosto',
  'clase-4-dashboards-en-excel-vs-dashboard-en-power-bi',
  'taller-completo-de-excel',
  'clase-2-fundamentos-de-excel-excel-master-full-stack',
  'taller-en-vivo-power-query-excel-online-gratis',
  'clase-en-vivo-como-enviar-correos-masivos-con-word-y-excel',
  'ejercicio-practico-de-tablas-dinamicas-con-power-pivot-de-excel',
  'ejercicio-de-power-bi-contable-paso-a-paso',
  'combinacion-de-macros-con-tablas-dinamicas-de-excel',
  'que-es-xml-y-como-convertir-estos-archivos-a-excel',
  'generacion-de-informes-con-power-pivot-dax-y-funciones-de-cubo',
] as const;

export const EXCEL_FORMAT_LINKS = [
  { href: '/plantilla-admix-inventarios-excel-gratis', title: 'Plantilla ADMIX de inventarios' },
  { href: '/formato-kardex-inventarios-excel-gratis', title: 'Formato de kardex' },
  { href: '/plantilla-cuentas-por-pagar-y-cobrar-excel', title: 'Cuentas por pagar y por cobrar' },
  { href: '/formato-factura-de-venta-excel-gratis-colombia-v2', title: 'Factura de venta en Excel' },
  { href: '/tabla-retencion-en-la-fuente-excel', title: 'Tabla de retención en la fuente' },
  { href: '/macro-excel-renombrar-archivos-imagenes', title: 'Macro para renombrar archivos' },
  { href: '/macro-excel-mayusculas-minusculas', title: 'Macro de mayúsculas y minúsculas' },
  { href: '/macro-excel-extraer-numeros-de-texto', title: 'Macro para extraer números' },
  { href: '/macro-excel-separar-hojas-en-archivos', title: 'Macro: cada hoja en un archivo' },
  { href: '/macro-excel-menu-personalizado-vba', title: 'Menú personalizado con VBA' },
  { href: '/excel-extraer-numeros-sin-macros', title: 'Extraer números sin macros' },
  { href: '/excel-generar-palabras-aleatorias-sin-macros', title: 'Palabras aleatorias sin macros' },
  { href: '/macro-excel-guardar-pdfs-en-lote', title: 'Guardar PDFs en lote' },
] as const;

const EXCEL_CATEGORY_TO_MAP = new Set([
  EXCEL_BASICO_CATEGORY_SLUG,
  EXCEL_AVANZADO_CATEGORY_SLUG,
  EXCEL_MACROS_CATEGORY_SLUG,
  EXCEL_MASTERS_CATEGORY_SLUG,
  INVENTARIOS_EXCEL_CATEGORY_SLUG,
]);

/** Categorías que ya no se enlazan en menú, inicio, pie ni pastillas. */
export const UNLISTED_PUBLIC_CATEGORY_SLUGS = new Set([
  'guias-contabilidad',
  'curso-contabilidad-avanzada-gratis-colombia',
  'informacion-util',
  'emprendimiento',
  'promociones-contabilizalo',
  'publicaciones-contabilizalo',
  'curso-wordpress-desde-cero',
  EXCEL_BASICO_CATEGORY_SLUG,
  EXCEL_AVANZADO_CATEGORY_SLUG,
  EXCEL_MACROS_CATEGORY_SLUG,
  EXCEL_MASTERS_CATEGORY_SLUG,
  INVENTARIOS_EXCEL_CATEGORY_SLUG,
]);

const LESSON_COURSE = new Map<string, ExcelCourseId>();
for (const course of Object.values(EXCEL_COURSES)) {
  for (const slug of course.lessonSlugs) LESSON_COURSE.set(slug, course.id);
}

export function excelCourseForSlug(slug: string | undefined): ExcelCourseDef | undefined {
  if (!slug) return undefined;
  const id = LESSON_COURSE.get(slug);
  return id ? EXCEL_COURSES[id] : undefined;
}

export function isExcelCourseLessonSlug(slug: string | undefined): boolean {
  return Boolean(slug && LESSON_COURSE.has(slug));
}

export function excelLessonPath(_courseId: ExcelCourseId, publicSlug: string): string {
  return `/${publicSlug}`;
}

export function excelCoursePathForSlug(slug: string | undefined): string | undefined {
  const course = excelCourseForSlug(slug);
  if (!course || !slug) return undefined;
  return excelLessonPath(course.id, slug);
}

export function excelPublicCategoryHref(categorySlug: string | undefined): string | undefined {
  if (!categorySlug) return undefined;
  if (EXCEL_CATEGORY_TO_MAP.has(categorySlug)) return `/categoria/${categorySlug}`;
  return undefined;
}

/** Video de la clase cuando el CMS todavía apunta a otra grabación. */
const EXCEL_LESSON_VIDEOS: Record<string, { title: string; youtubeUrl: string }> = {
  'interfaz-de-excel-2013': {
    title: 'Interfaz de Excel 2013',
    youtubeUrl: 'https://www.youtube.com/embed/gUyPZsIzi38',
  },
};

export function withExcelLessonVideo<T extends {
  videos?: { _key?: string; title?: string; youtubeUrl?: string }[] | null;
}>(slug: string, post: T): T {
  const video = EXCEL_LESSON_VIDEOS[slug];
  if (!video) return post;
  const current = post.videos?.[0];
  return {
    ...post,
    videos: [
      {
        ...current,
        title: video.title,
        youtubeUrl: video.youtubeUrl,
      },
    ],
  };
}

export function isExcelCategorySlug(slug: string | undefined): boolean {
  return Boolean(slug && EXCEL_CATEGORY_TO_MAP.has(slug));
}

export function isUnlistedPublicCategory(slug: string | undefined): boolean {
  return Boolean(slug && UNLISTED_PUBLIC_CATEGORY_SLUGS.has(slug));
}

/** Presentaciones antiguas: la portada indexable es la categoría del curso. */
export function excelHubRedirect(slug: string | undefined): string | undefined {
  if (slug === 'curso-de-excel-gratis') {
    return '/categoria/curso-de-excel-gratis';
  }
  if (slug === 'curso-de-excel-avanzado-gratis') {
    return '/categoria/curso-de-excel-avanzado-gratis';
  }
  if (slug === 'curso-introduccion-al-control-de-inventarios-gratis-plantilla-excel-vba') {
    return '/categoria/curso-control-inventarios-en-excel';
  }
  if (slug === 'excel-macros-relax-curso-gratuito-de-macros-de-excel-online') {
    return '/categoria/excel-macros-relax-online';
  }
  return undefined;
}

/** Las categorías de Excel vuelven a ser la portada indexable de cada curso. */
export function excelCategoryRedirect(slug: string | undefined): string | undefined {
  void slug;
  return undefined;
}
