import {
  EXCEL_AVANZADO_CATEGORY_SLUG,
  EXCEL_BASICO_CATEGORY_SLUG,
  EXCEL_MACROS_CATEGORY_SLUG,
  EXCEL_MASTERS_CATEGORY_SLUG,
  INVENTARIOS_EXCEL_CATEGORY_SLUG,
} from '@/lib/excelCourses';

export interface ExcelCategoryFaq {
  question: string;
  answer: string;
}

export interface ExcelCategoryGroup {
  id: string;
  title: string;
  slugs: readonly string[];
}

export interface ExcelCategoryLanding {
  slug: string;
  kicker: string;
  h1: string;
  lead: string;
  note: string;
  startHref: string;
  startLabel: string;
  groups: readonly ExcelCategoryGroup[];
  related: readonly { href: string; label: string }[];
  faq: readonly ExcelCategoryFaq[];
}

export const EXCEL_CATEGORY_LANDINGS: Record<string, ExcelCategoryLanding> = {
  [EXCEL_BASICO_CATEGORY_SLUG]: {
    slug: EXCEL_BASICO_CATEGORY_SLUG,
    kicker: 'Curso gratis',
    h1: 'Curso de Excel gratis desde cero',
    lead:
      'Este curso enseña Excel desde el primer libro: abrir y guardar, celdas, formato, validación y formato condicional. Cada clase tiene video y, cuando hace falta, el archivo para practicar.',
    note:
      'Varias grabaciones muestran Excel 2013. Los menús pueden verse distintos; la tarea de cada clase se mantiene. Si un nombre de menú no coincide, sigue el artículo de esa clase.',
    startHref: '/introduccion-a-excel-2013',
    startLabel: 'Empezar por la primera clase',
    groups: [
      {
        id: 'inicio',
        title: 'Primeros pasos',
        slugs: [
          'introduccion-a-excel-2013',
          'abrir-libro-excel-guardarlo',
          'interfaz-de-excel-2013',
          'que-son-celdas-filas-columnas-y-rangos-en-excel',
          'formulas-como-sumar-en-excel',
        ],
      },
      {
        id: 'hoja',
        title: 'Formato y datos',
        slugs: [
          'dar-formato-a-celdas-en-excel',
          'validacion-de-datos-en-excel',
          'separar-texto-en-columnas-de-excel',
          'insertar-comentarios-en-excel',
          'proteger-celdas-hojas-y-libros-de-excel',
          'insertar-hipervinculo-en-excel',
          'aplicar-formato-condicional-en-excel',
        ],
      },
      {
        id: 'caso',
        title: 'Caso práctico',
        slugs: ['cuentas-por-pagar-y-por-cobrar-en-excel'],
      },
    ],
    related: [
      { href: '/introduccion-a-excel-2013', label: 'Clases del curso en orden' },
      { href: '/categoria/curso-de-excel-avanzado-gratis', label: 'Curso de Excel avanzado' },
      { href: '/categoria/excel-macros-relax-online', label: 'Curso de macros en Excel' },
      { href: '/guias/excel', label: 'Todas las guías de Excel' },
    ],
    faq: [
      {
        question: '¿El curso de Excel es gratis?',
        answer:
          'Sí. Las clases y los archivos de práctica se abren en Contabilizalo.com, sin registro.',
      },
      {
        question: '¿Por dónde empiezo si nunca he usado Excel?',
        answer:
          'Empieza por la introducción y sigue el orden: libro, interfaz, celdas y la primera suma. Después pasa a formato y validación.',
      },
      {
        question: '¿Sirve si tengo una versión más nueva que Excel 2013?',
        answer:
          'Sí. Algunas grabaciones muestran Excel 2013. La tarea es la misma; si un botón cambió de sitio, el artículo de la clase indica el paso.',
      },
    ],
  },
  [EXCEL_AVANZADO_CATEGORY_SLUG]: {
    slug: EXCEL_AVANZADO_CATEGORY_SLUG,
    kicker: 'Curso gratis',
    h1: 'Curso de Excel avanzado gratis',
    lead:
      'Este curso sigue después de lo básico: referencias, función SI, BUSCARV, filtros, tablas dinámicas y la grabadora de macros. Cada clase tiene el video arriba y el ejemplo para practicar.',
    note:
      'Sigue las clases en orden. Las guías sueltas de SUMAR.SI, CONTAR.SI, ÍNDICE y macros prácticas están en Guías de Excel.',
    startHref: '/como-abrir-excel',
    startLabel: 'Empezar por la primera clase',
    groups: [
      {
        id: 'base',
        title: 'Base para trabajar más rápido',
        slugs: [
          'como-abrir-excel',
          'como-imprimir-en-excel',
          'usar-opcion-ayuda-excel',
          'rangos-en-excel-filas-y-columnas',
          'teclas-rapidas-en-excel',
          'como-usar-las-opciones-de-autocompletar-en-excel-autocompletar-en-celdas',
          'formato-color-de-celdas-bordes-alineación-y-estilo-de-celdas-en-excel',
          'como-buscar-copiar-pegar-deshacer-y-rehacer-en-excel',
        ],
      },
      {
        id: 'formulas',
        title: 'Fórmulas y funciones',
        slugs: [
          'prioridad-de-los-operadores-en-excel',
          'como-trabajar-con-referencias-absolutas-y-relativas-en-excel',
          'referencias-entre-hojas-y-libros-de-excel',
          'introduccion-a-las-funciones-de-excel',
          'sumas-promedios-maximos-y-minimos-totales-y-subtotales-en-excel',
          'ejemplo-del-uso-de-la-funcion-si-en-excel',
          'video-ejemplo-de-las-funciones-y-y-o-de-excel',
        ],
      },
      {
        id: 'busquedas',
        title: 'Búsquedas',
        slugs: ['como-se-utiliza-la-funcion-buscar-v-de-excel'],
      },
      {
        id: 'tablas',
        title: 'Listas, filtros y tablas dinámicas',
        slugs: [
          'aplicar-condiciones-en-celdas-de-excel-uso-del-formato-condicional',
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
        ],
      },
      {
        id: 'texto',
        title: 'Texto, fechas y hojas',
        slugs: [
          'como-restar-y-o-sumar-horas-fechas-en-excel',
          'como-inmovilizar-paneles-fila-superior-y-columnas-en-excel',
          'separar-texto-de-una-celda-en-diferentes-columnas-de-excel',
        ],
      },
      {
        id: 'macros',
        title: 'Macros y cierre del curso',
        slugs: [
          'como-crear-un-macro-en-excel-grabadora-de-macros',
          'final-curso-de-excel-intermedio-avanzado',
        ],
      },
    ],
    related: [
      { href: '/como-abrir-excel', label: 'Clases del curso en orden' },
      { href: '/categoria/guias-de-excel', label: 'Guías de Excel' },
      { href: '/categoria/curso-de-excel-gratis', label: 'Curso de Excel desde cero' },
      { href: '/categoria/excel-macros-relax-online', label: 'Curso de macros y VBA' },
      { href: '/guias/excel', label: 'Todas las guías de Excel' },
    ],
    faq: [
      {
        question: '¿Qué aprendo en el curso de Excel avanzado?',
        answer:
          'Referencias absolutas y relativas, la función SI, BUSCARV, filtros, tablas dinámicas y la grabadora de macros.',
      },
      {
        question: '¿Dónde está BUSCARV o SUMAR.SI.CONJUNTO?',
        answer:
          'La clase de BUSCARV está en Búsquedas. SUMAR.SI y SUMAR.SI.CONJUNTO son guías sueltas, en Guías de Excel.',
      },
      {
        question: '¿Necesito terminar el curso básico antes?',
        answer:
          'Conviene saber abrir un libro, escribir una fórmula y dar formato. Si eso ya lo manejas, puedes entrar directo a la función que necesitas.',
      },
    ],
  },
  [EXCEL_MACROS_CATEGORY_SLUG]: {
    slug: EXCEL_MACROS_CATEGORY_SLUG,
    kicker: 'Curso gratis',
    h1: 'Curso de macros en Excel gratis',
    lead:
      'Una macro guarda una tarea para repetirla. Este curso empieza por la grabadora y la seguridad, sigue con la primera macro y el código VBA, y termina con el libro personal y los eventos de la hoja.',
    note:
      'Activa macros solo en archivos de confianza. El curso muestra el código que genera Excel y cómo ejecutarlo paso a paso.',
    startHref: '/que-es-la-grabadora-de-macros-y-seguridad',
    startLabel: 'Empezar por la primera clase',
    groups: [
      {
        id: 'curso',
        title: 'Clases en orden',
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
          'eventos-en-vba-detectar-cambios-en-hoja-de-calculo',
        ],
      },
    ],
    related: [
      { href: '/categoria/curso-de-excel-avanzado-gratis', label: 'Macros prácticas del curso avanzado' },
      { href: '/macro-excel-renombrar-archivos-imagenes', label: 'Macro para renombrar archivos' },
      { href: '/guias/excel', label: 'Todas las guías de Excel' },
    ],
    faq: [
      {
        question: '¿Qué es una macro en Excel?',
        answer:
          'Es una tarea grabada o escrita en VBA para repetirla sin hacer cada clic otra vez. La grabadora crea el primer código; después se puede revisar y ajustar.',
      },
      {
        question: '¿El curso de macros es gratis?',
        answer: 'Sí. Las clases están publicadas en esta página y se pueden ver en orden.',
      },
      {
        question: '¿Por qué Excel bloquea las macros?',
        answer:
          'Por seguridad. Un archivo con macros puede ejecutar código. Ábrelo solo si conoces el origen, y revisa el aviso de Excel antes de habilitarlas.',
      },
    ],
  },
  [INVENTARIOS_EXCEL_CATEGORY_SLUG]: {
    slug: INVENTARIOS_EXCEL_CATEGORY_SLUG,
    kicker: 'Curso gratis',
    h1: 'Curso de inventarios en Excel',
    lead:
      'Este curso arma el control de inventarios en Excel: plantilla, entradas, salidas, kardex y valoración. PEPS y el promedio ponderado quedan explicados con el movimiento del inventario. Al final puedes pasar a la plantilla ADMIX.',
    note:
      'UEPS se estudia para leer un kardex. Para valorar inventario, el curso trabaja PEPS y promedio ponderado. Un Excel de práctica no reemplaza el sistema contable de la empresa.',
    startHref: '/curso-control-de-inventarios-plantillas-en-excel',
    startLabel: 'Empezar por la primera clase',
    groups: [
      {
        id: 'temario',
        title: 'Temario',
        slugs: [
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
        ],
      },
      {
        id: 'admix',
        title: 'Plantilla ADMIX',
        slugs: [
          'descarga-gratis-plantilla-excel-avanzada-control-inventario',
          'uso-plantilla-excel-avanzada-para-control-de-inventario',
          'registro-de-salidas-de-productos-y-devoluciones-en-admix',
        ],
      },
    ],
    related: [
      { href: '/curso-control-de-inventarios-plantillas-en-excel', label: 'Clases del curso en orden' },
      { href: '/plantilla-admix-inventarios-excel-gratis', label: 'Descargar plantilla ADMIX' },
      { href: '/formato-kardex-inventarios-excel-gratis', label: 'Formato de kardex' },
      { href: '/admix', label: 'Qué incluye ADMIX' },
    ],
    faq: [
      {
        question: '¿Cómo llevo un inventario en Excel?',
        answer:
          'Registra cada entrada y cada salida, deja el saldo en el kardex y valora el costo con PEPS o con promedio ponderado. El curso recorre ese orden con la plantilla.',
      },
      {
        question: '¿Puedo descargar una plantilla de inventarios?',
        answer:
          'Sí. El temario usa archivos de práctica y, después, la plantilla ADMIX para existencias, kardex e informe.',
      },
      {
        question: '¿El Excel reemplaza el programa de inventarios?',
        answer:
          'No. Sirve para practicar y para un control pequeño. Si la empresa ya lleva inventarios en un sistema, ese sistema sigue siendo el registro oficial.',
      },
    ],
  },
  [EXCEL_MASTERS_CATEGORY_SLUG]: {
    slug: EXCEL_MASTERS_CATEGORY_SLUG,
    kicker: 'Clases grabadas',
    h1: 'Sesiones en vivo de Excel',
    lead:
      'Estas son las sesiones en vivo de Excel de ConTabilizalo, grabadas para consultarlas cuando quieras. Hay funciones, tablas dinámicas, dashboards, Power Query, Power Pivot y un ejercicio de Power BI.',
    note:
      'Cada clase ya se realizó. La página de cada sesión tiene el video y, cuando el taller lo incluyó, el archivo de práctica.',
    startHref: '/taller-completo-de-excel',
    startLabel: 'Abrir el taller completo de Excel',
    groups: [
      {
        id: 'base',
        title: 'Antes del taller',
        slugs: [
          'clases-en-vivo-excel-masters-pro-contabilizalo-live-01',
          '5-ventajas-de-excel',
          'mitos-sobre-excel',
          'introduccion-al-analisis-y-toma-de-desiciones-con-excel',
          'principales-errores-a-la-hora-de-crear-macros-en-excel',
          'lo-que-necesitamos-para-desarrollar-el-taller-practico-excel',
        ],
      },
      {
        id: 'taller',
        title: 'Taller de tablas dinámicas y dashboards',
        slugs: [
          'taller-practico-clase-1-27-agosto-funciones-tablas-dinamicas-y-mas',
          'clase-2-taller-online-28-agosto-excel-masters-pro',
          'clase-3-excel-masters-pro-en-vivo-clase-29-agosto',
          'clase-4-dashboards-en-excel-vs-dashboard-en-power-bi',
          'taller-completo-de-excel',
        ],
      },
      {
        id: 'herramientas',
        title: 'Power Query, Power Pivot y Power BI',
        slugs: [
          'presentacion-excel-masters-full-stack',
          'clase-2-fundamentos-de-excel-excel-master-full-stack',
          'taller-en-vivo-power-query-excel-online-gratis',
          'clase-en-vivo-como-enviar-correos-masivos-con-word-y-excel',
          'ejercicio-practico-de-tablas-dinamicas-con-power-pivot-de-excel',
          'ejercicio-de-power-bi-contable-paso-a-paso',
          'combinacion-de-macros-con-tablas-dinamicas-de-excel',
          'que-es-xml-y-como-convertir-estos-archivos-a-excel',
          'generacion-de-informes-con-power-pivot-dax-y-funciones-de-cubo',
        ],
      },
    ],
    related: [
      { href: '/categoria/curso-de-excel-avanzado-gratis', label: 'Curso de Excel avanzado' },
      { href: '/como-se-crea-una-tabla-dinamica-en-excel', label: 'Cómo crear una tabla dinámica' },
      { href: '/guias/excel', label: 'Todas las guías de Excel' },
    ],
    faq: [
      {
        question: '¿Qué son las sesiones en vivo de Excel?',
        answer:
          'Son las clases en vivo de ConTabilizalo, grabadas para consultarlas. Cubren tablas dinámicas, dashboards, Power Query, Power Pivot y un ejercicio contable de Power BI.',
      },
      {
        question: '¿Puedo ver las sesiones ahora?',
        answer:
          'Sí. Cada sesión publicada tiene su página, con el video y el archivo cuando el taller lo incluyó.',
      },
      {
        question: '¿Es un curso desde cero?',
        answer:
          'No. Para empezar desde el libro y las primeras fórmulas, usa el curso de Excel desde cero. Estas sesiones asumen que ya trabajas funciones y listas.',
      },
    ],
  },
};

export function getExcelCategoryLanding(slug: string | undefined): ExcelCategoryLanding | undefined {
  if (!slug) return undefined;
  return EXCEL_CATEGORY_LANDINGS[slug];
}
