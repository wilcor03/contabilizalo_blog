import type { DownloadVersionOption } from '@/components/DownloadButton';
import {
  DOWNLOADS_CATALOG,
  findCatalogEntryByFileUrl,
  findCatalogEntryByPostSlug,
  type DownloadCatalogEntry,
} from '@/lib/downloadsCatalog';
import { withFormatYear } from '@/lib/formatYear';
import type { DownloadableFile } from '@/lib/sanity';
import { hidePublicArticleDownload } from '@/lib/courseWorkshopDownloads';

export function findCatalogEntryById(
  id: string | undefined | null
): DownloadCatalogEntry | undefined {
  if (!id) return undefined;
  return DOWNLOADS_CATALOG.find((e) => e.id === id);
}

export interface CourseClassFile {
  title: string;
  linkTitle: string;
  fileUrl: string;
  fileType: string;
}

export interface ResolvedDownload {
  key: string;
  title: string;
  linkTitle: string;
  fileUrl: string;
  fileType: string;
  versions?: DownloadVersionOption[];
  /** Archivo original de la clase, cuando el botón principal ofrece el formato actual. */
  courseFile?: CourseClassFile;
}

function classicCatalogVersion(entry: DownloadCatalogEntry) {
  return entry.versions?.find((version) => {
    const ver = Number.parseFloat(version.version);
    return !version.recommended && (!Number.isFinite(ver) || ver < 2);
  });
}

function hasNewerCatalogVersion(entry: DownloadCatalogEntry): boolean {
  return Boolean(
    entry.versions?.some((version) => {
      const ver = Number.parseFloat(version.version);
      return Boolean(version.recommended) || (Number.isFinite(ver) && ver >= 2);
    })
  );
}

function courseClassFile(
  file: DownloadableFile,
  entry: DownloadCatalogEntry
): CourseClassFile | undefined {
  const classic = classicCatalogVersion(entry);
  if (!classic || !hasNewerCatalogVersion(entry)) return undefined;
  if ((file.fileUrl || '').trim() !== classic.fileUrl.trim()) return undefined;
  const title = (file.title || 'Archivo de la clase').replace(/\s*\(histórico\)\s*$/i, '').trim();
  return {
    title: title || 'Archivo de la clase',
    linkTitle: 'Descarga el archivo de la clase versión 1.0',
    fileUrl: file.fileUrl,
    fileType: file.fileType || classic.fileType || 'excel',
  };
}

function versionsForCourseLesson(
  versions: DownloadVersionOption[] | undefined
): DownloadVersionOption[] | undefined {
  if (!versions?.length) return versions;
  return versions.map((version) => {
    const ver = Number.parseFloat(version.version);
    const classic = !version.recommended && (!Number.isFinite(ver) || ver < 2);
    if (!classic) return version;
    return {
      ...version,
      label: 'Archivo de la clase',
      description: 'Este es el archivo que usa el video de esta clase.',
    };
  });
}

function versionsFromCatalog(
  entry: DownloadCatalogEntry,
  title: string,
  slug?: string | null
): DownloadVersionOption[] | undefined {
  if (!entry.versions?.length) return undefined;
  return entry.versions.map((v) => ({
    id: v.id,
    version: v.version,
    label: v.label,
    description: v.description,
    fileUrl: v.fileUrl,
    title,
    linkTitle: v.linkTitle ? withFormatYear(v.linkTitle, slug) : v.linkTitle,
    fileType: v.fileType || 'excel',
    recommended: v.recommended,
    badge: v.badge,
  }));
}

/** Resuelve descargas de un artículo: archivos CMS + catálogo (slug legacy incluido). */
export function resolvePostDownloads(
  postSlug: string | undefined,
  files?: DownloadableFile[] | null,
  options?: { courseLesson?: boolean; forPublicArticle?: boolean }
): ResolvedDownload[] {
  const catalogBySlug = findCatalogEntryByPostSlug(postSlug);
  const list = Array.isArray(files) ? files : [];

  const visible = list.filter((file) => {
    if (
      postSlug === 'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso' &&
      /2014/.test(file.title || '')
    ) {
      return false;
    }
    if (options?.forPublicArticle && hidePublicArticleDownload(postSlug, file.fileUrl)) {
      return false;
    }
    return true;
  });

  if (visible.length > 0) {
    return visible.map((file, i) => {
      const historicalFile = /hist[oó]ric/i.test(file.title || '');
      const catalog =
        findCatalogEntryByFileUrl(file.fileUrl) ||
        (historicalFile || options?.courseLesson ? undefined : catalogBySlug);
      const title = catalog?.label || file.title;
      const yearSlug = catalog?.postSlug || postSlug;
      const linkTitle = withFormatYear(
        catalog?.linkTitle || `Descarga gratis ${title}`,
        yearSlug
      );
      const versions = catalog ? versionsFromCatalog(catalog, title, yearSlug) : undefined;
      const classFile =
        options?.courseLesson && catalog ? courseClassFile(file, catalog) : undefined;
      return {
        key: file._key || `f-${i}`,
        title,
        linkTitle,
        fileUrl: file.fileUrl,
        fileType: file.fileType,
        versions: classFile ? versionsForCourseLesson(versions) : versions,
        courseFile: classFile,
      };
    });
  }

  if (catalogBySlug) {
    const title = catalogBySlug.label;
    return [
      {
        key: catalogBySlug.id,
        title,
        linkTitle: withFormatYear(catalogBySlug.linkTitle, catalogBySlug.postSlug),
        fileUrl: catalogBySlug.fileUrl,
        fileType: catalogBySlug.versions?.[0]?.fileType || 'excel',
        versions: versionsFromCatalog(catalogBySlug, title, catalogBySlug.postSlug),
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
      linkTitle: withFormatYear(entry.linkTitle, entry.postSlug),
      fileUrl: entry.fileUrl,
      fileType: entry.versions?.[0]?.fileType || 'excel',
      versions: versionsFromCatalog(entry, title, entry.postSlug),
    });
  }
  return out;
}
