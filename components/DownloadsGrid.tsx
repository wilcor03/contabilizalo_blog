'use client';

import { useDeferredValue, useId, useMemo, useState } from 'react';
import type { DownloadResource } from '@/lib/sanity';
import { categoryNavLabelBySlug } from '@/lib/navLabels';
import {
  downloadSearchHaystack,
  seoDownloadLinkTitle,
  seoDownloadTitle,
} from '@/lib/downloadSeo';
import { findCatalogEntryByFileUrl } from '@/lib/downloadsCatalog';
import { withFormatYear } from '@/lib/formatYear';
import DownloadButton, { type DownloadVersionOption } from '@/components/DownloadButton';
import { AdSenseMultiplex } from '@/components/AdSense';

const FILE_META: Record<string, { label: string; iconBg: string; iconText: string; glyph: string }> = {
  excel: { label: 'Excel', iconBg: 'bg-emerald-100', iconText: 'text-emerald-800', glyph: 'XL' },
  pdf: { label: 'PDF', iconBg: 'bg-rose-100', iconText: 'text-rose-800', glyph: 'PDF' },
  zip: { label: 'ZIP', iconBg: 'bg-amber-100', iconText: 'text-amber-900', glyph: 'ZIP' },
  word: { label: 'Word', iconBg: 'bg-sky-100', iconText: 'text-sky-800', glyph: 'DOC' },
  ppt: { label: 'PPT', iconBg: 'bg-orange-100', iconText: 'text-orange-800', glyph: 'PPT' },
  txt: { label: 'TXT', iconBg: 'bg-slate-100', iconText: 'text-slate-700', glyph: 'TXT' },
};

