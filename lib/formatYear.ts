/**
 * Año SEO de formatos/descargas = año civil del servidor (o del build/ISR).
 * No hardcodear. No poner el año en el slug del artículo.
 *
 * En SSG se fija al generar; con `revalidate` en artículos se renueva solo.
 * Contenido normativo (UVT, SMMLV, etc.) sigue requiriendo revisión humana.
 */

const YEAR_RE = /\b20\d{2}\b/;

/** Año civil actual en el runtime (servidor / build). */
export function getFormatYear(): number {
  return new Date().getFullYear();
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
export function withFormatYear(text: string): string {
  const y = String(getFormatYear());
  const t = text.replace(/\s+/g, ' ').trim();
  if (!t) return t;
  if (/versión\s*1\.0|cl[aá]sica|hist[oó]ric/i.test(t)) return t;
  if (t.includes(y)) return t;
  const withoutOld = t.replace(YEAR_RE, '').replace(/\s+/g, ' ').trim();
  return `${withoutOld} ${y}`;
}

/** Token de búsqueda / keywords. */
export function formatYearSearchToken(): string {
  return String(getFormatYear());
}

/**
 * Actualiza la línea «Actualizado para 20xx…» en HTML de artículos descargas.
 * Si no existe, no inserta (el artículo maduro ya la trae).
 */
export function refreshUpdatedForYearHtml(html: string): string {
  const y = getFormatYear();
  return html.replace(
    /(<p><em>Actualizado para )\d{4}(\.[^<]*<\/em><\/p>)/gi,
    `$1${y}$2`
  );
}
