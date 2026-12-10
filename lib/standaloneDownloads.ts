import type { DownloadResource } from './sanity';
import {
  catalogFileUrlSet,
  DOWNLOADS_CATALOG,
  findCatalogEntryByFileUrl,
} from './downloadsCatalog';

/**
 * ¿El archivo está en la tabla de control de /descargas?
 */
export function isStandaloneDownload(file: DownloadResource): boolean {
  return Boolean(findCatalogEntryByFileUrl(file.fileUrl));
}

/**
 * Filtra recursos según DOWNLOADS_CATALOG (artículo + archivo exacto).
 * El orden sigue el catálogo; solo incluye filas con archivo encontrado en CMS/local.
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
    if (!hit) continue;
    // Clave estable por fila de catálogo (un post puede tener varios archivos)
    out.push({
      ...hit,
      key: `catalog-${entry.id}`,
      // Asegura el slug/título del artículo declarado en la tabla
      postSlug: entry.postSlug || hit.postSlug,
      postTitle: entry.articleTitle || hit.postTitle,
    });
  }

  return out;
}
