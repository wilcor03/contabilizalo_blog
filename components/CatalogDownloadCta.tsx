'use client';

import DownloadButton from '@/components/DownloadButton';
import type { ResolvedDownload } from '@/lib/catalogDownload';

const FILE_GLYPH: Record<string, string> = {
  excel: 'XL',
  zip: 'ZIP',
  pdf: 'PDF',
  word: 'DOC',
  ppt: 'PPT',
  txt: 'TXT',
};

interface CatalogDownloadCtaProps {
  items: ResolvedDownload[];
  /** Título de la sección. */
  heading?: string;
  /** Texto de apoyo. */
  lead?: string;
  /** Enlace secundario al repositorio. */
  showRepoLink?: boolean;
  className?: string;
}

/**
 * Bloque de descarga in-situ (modal v1/v2 + AdSense en el gate).
 * Usar en artículos y páginas pocket; /descargas queda como repositorio.
 */
export default function CatalogDownloadCta({
  items,
  heading = 'Descargar aquí',
  lead = 'Elige la versión en el modal. No hace falta ir a otra página.',
  showRepoLink = true,
  className = '',
}: CatalogDownloadCtaProps) {
  if (!items.length) return null;

  return (
    <section
      className={`rounded-2xl border border-brand-200/80 bg-gradient-to-br from-sky-50/90 to-white p-5 shadow-sm ring-1 ring-brand-100/60 sm:p-6 ${className}`}
      aria-labelledby="catalog-download-heading"
    >
      <h2
        id="catalog-download-heading"
        className="font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl"
      >
        {heading}
      </h2>
      {lead ? <p className="mt-1.5 text-sm text-slate-600">{lead}</p> : null}

      <ul className="mt-4 space-y-3">
        {items.map((item) => {
          const hasVersions = Boolean(item.versions?.length);
          const glyph = FILE_GLYPH[item.fileType] ?? 'FILE';
          const courseGlyph = FILE_GLYPH[item.courseFile?.fileType || ''] ?? 'FILE';
          return (
            <li key={item.key}>
              <DownloadButton
                href={item.fileUrl}
                title={item.title}
                linkTitle={item.linkTitle}
                fileType={item.fileType}
                versions={item.versions}
                className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-brand-400 hover:shadow-md"
              >
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-800"
                  aria-hidden
                >
                  {glyph}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-slate-900">{item.title}</span>
                  <span className="mt-0.5 block text-xs uppercase tracking-wide text-slate-400">
                    {item.fileType}
                    {hasVersions ? ' · elige versión' : ''}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-brand-700">
                  Descargar gratis →
                </span>
              </DownloadButton>
              {item.courseFile ? (
                <div className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-sm text-slate-600">
                    Si sigues la clase, descarga el archivo del curso. Es el que usa el video.
                  </p>
                  <DownloadButton
                    href={item.courseFile.fileUrl}
                    title={item.courseFile.title}
                    linkTitle={item.courseFile.linkTitle}
                    fileType={item.courseFile.fileType}
                    className="mt-2 flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-brand-400"
                  >
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-[10px] font-bold text-slate-700"
                      aria-hidden
                    >
                      {courseGlyph}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-800">
                        {item.courseFile.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">Archivo de la clase</span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-brand-700">
                      Descargar →
                    </span>
                  </DownloadButton>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {showRepoLink ? (
        <p className="mt-4 text-xs text-slate-500">
          <a href="/descargas" className="font-medium text-brand-700 hover:underline">
            Más descargas
          </a>
        </p>
      ) : null}
    </section>
  );
}
