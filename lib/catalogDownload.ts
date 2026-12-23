import type { DownloadVersionOption } from '@/components/DownloadButton';
import {
  DOWNLOADS_CATALOG,
  findCatalogEntryByFileUrl,
  findCatalogEntryByPostSlug,
  type DownloadCatalogEntry,
} from '@/lib/downloadsCatalog';
import { withFormatYear } from '@/lib/formatYear';
import type { DownloadableFile } from '@/lib/sanity';

export function findCatalogEntryById(
  id: string | undefined | null
): DownloadCatalogEntry | undefined {
  if (!id) return undefined;
  return DOWNLOADS_CATALOG.find((e) => e.id === id);
}

export interface ResolvedDownload {
  key: string;
  title: string;
  linkTitle: string;
  fileUrl: string;
  fileType: string;
  versions?: DownloadVersionOption[];
}

function versionsFromCatalog(
  entry: DownloadCatalogEntry,
  title: string
): DownloadVersionOption[] | undefined {
  if (!entry.versions?.length) return undefined;
  return entry.versions.map((v) => ({
    id: v.id,
    version: v.version,
    label: v.label,
    description: v.description,
    fileUrl: v.fileUrl,
    title,
    linkTitle: v.linkTitle ? withFormatYear(v.linkTitle) : v.linkTitle,
    fileType: v.fileType || 'excel',
    recommended: v.recommended,
    badge: v.badge,
  }));
}

/** Resuelve descargas de un artículo: archivos CMS + catálogo (slug legacy incluido). */
export function resolvePostDownloads(
  postSlug: string | undefined,
  files?: DownloadableFile[] | null
): ResolvedDownload[] {
  const catalogBySlug = findCatalogEntryByPostSlug(postSlug);
  const list = Array.isArray(files) ? files : [];

  const visible = list.filter((file) => {
    if (postSlug !== 'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso') {
      return true;
    }
    return !/2014/.test(file.title || '');
  });

  if (visible.length > 0) {
    return visible.map((file, i) => {
      const catalog = findCatalogEntryByFileUrl(file.fileUrl) || catalogBySlug;
      const title = catalog?.label || file.title;
      const linkTitle = withFormatYear(
        catalog?.linkTitle || `Descarga gratis ${title}`
      );
      return {
        key: file._key || `f-${i}`,
        title,
        linkTitle,
        fileUrl: file.fileUrl,
        fileType: file.fileType,
        versions: catalog ? versionsFromCatalog(catalog, title) : undefined,
      };
    });
  }

  if (catalogBySlug) {
    const title = catalogBySlug.label;
    return [
      {
        key: catalogBySlug.id,
        title,
        linkTitle: withFormatYear(catalogBySlug.linkTitle),
        fileUrl: catalogBySlug.fileUrl,
        fileType: catalogBySlug.versions?.[0]?.fileType || 'excel',
        versions: versionsFromCatalog(catalogBySlug, title),
      },
    ];
  }

  return [];
}

/** Una o varias entradas del catálogo (páginas pocket / CTAs). */
export function resolveCatalogDownloads(
  catalogIds: string[]
): ResolvedDownload[] {
  const out: ResolvedDownload[] = [];
  for (const id of catalogIds) {
    const entry = findCatalogEntryById(id);
    if (!entry) continue;
    const title = entry.label;
    out.push({
      key: entry.id,
      title,
      linkTitle: withFormatYear(entry.linkTitle),
      fileUrl: entry.fileUrl,
      fileType: entry.versions?.[0]?.fileType || 'excel',
      versions: versionsFromCatalog(entry, title),
    });
  }
  return out;
}
