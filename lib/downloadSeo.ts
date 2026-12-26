import type { DownloadResource } from './sanity';
import { findCatalogEntryByFileUrl, type DownloadCatalogEntry } from './downloadsCatalog';
import { formatYearSearchToken, getFormatYear, withFormatYear } from './formatYear';

export interface DownloadSeoMeta {
  /** Título visible en la tarjeta (claro y comercial). */
  label: string;
  /** title/aria-label del enlace: intención de búsqueda. */
  linkTitle: string;
  /** Texto extra para el buscador (sinónimos). */
  search?: string;
}

function fromCatalog(entry: DownloadCatalogEntry): DownloadSeoMeta {
  return {
    label: entry.label,
    linkTitle: withFormatYear(entry.linkTitle, entry.postSlug),
    search: [entry.search, formatYearSearchToken(entry.postSlug)].filter(Boolean).join(' '),
  };
}

function formatFallback(file: DownloadResource): DownloadSeoMeta {
  const raw = file.title?.trim() || file.postTitle?.trim() || 'Plantilla';
  const clean = raw
    .replace(/^(ejemplo|descargar|archivo)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (file.fileType === 'excel' || file.fileType === 'zip') {
    const label = /excel|formato|plantilla|macro/i.test(clean)
      ? clean
      : `Formato Excel ${clean}`;
    return {
      label,
      linkTitle: withFormatYear(
        `Descarga gratis ${label.toLowerCase().includes('excel') ? label : `${label} en Excel`}`
      ),
      search: `${clean} ${getFormatYear()}`,
    };
  }
  return {
    label: clean,
    linkTitle: withFormatYear(`Descarga gratis ${clean}`),
    search: `${clean} ${getFormatYear()}`,
  };
}

/** Metadatos SEO/UI: vienen de la tabla DOWNLOADS_CATALOG. */
export function getDownloadSeo(file: DownloadResource): DownloadSeoMeta {
  const entry = findCatalogEntryByFileUrl(file.fileUrl);
  return entry ? fromCatalog(entry) : formatFallback(file);
}

/** Título visible en listados de descarga. */
export function seoDownloadTitle(file: DownloadResource): string {
  return getDownloadSeo(file).label;
}

/** title del enlace de descarga (intención SEO). */
export function seoDownloadLinkTitle(file: DownloadResource): string {
  return getDownloadSeo(file).linkTitle;
}

/** Haystack normalizado para el buscador. */
export function downloadSearchHaystack(file: DownloadResource): string {
  const seo = getDownloadSeo(file);
  const entry = findCatalogEntryByFileUrl(file.fileUrl);
  const versionText =
    entry?.versions
      ?.map((v) => [v.version, v.label, v.description, v.linkTitle, v.badge].filter(Boolean).join(' '))
      .join(' ') || '';
  return [
    seo.label,
    seo.linkTitle,
    seo.search,
    formatYearSearchToken(),
    versionText,
    file.title,
    file.postTitle,
    file.categoryTitle,
    file.categorySlug,
    file.fileType,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
