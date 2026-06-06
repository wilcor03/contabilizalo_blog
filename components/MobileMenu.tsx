'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Category } from '@/lib/sanity';

interface MobileMenuProps {
  categories: Category[];
}

const OVERLAY_Z = 100;
const PANEL_Z = 110;

/**
 * Menú móvil: categorías y acceso rápido al inicio.
 * Overlay + panel en `document.body` (portal) para no quedar atrapados por `backdrop-filter` del header.
 */
export default function MobileMenu({ categories }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  const portal =
    open && mounted ?
      createPortal(
        <>
          <button
            type="button"
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
            style={{ zIndex: OVERLAY_Z }}
            aria-label="Cerrar menú"
            onClick={close}
          />
          <div
            id="mobile-menu-panel"
            className="mobile-menu__panel fixed right-0 top-0 flex h-[100dvh] max-h-[100svh] flex-col"
            style={{ zIndex: PANEL_Z }}
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <div className="mobile-menu__panel-head">
              <span className="text-sm font-semibold tracking-tight text-slate-800">Explorar</span>
              <button
                type="button"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                aria-label="Cerrar"
                onClick={close}
              >
                <span className="text-lg font-light leading-none">×</span>
              </button>
            </div>
            <nav className="mobile-menu__nav" aria-label="Categorías">
              <a href="/" className="mobile-menu__link mobile-menu__link--home" onClick={close}>
                Inicio
              </a>
              <p className="mb-2 mt-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Categorías
              </p>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat._id}>
                    <a
                      href={cat.slug?.current ? `/categoria/${cat.slug.current}` : '#'}
                      className="mobile-menu__link"
                      onClick={close}
                    >
                      {cat.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </>,
        document.body
      )
    : null;

  return (
    <>
      <div className="md:hidden">
        <button
          type="button"
          className="mobile-menu__btn"
          aria-expanded={open}
          aria-controls="mobile-menu-panel"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <span className="text-lg font-light leading-none text-slate-600" aria-hidden>
              ×
            </span>
          ) : (
            <span className="flex flex-col gap-[5px]" aria-hidden>
              <span className="block h-0.5 w-[1.125rem] rounded-full bg-slate-600" />
              <span className="block h-0.5 w-[1.125rem] rounded-full bg-slate-600" />
              <span className="block h-0.5 w-[1.125rem] rounded-full bg-slate-600" />
            </span>
          )}
        </button>
      </div>
      {portal}
    </>
  );
}
