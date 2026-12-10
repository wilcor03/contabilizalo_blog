import { resolveMediaUrl } from '@/lib/mediaUrl';
import { buildContabilizaloDownloadFilename } from '@/lib/downloadFileName';

/**
 * Href listo para <a> / fetch.
 * - /downloads/… → mismo origen (repo)
 * - /media/… → resolveMediaUrl (local o CDN)
 */
export function resolveDownloadHref(fileUrl: string): string {
  const t = fileUrl.trim();
  if (!t) return '';
  if (/^https?:\/\//i.test(t)) return t;
  if (t.startsWith('/downloads/')) return t;
  return resolveMediaUrl(t);
}

/**
 * Ruta same-origin que fuerza el nombre ConTabilizalo_NOMBRE_FECHA.ext
 * (funciona desde /descargas y desde artículos).
 */
export function buildForcedDownloadHref(opts: {
  fileUrl: string;
  title: string;
  fileType?: string;
}): string {
  const src = resolveDownloadHref(opts.fileUrl);
  const filename = buildContabilizaloDownloadFilename(opts.title, src, opts.fileType);
  const q = new URLSearchParams({
    src,
    title: opts.title,
    filename,
  });
  if (opts.fileType) q.set('type', opts.fileType);
  return `/api/download?${q.toString()}`;
}
