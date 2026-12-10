/**
 * Enlaces del menú «Consultas» / Información útil (pocket + guías).
 * Independiente del CMS para que funcione en el deploy aunque Sanity aún no tenga la categoría.
 */

export interface ConsultasNavLink {
  href: string;
  title: string;
  description: string;
}

/** Slug de la categoría CMS/local para artículos de esta sección. */
export const INFORMACION_UTIL_CATEGORY_SLUG = 'informacion-util';

export const CONSULTAS_NAV_LINKS: readonly ConsultasNavLink[] = [
  {
    href: '/consultas',
    title: 'Todas las consultas',
    description: 'Índice de herramientas e indicadores.',
  },
  {
    href: '/trm-dolar-hoy',
    title: 'TRM Colombia hoy',
    description: 'Tasa oficial COP/USD y tendencia.',
  },
  {
    href: '/salario-minimo-colombia',
    title: 'Salario mínimo y aportes',
    description: 'SMMLV, auxilio, salud, pensión y provisiones.',
  },
  {
    href: '/quien-declara-renta-colombia',
    title: 'Quién declara renta 2026 / 2027',
    description: 'Topes en UVT para personas naturales y empresas.',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en la fuente',
    description: 'Descarga Excel actualizada (UVT y tarifas).',
  },
  {
    href: `/categoria/${INFORMACION_UTIL_CATEGORY_SLUG}`,
    title: 'Más información útil',
    description: 'Artículos de la categoría.',
  },
] as const;
