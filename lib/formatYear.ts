/**
 * Año SEO de formatos/descargas = año civil del servidor (o del build/ISR).
 * No hardcodear. No poner el año en el slug del artículo.
 *
 * En SSG se fija al generar. El HTML queda en caché: el 1 de enero hay que refrescar esas páginas.
 * Contenido normativo (UVT, SMMLV, etc.) sigue requiriendo revisión humana.
 */

const YEAR_RE = /\b20\d{2}\b/;

/**
 * Artículos nuevos que salen en diciembre ya apuntan al año siguiente.
 * El resto del hub sigue el año civil hasta el 1 de enero.
 */
const EARLY_FORMAT_YEAR: Record<string, number> = {
  'formato-libro-diario-excel-gratis': 2027,
  'formato-libro-mayor-excel-gratis': 2027,
  'formato-colilla-de-pago-nomina-excel': 2027,
  'formato-contrato-laboral-word': 2027,
  'formato-contrato-trabajador-independiente-word': 2027,
  'tabla-renta-personas-excel': 2027,
  'formato-iva-licores-excel': 2027,
  'tabla-retencion-en-la-fuente-excel': 2027,
  'lista-impuesto-patrimonio-excel': 2027,
  'lista-seguridad-social-contratistas-excel': 2027,
  'lista-normalizacion-tributaria-excel': 2027,
  'lista-cierre-proceso-dian-excel': 2027,
};

/** Artículos cuyo año SEO no debe adelantarse. Vacío: la retención ya apunta a 2027. */
const HELD_FORMAT_YEAR: Record<string, number> = {};

/** Año civil actual en el runtime (servidor / build). */
export function getFormatYear(slug?: string | null): number {
  const current = new Date().getFullYear();
  const held = slug ? HELD_FORMAT_YEAR[slug] : undefined;
  if (held && current > held) return held;
  const early = slug ? EARLY_FORMAT_YEAR[slug] : undefined;
  if (early && early > current) return early;
  return current;
}

/**
 * @deprecated Preferir getFormatYear() — se mantiene como alias leído al importar el módulo.
 * En código nuevo llama getFormatYear() en el momento de uso.
 */
export const FORMAT_YEAR = getFormatYear();

/** ¿El texto ya menciona un año 20xx? */
export function hasYearToken(text: string): boolean {
  return YEAR_RE.test(text);
}

/**
 * Añade o sustituye el año vigente en CTAs / títulos SEO de descarga.
 * No toca CTAs de versión histórica (v1 / clásica).
 */
export function withFormatYear(text: string, slug?: string | null): string {
  const calendar = new Date().getFullYear();
  const target = getFormatYear(slug);
  const y = String(target);
  const t = text.replace(/\s+/g, ' ').trim();
  if (!t) return t;
  if (/versión\s*1\.0|cl[aá]sica|hist[oó]ric/i.test(t)) return t;

  const mentioned = t.match(YEAR_RE);
  const mentionedYear = mentioned ? Number(mentioned[0]) : null;
  // El botón vuelve a pasar el texto sin slug: si ya trae 2027, no lo baje a 2026.
  if (mentionedYear && mentionedYear > calendar && (!slug || mentionedYear === target)) {
    return t;
  }

  if (t.includes(y)) return t;
  const withoutOld = t.replace(YEAR_RE, '').replace(/\s+/g, ' ').trim();
  return `${withoutOld} ${y}`;
}

/** Token de búsqueda / keywords. */
export function formatYearSearchToken(slug?: string | null): string {
  return String(getFormatYear(slug));
}

/**
 * Actualiza la línea «Actualizado para 20xx…» en HTML de artículos descargas.
 * Si no existe, no inserta (el artículo maduro ya la trae).
 */
export function refreshUpdatedForYearHtml(html: string, slug?: string | null): string {
  const y = getFormatYear(slug);
  return html.replace(
    /(<p><em>Actualizado para )\d{4}(\.[^<]*<\/em><\/p>)/gi,
    `$1${y}$2`
  );
}
