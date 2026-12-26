'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { HERRAMIENTAS_NAV_LINKS } from '@/lib/herramientas/catalog';
import { categoryNavLabel, EXCEL_NAV_LINKS, splitCategoriesForNav, type NavCategory } from '@/lib/navLabels';
import { publicCategoryHref } from '@/lib/contabilidadBasicaCourse';

interface MobileMenuProps {
  categories: NavCategory[];
}

const OVERLAY_Z = 100;
const PANEL_Z = 110;

/**
 * Menú móvil: grupos Excel / Contabilidad, Consultas, Descargas y Más.
 */
export default function MobileMenu({ categories = [] }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const split = splitCategoriesForNav(Array.isArray(categories) ? categories : []);
  const groups = Array.isArray(split?.groups) ? split.groups : [];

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
            className="mobile-menu__overlay"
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
              <span className="font-display text-sm font-bold tracking-tight text-slate-800">
                Explorar
              </span>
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
              <a
                href="/admix"
                className="mobile-menu__link mobile-menu__link--home"
                onClick={close}
                title="ADMIX — plantilla Excel de inventarios FREE y PRO"
              >
                ADMIX
              </a>
              <a
                href="/cursos/certificados"
                className="mobile-menu__link mobile-menu__link--home"
                onClick={close}
                title="Cursos de contabilidad y Excel en Udemy"
              >
                Cursos
              </a>
              <a
                href="/descargas"
                className="mobile-menu__link mobile-menu__link--home"
                onClick={close}
              >
                Descargas
              </a>

              <div className="mt-3">
                <p className="mb-2 px-3 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                  Excel
                </p>
                <ul className="space-y-1">
                  {EXCEL_NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="mobile-menu__link"
                        onClick={close}
                        title={link.title}
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3">
                <p className="mb-2 px-3 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                  Herramientas
                </p>
                <ul className="space-y-1">
                  {HERRAMIENTAS_NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="mobile-menu__link"
                        onClick={close}
                        title={link.title}
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {groups.map((group) => (
                <div key={group.id} className="mt-3">
                  <p className="mb-2 px-3 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                    {group.label}
                  </p>
                  <ul className="space-y-1">
                    {(group.items ?? []).map((cat) => {
                      const label = categoryNavLabel(cat);
                      return (
                        <li key={cat._id}>
                          <a
                            href={publicCategoryHref(cat.slug?.current) ?? '#'}
                            className="mobile-menu__link"
                            onClick={close}
                            title={label}
                          >
                            {label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

            </nav>
          </div>
        </>,
        document.body
      )
    : null;

  return (
    <>
      <div className="lg:hidden">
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
