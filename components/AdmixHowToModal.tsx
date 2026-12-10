'use client';

import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ADMIX_COURSE,
  ADMIX_GUIDE_VIDEOS,
  type AdmixGuideVideo,
} from '@/lib/admixGuide';

interface AdmixHowToModalProps {
  videos?: readonly AdmixGuideVideo[];
}

/**
 * Modal con los videos «Cómo usar» de la plantilla ADMIX (+ enlace al curso).
 */
export default function AdmixHowToModal({
  videos = ADMIX_GUIDE_VIDEOS,
}: AdmixHowToModalProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const modal =
    open && mounted ?
      createPortal(
        <div className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            aria-label="Cerrar"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[1] flex max-h-[min(85vh,40rem)] w-full max-w-lg flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">ADMIX</p>
                <h2 id={titleId} className="mt-1 text-lg font-bold text-slate-900">
                  Cómo utilizar la plantilla
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Videos oficiales de manejo de ADMIX. Elige un título para abrir la lección en YouTube.
                </p>
              </div>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Cerrar"
                onClick={() => setOpen(false)}
              >
                ×
              </button>
            </div>
            <ol className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-3">
              {videos.map((v, i) => (
                <li key={`${v.youtubeUrl}-${i}`}>
                  <a
                    href={v.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-3 rounded-xl px-3 py-3 text-sm transition-colors hover:bg-sky-50"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-brand-800">
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-medium text-slate-900">{v.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{v.description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="shrink-0 space-y-2 border-t border-slate-100 px-5 py-3">
              <a
                href={`/categoria/${ADMIX_COURSE.categorySlug}`}
                className="block text-sm font-medium text-brand-700 hover:underline"
                onClick={() => setOpen(false)}
              >
                Complementa con el curso Inventarios en Excel →
              </a>
              <a
                href={ADMIX_COURSE.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-slate-500 hover:text-brand-700 hover:underline"
              >
                Ver playlist del curso en YouTube
              </a>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/10 px-4 py-2.5 font-display text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20"
        onClick={() => setOpen(true)}
      >
        Cómo utilizar
      </button>
      {modal}
    </>
  );
}
