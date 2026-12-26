import {
  EXCEL_AVANZADO_CATEGORY_SLUG,
  EXCEL_BASICO_CATEGORY_SLUG,
  EXCEL_MACROS_CATEGORY_SLUG,
  INVENTARIOS_EXCEL_CATEGORY_SLUG,
} from '@/lib/excelCourses';

export interface ExcelClassCourseLink {
  href: string;
  label: string;
  title: string;
}

const BASICO: ExcelClassCourseLink = {
  href: `/categoria/${EXCEL_BASICO_CATEGORY_SLUG}`,
  label: 'curso de Excel gratis desde cero',
  title: 'Curso de Excel gratis desde cero',
};

const AVANZADO: ExcelClassCourseLink = {
  href: `/categoria/${EXCEL_AVANZADO_CATEGORY_SLUG}`,
  label: 'curso de Excel avanzado',
  title: 'Curso de Excel avanzado gratis',
};

const MACROS: ExcelClassCourseLink = {
  href: `/categoria/${EXCEL_MACROS_CATEGORY_SLUG}`,
  label: 'curso de macros en Excel',
  title: 'Curso de macros en Excel gratis',
};

const INVENTARIOS: ExcelClassCourseLink = {
  href: `/categoria/${INVENTARIOS_EXCEL_CATEGORY_SLUG}`,
  label: 'curso de inventarios en Excel',
  title: 'Curso de inventarios en Excel',
};

/** Clases grabadas y artículos de esas sesiones. El curso vigente, no la promoción antigua. */
const SLUG_COURSE: Record<string, ExcelClassCourseLink> = {
  'curso-de-excel-gratis': BASICO,
  'clase-2-fundamentos-de-excel-excel-master-full-stack': BASICO,
  'introduccion-al-analisis-y-toma-de-desiciones-con-excel': BASICO,
  'mitos-sobre-excel': BASICO,
  '5-ventajas-de-excel': BASICO,
  'que-es-xml-y-como-convertir-estos-archivos-a-excel': AVANZADO,
  'combinacion-de-macros-con-tablas-dinamicas-de-excel': MACROS,
  'ejercicio-practico-de-tablas-dinamicas-con-power-pivot-de-excel': AVANZADO,
  'ejemplo-del-libro-de-macros-personal-de-excel': MACROS,
  'presentacion-excel-masters-full-stack': AVANZADO,
  'codigo-visual-basic-en-las-macros-de-excel': MACROS,
  'vivo-2-creacion-de-nuestra-primera-macro-en-excel': MACROS,
  'grabadora-de-macros-y-seguridad-de-macros': MACROS,
  'lo-que-necesitamos-para-desarrollar-el-taller-practico-excel': AVANZADO,
  'principales-errores-a-la-hora-de-crear-macros-en-excel': MACROS,
  'curso-rapido-de-formulas-y-macros-de-excel-clases-en-vivo-youtube': AVANZADO,
  'generacion-de-informes-con-power-pivot-dax-y-funciones-de-cubo': AVANZADO,
  'cuentas-por-pagar-y-por-cobrar-en-excel': AVANZADO,
  'unir-archivos-excel-txt-access-power-query': AVANZADO,
  'taller-completo-de-excel': AVANZADO,
  'taller-en-vivo-power-query-excel-online-gratis': AVANZADO,
  'clase-4-dashboards-en-excel-vs-dashboard-en-power-bi': AVANZADO,
  'menu-personalizado-en-excel-con-vba-ventana-flotante': MACROS,
  'macro-para-renombrar-archivos-e-imagenes-con-excel': MACROS,
  'unificar-varias-hojas-de-excel-en-una-sola': MACROS,
};

const PROMO_HREF =
  /academy\.contabilizalo\.com|go\.hotmart\.com|contabilizalo\.com\/promo\/|\/promo\/curso-excel/i;

export function excelClassCourseForSlug(slug: string | undefined): ExcelClassCourseLink | undefined {
  if (!slug) return undefined;
  return SLUG_COURSE[slug];
}

export function excelCourseHubForCategory(
  categorySlug: string | undefined
): ExcelClassCourseLink | undefined {
  if (categorySlug === EXCEL_BASICO_CATEGORY_SLUG) return BASICO;
  if (categorySlug === EXCEL_AVANZADO_CATEGORY_SLUG) return AVANZADO;
  if (categorySlug === EXCEL_MACROS_CATEGORY_SLUG) return MACROS;
  if (categorySlug === INVENTARIOS_EXCEL_CATEGORY_SLUG) return INVENTARIOS;
  if (categorySlug === 'envivo-excel-masters-pro-01') return AVANZADO;
  return undefined;
}

function courseParagraph(course: ExcelClassCourseLink): string {
  return `<p>El curso que sigue vigente es el <a href="${course.href}">${course.label}</a>.</p>`;
}

function rewritePromoAnchors(html: string, course: ExcelClassCourseLink): string {
  return html.replace(/<a\b([^>]*?)href=(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi, (full, pre, quote, href, post) => {
    if (!PROMO_HREF.test(href)) return full;
    return `<a${pre}href=${quote}${course.href}${quote}${post}>Ver el ${course.label}</a>`;
  });
}

/** Quita enlaces de promociones vencidas y deja el curso actual del blog. */
export function withExcelClassCourseLinks(slug: string, bodyHtml: string | undefined): string {
  const course = excelClassCourseForSlug(slug) ?? guessCourseFromPromo(bodyHtml);
  let body = bodyHtml || '';
  if (!course) return body;

  body = rewritePromoAnchors(body, course);
  body = body
    .replace(/ACCEDER A LA PROMO DE LA CONTABILIZALO ACADEMY/gi, `Ver el ${course.label}`)
    .replace(/QUIERO EXCEL MASTERS PRO FULL(?:\s*&gt;&gt;)?/gi, `Ver el ${course.label}`)
    .replace(/Quiero la versión PRO/gi, `Ver el ${course.label}`)
    .replace(/INSCRIBETE A NUESTROS CURSOS COMPLETOS ONLINE:?/gi, 'Cursos vigentes en el blog')
    .replace(/Ver cursos disponibles y membresías/gi, `Ver el ${course.label}`);

  if (!body.includes(course.href)) {
    body = `${body}\n${courseParagraph(course)}`;
  }
  return body;
}

function guessCourseFromPromo(bodyHtml: string | undefined): ExcelClassCourseLink | undefined {
  const body = bodyHtml || '';
  if (!PROMO_HREF.test(body) && !/CONTABILIZALO ACADEMY|EXCEL MASTERS PRO FULL/i.test(body)) {
    return undefined;
  }
  if (/macro|vba|hotmart/i.test(body)) return MACROS;
  return AVANZADO;
}