function normalizeQuery(q: string): string {
  return q
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function DownloadCard({ file }: { file: DownloadResource }) {
  const meta = FILE_META[file.fileType] ?? FILE_META.txt!;
  const href = file.fileUrl;
  const catLabel = categoryNavLabelBySlug(file.categorySlug, file.categoryTitle || '');
  const title = seoDownloadTitle(file);
  const linkTitle = seoDownloadLinkTitle(file);
  const catalog = findCatalogEntryByFileUrl(file.fileUrl);
  const versions: DownloadVersionOption[] | undefined = catalog?.versions?.map((v) => ({
    id: v.id,
    version: v.version,
    label: v.label,
    description: v.description,
    fileUrl: v.fileUrl,
    title,
    linkTitle: v.linkTitle ? withFormatYear(v.linkTitle, file.postSlug) : v.linkTitle,
    fileType: v.fileType || file.fileType,
    recommended: v.recommended,
    badge: v.badge,
  }));
  const hasVersions = Boolean(versions?.length);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-300 hover:shadow-md">
      <div className="flex items-start gap-3">
        <span
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xs font-bold tracking-tight ${meta.iconBg} ${meta.iconText}`}
          aria-hidden
        >
          {meta.glyph}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold leading-snug text-slate-900">{title}</h3>
          <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
            {meta.label}
            {hasVersions ? ' · v1.0 / v2.0' : ''}
            {catLabel ? ` · ${catLabel}` : ''}
          </p>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-sm text-slate-500">
        Cómo funciona:{' '}
        <a href={`/${file.postSlug}`} className="font-medium text-brand-700 hover:underline">
          {file.postTitle}
        </a>
      </p>
      <DownloadButton
        href={href}
        title={title}
        linkTitle={linkTitle}
        fileType={file.fileType}
        versions={versions}
        className="btn-primary mt-4 w-full justify-center text-center"
      >
        {hasVersions ? 'Descargar gratis (elegir versión) →' : 'Descargar gratis →'}
      </DownloadButton>
    </article>
  );
}

interface DownloadsGridProps {
  resources: DownloadResource[];
  midAdSlot?: string;
}

export default function DownloadsGrid({ resources, midAdSlot }: DownloadsGridProps) {
  const searchId = useId();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const indexed = useMemo(
    () =>
      resources.map((file) => ({
        file,
        haystack: downloadSearchHaystack(file),
      })),
    [resources]
  );

  const filtered = useMemo(() => {
    const q = normalizeQuery(deferredQuery);
    if (!q) return resources;
    const tokens = q.split(/\s+/).filter(Boolean);
    return indexed
      .filter(({ haystack }) => tokens.every((t) => haystack.includes(t)))
      .map(({ file }) => file);
  }, [deferredQuery, indexed, resources]);

  const searching = normalizeQuery(query).length > 0;

  /** Atajos alineados a consultas reales (Search Console). */
  const quickSearches = [
    'recibo de caja',
    'caja menor',
    'puc',
    'inventarios',
    'egreso',
    'cotización',
    'nómina',
    'macro',
  ] as const;

  const sections = useMemo(() => {
    if (searching) return null;
    const plantillas: DownloadResource[] = [];
    const macros: DownloadResource[] = [];
    for (const file of filtered) {
      const section = findCatalogEntryByFileUrl(file.fileUrl)?.hubSection ?? 'plantillas';
      if (section === 'macros') macros.push(file);
      else plantillas.push(file);
    }
    return { plantillas, macros };
  }, [filtered, searching]);

  if (resources.length === 0) {
    return <p className="py-16 text-center text-slate-400">Aún no hay archivos para descargar.</p>;
  }

  const splitAt = Math.min(6, Math.max(3, Math.floor(filtered.length / 3)));
  const first = filtered.slice(0, splitAt);
  const rest = filtered.slice(splitAt);

  const plantillas = sections?.plantillas ?? [];
  const macros = sections?.macros ?? [];
  const plantillasSplit =
    midAdSlot && macros.length === 0
      ? Math.min(6, Math.max(3, Math.floor(plantillas.length / 3)))
      : plantillas.length;
  const plantillasFirst = plantillas.slice(0, plantillasSplit);
  const plantillasRest = plantillas.slice(plantillasSplit);

  return (
    <div className="mt-6 space-y-6">
      <div className="mx-auto max-w-xl">
        <label htmlFor={searchId} className="sr-only">
          Buscar formatos y plantillas
        </label>
        <div className="relative">
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar: recibo de caja, PUC, inventarios, macro…"
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-11 text-sm text-slate-900 shadow-sm outline-none ring-brand-500/30 placeholder:text-slate-400 focus:border-brand-400 focus:ring-2"
          />
          {query ? (
            <button
              type="button"
              className="absolute inset-y-0 right-2 my-auto rounded-md px-2 text-sm text-slate-400 hover:text-slate-700"
              aria-label="Limpiar búsqueda"
              onClick={() => setQuery('')}
            >
              ✕
            </button>
          ) : (
            <span
              className="pointer-events-none absolute inset-y-0 right-3 my-auto text-slate-300"
              aria-hidden
            >
              ⌕
            </span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {quickSearches.map((term) => {
            const active = normalizeQuery(query) === normalizeQuery(term);
            return (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(active ? '' : term)}
                className={
                  active
                    ? 'rounded-full border border-brand-500 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800'
                    : 'rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 hover:border-brand-300 hover:text-brand-800'
                }
              >
                {term}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-center text-xs text-slate-500" aria-live="polite">
          {searching
            ? `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`
            : `${resources.length} formatos disponibles · elige versión en el botón`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-slate-500">
          No hay formatos con “{query.trim()}”. Prueba factura, egreso, caja o macro.
        </p>
      ) : searching ? (
        <div className="space-y-8">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {first.map((file) => (
              <li key={file.key}>
                <DownloadCard file={file} />
              </li>
            ))}
          </ul>
          {rest.length > 0 ? (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((file) => (
                <li key={file.key}>
                  <DownloadCard file={file} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : (
        <div className="space-y-10">
          {plantillas.length > 0 ? (
            <section aria-labelledby="hub-plantillas-heading" className="space-y-4">
              <div>
                <h2 id="hub-plantillas-heading" className="text-lg font-semibold text-slate-900">
                  Plantillas Excel
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Formatos contables y utilidades sin macros (listos para editar).
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {plantillasFirst.map((file) => (
                  <li key={file.key}>
                    <DownloadCard file={file} />
                  </li>
                ))}
              </ul>
              {midAdSlot && plantillasRest.length > 0 ? (
                <AdSenseMultiplex adSlot={midAdSlot} />
              ) : null}
              {plantillasRest.length > 0 ? (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {plantillasRest.map((file) => (
                    <li key={file.key}>
                      <DownloadCard file={file} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}

          {midAdSlot && macros.length > 0 && plantillas.length > 0 ? (
            <AdSenseMultiplex adSlot={midAdSlot} />
          ) : null}

          {macros.length > 0 ? (
            <section aria-labelledby="hub-macros-heading" className="space-y-4">
              <div>
                <h2 id="hub-macros-heading" className="text-lg font-semibold text-slate-900">
                  Macros Excel (VBA)
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Archivos .xlsm y código .txt. Active las macros para poder usarlas.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {macros.map((file) => (
                  <li key={file.key}>
                    <DownloadCard file={file} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
