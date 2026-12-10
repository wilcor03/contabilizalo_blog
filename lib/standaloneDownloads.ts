import type { DownloadResource } from './sanity';
import {
  catalogFileUrlSet,
  DOWNLOADS_CATALOG,
  findCatalogEntryByFileUrl,
  type DownloadCatalogEntry,
} from './downloadsCatalog';

/**
 * ¿El archivo está en la tabla de control de /descargas?
 */
export function isStandaloneDownload(file: DownloadResource): boolean {
  return Boolean(findCatalogEntryByFileUrl(file.fileUrl));
}

/** Recurso sintético desde el catálogo (archivos en `public/downloads/`). */
export function downloadResourceFromCatalog(entry: DownloadCatalogEntry): DownloadResource {
  const primaryType =
    entry.versions?.find((v) => v.fileUrl === entry.fileUrl)?.fileType ||
    entry.versions?.[0]?.fileType;
  const lower = entry.fileUrl.toLowerCase();
  const fileType =
    primaryType ||
    (lower.endsWith('.zip')
      ? 'zip'
      : lower.endsWith('.pdf')
        ? 'pdf'
        : lower.endsWith('.docx') || lower.endsWith('.doc')
          ? 'word'
          : lower.endsWith('.txt')
            ? 'txt'
            : 'excel');

  return {
    key: `catalog-${entry.id}`,
    title: entry.label,
    fileUrl: entry.fileUrl,
    fileType,
    postTitle: entry.articleTitle || entry.label,
    postSlug: entry.postSlug,
    categorySlug: 'descargas',
    categoryTitle: 'Descargas',
  };
}

/**
 * Filtra recursos según DOWNLOADS_CATALOG (artículo + archivo exacto).
 * Orden = catálogo. Si Sanity aún no tiene el `downloadableFiles` pero el
 * archivo vive en `/downloads/` (repo), se usa fallback del catálogo.
 */
export function filterStandaloneDownloads(resources: DownloadResource[]): DownloadResource[] {
  const byUrl = new Map<string, DownloadResource>();
  for (const r of resources) {
    if (!r?.fileUrl) continue;
    const key = r.fileUrl.trim().replace(/\/+$/, '');
    if (!byUrl.has(key)) byUrl.set(key, r);
  }

  const allowed = catalogFileUrlSet();
  const out: DownloadResource[] = [];

  for (const entry of DOWNLOADS_CATALOG) {
    const key = entry.fileUrl.replace(/\/+$/, '');
    if (!allowed.has(key)) continue;
    const hit = byUrl.get(key);
    const fallback =
      !hit && key.startsWith('/downloads/') ? downloadResourceFromCatalog(entry) : null;
    const base = hit || fallback;
    if (!base) continue;
    out.push({
      ...base,
      key: `catalog-${entry.id}`,
      postSlug: entry.postSlug || base.postSlug,
      postTitle: entry.articleTitle || base.postTitle,
    });
  }

  return out;
}
