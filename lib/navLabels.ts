import { INFORMACION_UTIL_CATEGORY_SLUG } from './consultasNav';
import { DESCARGAS_CATEGORY_SLUG } from './downloadCategory';

export { DESCARGAS_CATEGORY_SLUG };

/** Forma mínima de categoría para etiquetas/navegación (evita arrastrar Sanity al cliente). */
export interface NavCategory {
  _id: string;
  title: string;
  slug?: { current?: string } | null;
}

/** Slug de la categoría hub de Excel básico. */
export const EXCEL_BASICO_SLUG = 'curso-de-excel-gratis';

/** Categoría plantilla / curso ADMIX (inventarios). */
export const INVENTARIOS_EXCEL_SLUG = 'curso-control-inventarios-en-excel';

/** Etiquetas cortas para menú y UI (no cambian el título en Sanity/CMS). */
const NAV_LABEL_BY_SLUG: Record<string, string> = {
  'curso-de-excel-gratis': 'Aprende Excel',
  'curso-de-excel-avanzado-gratis': 'Excel avanzado',
  'guias-de-excel': 'Guías de Excel',
  'excel-macros-relax-online': 'Macros básicas de Excel',
  'curso-control-inventarios-en-excel': 'Inventarios en Excel',
  'contabilidad-basica': 'Contabilidad, Excel y Tributaria',
  'curso-contabilidad-avanzada-gratis-colombia': 'Contabilidad, Excel y Tributaria',
  'envivo-excel-masters-pro-01': 'Sesiones en vivo',
  [DESCARGAS_CATEGORY_SLUG]: 'Descargas',
  [INFORMACION_UTIL_CATEGORY_SLUG]: 'Información útil',
};

/** Grupos del menú principal (desplegables). */
export const EXCEL_NAV_LINKS = [
  {
    href: '/guias/excel',
    title: 'Excel',
    description: 'Cursos, guías de funciones, macros y plantillas.',
  },
  {
    href: '/categoria/curso-control-inventarios-en-excel',
    title: 'Inventarios en Excel',
    description: 'Kardex, entradas, salidas y valoración del inventario.',
  },
] as const;

export const NAV_GROUPS = [
  {
    id: 'excel',
    label: 'Excel',
    slugs: [],
  },
  {
    id: 'contabilidad',
    label: 'Contabilidad',
    slugs: [
      'contabilidad-basica',
      'niif-para-pymes',
      'curso-nomina-y-laboral-gratis-en-video-online',
    ],
  },
] as const;

/** No listar en «Más» (ya están en Descargas o menú Consultas). */
const HIDE_FROM_MORE = new Set([
  DESCARGAS_CATEGORY_SLUG,
  INFORMACION_UTIL_CATEGORY_SLUG,
  'guias-contabilidad',
  'curso-contabilidad-avanzada-gratis-colombia',
]);

export function categoryNavLabel(category: Pick<NavCategory, 'title' | 'slug'>): string {
  const slug = category.slug?.current;
  if (slug && NAV_LABEL_BY_SLUG[slug]) return NAV_LABEL_BY_SLUG[slug];
  return category.title?.trim() || 'Categoría';
}

export function categoryNavLabelBySlug(slug: string | undefined, fallbackTitle: string): string {
  if (slug && NAV_LABEL_BY_SLUG[slug]) return NAV_LABEL_BY_SLUG[slug];
  return fallbackTitle;
}

export function splitCategoriesForNav(categories?: NavCategory[] | null): {
  groups: { id: string; label: string; items: NavCategory[] }[];
  more: NavCategory[];
} {
  const list = Array.isArray(categories)
    ? categories.filter(
        (c) =>
          c &&
          c.slug?.current !== 'guias-contabilidad' &&
          c.slug?.current !== 'curso-contabilidad-avanzada-gratis-colombia'
      )
    : [];
  const bySlug = new Map(
    list.filter((c) => c.slug?.current).map((c) => [c.slug!.current as string, c])
  );
  const used = new Set<string>();
  const defs = Array.isArray(NAV_GROUPS) ? NAV_GROUPS : [];

  const groups = defs
    .map((g) => {
      const slugs: string[] = Array.isArray(g?.slugs) ? [...g.slugs] : [];
      const items = slugs
        .map((slug: string) => bySlug.get(slug))
        .filter((c): c is NavCategory => Boolean(c));
      items.forEach((c: NavCategory) => {
        if (c.slug?.current) used.add(c.slug.current);
      });
      return { id: g.id, label: g.label, items };
    })
    .filter((g) => g.items.length > 0);

  return { groups, more: [] as NavCategory[] };
}

/** Blurbs cortos para el desplegable del header (por slug de categoría). */
export const NAV_ITEM_BLURB_BY_SLUG: Record<string, string> = {
  'curso-de-excel-gratis': 'Curso gratis desde cero, con videos y práctica.',
  'curso-de-excel-avanzado-gratis': 'Tablas dinámicas, funciones y casos reales.',
  'guias-de-excel': 'Funciones, búsquedas y macros para una tarea concreta.',
  'excel-macros-relax-online': 'Automatiza tareas repetitivas con VBA paso a paso.',
  'curso-control-inventarios-en-excel': 'Kardex, stock y plantilla ADMIX con videos.',
  'envivo-excel-masters-pro-01': 'Clases grabadas de Excel: tablas dinámicas y Power Query.',
  'contabilidad-basica': 'Guías de contabilidad, Excel y tributaria, con ejemplo y formato.',
  'niif-para-pymes': 'NIIF para pymes explicadas con claridad.',
  'curso-nomina-y-laboral-gratis-en-video-online': 'Guías de nómina, prestaciones y retención laboral.',
  emprendimiento: 'Crear empresa, RUES y guías prácticas.',
  'publicaciones-contabilizalo': 'Noticias y tablas tributarias actualizadas.',
  promociones: 'Ofertas y recursos especiales Contabilizalo.',
  [INFORMACION_UTIL_CATEGORY_SLUG]:
    'TRM, salario mínimo, renta y retención — consultas rápidas.',
};

export function categoryNavBlurb(category: Pick<NavCategory, 'slug'>): string | undefined {
  const slug = category.slug?.current;
  return slug ? NAV_ITEM_BLURB_BY_SLUG[slug] : undefined;
}

/** Banners promocionales dentro de la categoría Aprende Excel. */
export const EXCEL_HUB_BANNERS = [
  {
    slug: 'curso-de-excel-avanzado-gratis',
    title: 'Excel avanzado',
    description: 'Herramientas intermedias y avanzadas, con ejemplos descargables y videos prácticos.',
    accent: 'from-sky-600 to-brand-800',
  },
  {
    slug: 'excel-macros-relax-online',
    title: 'Macros básicas de Excel',
    description: 'Automatiza tareas repetitivas con macros explicadas paso a paso.',
    accent: 'from-violet-600 to-indigo-800',
  },
  {
    slug: INVENTARIOS_EXCEL_SLUG,
    title: 'Inventarios en Excel',
    description: 'Control de inventarios con plantilla ADMIX y videos del temario.',
    accent: 'from-emerald-600 to-teal-800',
  },
] as const;

export const ADMIX_FEATURED = {
  brand: 'ADMIX',
  seoTitle: 'Plantilla Excel ADMIX control de inventarios',
  description:
    'ADMIX FREE 2.0.0: existencias, kardex e informes confiables (promedio ponderado). Descarga gratis; PRO con CxC/CxP próximamente.',
  categorySlug: INVENTARIOS_EXCEL_SLUG,
  downloadPostSlug: 'plantilla-admix-inventarios-excel-gratis',
  landingPath: '/admix',
} as const;
