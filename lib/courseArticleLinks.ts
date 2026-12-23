import { COURSES_LANDING_PATH, coursePath } from '@/lib/udemyCourses';

const ARTICLE_COURSE: Record<string, string> = {
  'curso-de-contabilidad-gratis': 'contabilidad-excel-macros',
  'curso-de-contabilidad-gratis-en-colombia': 'contabilidad-excel-macros',
  'metodologia-curso-de-contabilidad-gratis-en-colombia': 'contabilidad-excel-macros',
  'que-es-la-contabilidad': 'contabilidad-excel-macros',
  'como-crear-un-macro-en-excel-grabadora-de-macros': 'grabadora-macros-excel',
  'que-es-la-grabadora-de-macros-y-seguridad': 'grabadora-macros-excel',
  'grabadora-de-macros-y-seguridad-de-macros': 'grabadora-macros-excel',
  'clase-2-ejemplo-de-una-macro-en-excel': 'grabadora-macros-excel',
  'como-crear-una-macro-paso-a-paso-en-excel-video': 'macros-vba-excel',
  'clase-3-ejecucion-de-macros-paso-a-paso-y-vba': 'macros-vba-excel',
  'codigo-visual-basic-en-las-macros-de-excel': 'macros-vba-excel',
  'crear-funciones-personalizadas-en-excel-con-vba': 'macros-vba-excel',
  'excel-macros-relax-curso-gratuito-de-macros-de-excel-online': 'macros-vba-excel',
  'ejercicio-practico-de-tablas-dinamicas-con-power-pivot-de-excel': 'power-pivot-dax-gratis',
  'generacion-de-informes-con-power-pivot-dax-y-funciones-de-cubo': 'power-pivot-dax-gratis',
  'taller-en-vivo-power-query-excel-online-gratis': 'excel-power-query-power-pivot',
  'taller-completo-de-excel': 'excel-power-query-power-pivot',
  'clase-4-dashboards-en-excel-vs-dashboard-en-power-bi': 'excel-power-query-power-pivot',
  'curso-de-excel-gratis': COURSES_LANDING_PATH,
};

export function courseHrefForArticle(slug: string): string | null {
  const target = ARTICLE_COURSE[slug];
  if (!target) return null;
  return target.startsWith('/') ? target : coursePath(target);
}
