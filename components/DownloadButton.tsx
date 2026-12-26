'use client';

import { useCallback, useEffect, useId, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AdSenseBanner } from '@/components/AdSense';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { buildForcedDownloadHref } from '@/lib/downloadHref';
import { withFormatYear } from '@/lib/formatYear';

export interface DownloadVersionOption {
  id: string;
  version: string;
  label: string;
  description: string;
  /** Ruta original del archivo (/media/… o /downloads/…). */
  fileUrl: string;
  href?: string;
  /** Nombre para el archivo guardado. */
  title: string;
  linkTitle?: string;
  fileType: string;
  recommended?: boolean;
  badge?: string;
}

interface DownloadButtonProps {
  /** Ruta o URL del archivo (/media/…, /downloads/… o absoluta). */
  href: string;
  /** Nombre visible del archivo. */
  title: string;
  /** title/aria-label SEO del enlace. */
  linkTitle?: string;
  fileType: string;
  className?: string;
  children?: ReactNode;
  /** Si hay versiones, el click abre modal v1/v2 (nunca descarga directa). */
  versions?: DownloadVersionOption[];
}

function apiDownloadUrl(fileUrl: string, title: string, fileType: string): string {
  return buildForcedDownloadHref({ fileUrl, title, fileType });
}

function runDownload(fileUrl: string, title: string, fileType: string): void {
  const url = apiDownloadUrl(fileUrl, title, fileType);
  // Same-origin /api/download → Content-Disposition: ConTabilizalo_NOMBRE_FECHA.ext
  const a = document.createElement('a');
  a.href = url;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * Descarga con nombre ConTabilizalo_NOMBRE_FECHA.ext (vía /api/download).
 * Con `versions`, el control es un <button> que solo abre el modal (sin href de archivo).
 */
export default function DownloadButton({
  href,
  title,
  linkTitle,
  fileType,
  className,
  children,
  versions,
}: DownloadButtonProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const titleId = useId();
  const adSlot = adsenseSlots.downloadsGate();
  const versionList = versions && versions.length > 0 ? versions : null;
  const hasVersions = Boolean(versionList);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setDownloaded(false);
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const startDownload = useCallback(
    (opts: { id: string; fileUrl: string; name: string; type: string }) => {
      if (busyId) return;
      setBusyId(opts.id);
      try {
        runDownload(opts.fileUrl, opts.name, opts.type);
      } finally {
        window.setTimeout(() => {
          setBusyId(null);
          setDownloaded(true);
          setOpen(true);
        }, 500);
      }
    },
    [busyId]
  );

  const closeModal = () => {
    setOpen(false);
    setDownloaded(false);
  };

  const openChooser = () => {
    setDownloaded(false);
    setOpen(true);
  };

  const shareAfterDownload = downloaded ? (
    <ShareBar
      title={title}
      lead="Enviar este formato"
      mode="download"
      className="mt-4"
    />
  ) : null;

  const singleGateModal =
    open && mounted && !hasVersions ? (
      createPortal(
        <div className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            aria-label="Cerrar"
            onClick={closeModal}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[1] w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
          >
            <h2 id={titleId} className="text-lg font-bold text-slate-900">
              {downloaded ? 'Descarga iniciada' : 'Tu descarga está lista'}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-medium text-slate-800">{title}</span>
              <span className="ml-2 text-xs uppercase text-slate-400">{fileType}</span>
            </p>
            {shareAfterDownload}
            {adSlot ? (
              <div className="my-4 min-h-[100px] overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                <AdSenseBanner adSlot={adSlot} />
              </div>
            ) : null}
            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                onClick={closeModal}
                disabled={Boolean(busyId)}
              >
                {downloaded ? 'Cerrar' : 'Cancelar'}
              </button>
              <button
                type="button"
                className="btn-primary disabled:opacity-60"
                onClick={() =>
                  startDownload({ id: 'single', fileUrl: href, name: title, type: fileType })
                }
                disabled={Boolean(busyId)}
              >
                {busyId ? 'Preparando…' : downloaded ? 'Descargar de nuevo' : 'Continuar descarga →'}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )
    ) : null;

  const sortedVersions = versionList
    ? [...versionList].sort(
        (a, b) => Number.parseFloat(b.version) - Number.parseFloat(a.version)
      )
    : [];

  // Solo mirar label/badge (no description).
  const cityChooser = sortedVersions.some((v) =>
    /bogot[aá]|medell[ií]n|soacha|cali|bucaramanga|barranquilla|otras c[aá]maras|ccb|logo c[aá]mara/i.test(
      `${v.label} ${v.badge || ''}`
    )
  );
  const courseClassChooser = sortedVersions.some((v) => v.label === 'Archivo de la clase');

  const versionsModal =
    open && mounted && hasVersions ? (
      createPortal(
        <div className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            aria-label="Cerrar"
            onClick={closeModal}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[1] flex max-h-[min(90vh,40rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="shrink-0 border-b border-slate-100 px-5 py-4 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                {cityChooser ? 'Elige tu ciudad' : 'Elige la versión'}
              </p>
              <h2 id={titleId} className="mt-1 text-lg font-bold text-slate-900">
                {title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {cityChooser
                  ? 'Cada PDF es de una cámara distinta. Descarga solo el de tu ciudad o jurisdicción.'
                  : courseClassChooser
                    ? 'La versión recomendada es la actual. Si sigues la clase, el archivo del video está abajo.'
                    : 'Te recomendamos la versión más reciente. La clásica queda abajo por si la necesitas.'}
              </p>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6">
              {sortedVersions.map((v) => {
                const fileUrl = (v.fileUrl || v.href || '').trim();
                const seo = withFormatYear(
                  v.linkTitle?.trim() || `Descarga gratis ${v.label} ${title}`
                );
                const versionTitle = `${title} ${v.label}`.trim();
                const isBusy = busyId === v.id;
                const verNum = Number.parseFloat(v.version);
                const isClassic = !Number.isFinite(verNum) || verNum < 2;
                const isPrimary = Boolean(v.recommended) || !isClassic;

                if (!isPrimary) {
                  return (
                    <div
                      key={v.id}
                      className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"
                    >
                      <div>
                        <p className="text-xs text-slate-500">
                          <span className="font-medium text-slate-600">v{v.version}</span>
                          {' · '}
                          {v.label}
                        </p>
                        {v.label === 'Archivo de la clase' && v.description ? (
                          <p className="mt-0.5 text-xs text-slate-500">{v.description}</p>
                        ) : null}
                      </div>
                      <button
                        type="button"
                        className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 underline-offset-2 hover:bg-slate-50 hover:text-slate-700 hover:underline disabled:opacity-60"
                        title={seo}
                        aria-label={seo}
                        aria-busy={isBusy || undefined}
                        disabled={Boolean(busyId)}
                        onClick={() =>
                          startDownload({
                            id: v.id,
                            fileUrl,
                            name: versionTitle,
                            type: v.fileType || fileType,
                          })
                        }
                      >
                        {isBusy ? 'Preparando…' : `Descargar v${v.version}`}
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={v.id}
                    className={`rounded-xl border p-4 ${
                      v.recommended
                        ? 'border-brand-300 bg-sky-50/80 ring-1 ring-brand-200/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                        {v.badge && !v.recommended ? v.badge : `v${v.version}`}
                      </span>
                      <span className="font-semibold text-slate-900">{v.label}</span>
                      {v.recommended && v.badge ? (
                        <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          {v.badge}
                        </span>
                      ) : null}
                      {v.recommended && !v.badge ? (
                        <span className="rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                          Recomendada
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
                    <button
                      type="button"
                      className={`mt-3 w-full justify-center text-center disabled:opacity-60 ${
                        v.recommended ? 'btn-primary' : 'rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50'
                      }`}
                      title={seo}
                      aria-label={seo}
                      aria-busy={isBusy || undefined}
                      disabled={Boolean(busyId)}
                      onClick={() =>
                        startDownload({
                          id: v.id,
                          fileUrl,
                          name: versionTitle,
                          type: v.fileType || fileType,
                        })
                      }
                    >
                      {isBusy ? 'Preparando…' : `Descargar ${v.label} →`}
                    </button>
                  </div>
                );
              })}

              {shareAfterDownload}

              {adSlot ? (
                <div className="min-h-[100px] overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                  <AdSenseBanner adSlot={adSlot} />
                </div>
              ) : null}
            </div>

            <div className="shrink-0 border-t border-slate-100 px-5 py-3 sm:px-6">
              <button
                type="button"
                className="w-full rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                onClick={closeModal}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )
    ) : null;

  const seoTitle = withFormatYear(linkTitle?.trim() || `Descarga gratis ${title}`);
  const busy = Boolean(busyId);

  // Con versiones: <button> — nunca un <a href> al archivo (evita descarga automática).
  if (hasVersions) {
    return (
      <>
        <button
          type="button"
          className={className}
          onClick={openChooser}
          title={seoTitle}
          aria-label={seoTitle}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-busy={busy || undefined}
        >
          {children ?? 'Descargar →'}
        </button>
        {versionsModal}
      </>
    );
  }

  // Sin versiones: botón que pasa por /api/download (nombre ConTabilizalo_…).
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          if (adSlot) {
            openChooser();
            return;
          }
          startDownload({ id: 'single', fileUrl: href, name: title, type: fileType });
        }}
        title={seoTitle}
        aria-label={seoTitle}
        aria-busy={busy || undefined}
      >
        {busy ? 'Descargando…' : (children ?? 'Descargar →')}
      </button>
      {singleGateModal}
    </>
  );
}
