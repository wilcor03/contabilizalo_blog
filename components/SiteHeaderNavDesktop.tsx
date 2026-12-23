'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CONSULTAS_NAV_LINKS } from '@/lib/consultasNav';
import { HERRAMIENTAS_NAV_LINKS } from '@/lib/herramientas/catalog';
import {
  categoryNavBlurb,
  categoryNavLabel,
  splitCategoriesForNav,
  type NavCategory,
} from '@/lib/navLabels';

interface SiteHeaderNavDesktopProps {
  categories: NavCategory[];
}

function catHref(cat: NavCategory) {
  return cat.slug?.current ? `/categoria/${cat.slug.current}` : '#';
}

function isPathActive(pathname: string, href: string) {
  return href === '/'
    ? pathname === '/' || pathname === ''
    : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Navegación escritorio: Excel ▾ · Contabilidad ▾ · Consultas ▾ · Herramientas ▾ · ADMIX · Cursos · Descargas · Más ▾
 * El logo lleva al inicio, así la barra no repite ese enlace.
 */
export default function SiteHeaderNavDesktop({ categories = [] }: SiteHeaderNavDesktopProps) {
  const pathname = usePathname() ?? '/';
  const split = splitCategoriesForNav(Array.isArray(categories) ? categories : []);
  const groups = Array.isArray(split?.groups) ? split.groups : [];
  const more = Array.isArray(split?.more) ? split.more : [];
  const [openId, setOpenId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ignoreOutsideClick = useRef(false);
  const baseId = useId();

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (id: string) => {
    clearCloseTimer();
    // Evita que el mismo click/tap que abre dispare el listener de "fuera".
    ignoreOutsideClick.current = true;
    setOpenId(id);
    window.setTimeout(() => {
      ignoreOutsideClick.current = false;
    }, 0);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenId(null), 180);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!openId) return;

    const onDoc = (e: Event) => {
      if (ignoreOutsideClick.current) return;
      if (!navRef.current?.contains(e.target as Node)) setOpenId(null);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        const btn = navRef.current?.querySelector<HTMLButtonElement>(
          'button[aria-expanded="true"]'
        );
        setOpenId(null);
        btn?.focus();
      }
    };

    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [openId]);

  useEffect(() => {
    setOpenId(null);
  }, [pathname]);

  const groupActive = (items: NavCategory[]) =>
    items.some((c) => isPathActive(pathname, catHref(c)));

  const onPanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>, panelId: string) => {
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]')
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1]?.focus();
    } else if (e.key === 'Tab') {
      setOpenId(null);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpenId(null);
      navRef.current
        ?.querySelector<HTMLButtonElement>(`button[aria-controls="${panelId}"]`)
        ?.focus();
    }
  };

  const focusFirstItem = (panelId: string) => {
    requestAnimationFrame(() => {
      document
        .getElementById(panelId)
        ?.querySelector<HTMLAnchorElement>('[role="menuitem"]')
        ?.focus();
    });
  };

  const renderItems = (items: NavCategory[]) =>
    items.map((cat) => {
      const href = catHref(cat);
      const label = categoryNavLabel(cat);
      const blurb = categoryNavBlurb(cat);
      const active = isPathActive(pathname, href);
      return (
        <Link
          key={cat._id}
          href={href}
          title={label}
          role="menuitem"
          className={`nav-dropdown__item${active ? ' nav-dropdown__item--active' : ''}`}
          onClick={() => setOpenId(null)}
        >
          <span className="nav-dropdown__item-title">{label}</span>
          {blurb ? <span className="nav-dropdown__item-desc">{blurb}</span> : null}
        </Link>
      );
    });

  return (
    <div className="site-header__nav-desktop">
      <nav ref={navRef} className="site-header__nav-row" aria-label="Navegación principal">
        {groups.map((group) => {
          const isOpen = openId === group.id;
          const active = groupActive(group.items ?? []);
          const panelId = `${baseId}-${group.id}`;
          return (
            <div
              key={group.id}
              className={`nav-dropdown${isOpen ? ' nav-dropdown--open' : ''}`}
              onMouseEnter={() => openMenu(group.id)}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`site-header__more${active || isOpen ? ' site-header__nav-link--active' : ''}`}
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-controls={panelId}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openMenu(group.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openMenu(group.id);
                    focusFirstItem(panelId);
                  }
                }}
              >
                {group.label}
              </button>
              {isOpen ? (
                <div
                  id={panelId}
                  className="nav-dropdown__panel"
                  role="menu"
                  aria-label={group.label}
                  onKeyDown={(e) => onPanelKeyDown(e, panelId)}
                >
                  <p className="nav-dropdown__head">{group.label}</p>
                  {renderItems(group.items ?? [])}
                </div>
              ) : null}
            </div>
          );
        })}

        {(() => {
          const consultasOpen = openId === 'consultas';
          const consultasActive = CONSULTAS_NAV_LINKS.some((l) =>
            isPathActive(pathname, l.href)
          );
          const panelId = `${baseId}-consultas`;
          return (
            <div
              className={`nav-dropdown${consultasOpen ? ' nav-dropdown--open' : ''}`}
              onMouseEnter={() => openMenu('consultas')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`site-header__more${
                  consultasActive || consultasOpen ? ' site-header__nav-link--active' : ''
                }`}
                aria-expanded={consultasOpen}
                aria-haspopup="menu"
                aria-controls={panelId}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openMenu('consultas');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openMenu('consultas');
                    focusFirstItem(panelId);
                  }
                }}
              >
                Consultas
              </button>
              {consultasOpen ? (
                <div
                  id={panelId}
                  className="nav-dropdown__panel"
                  role="menu"
                  aria-label="Consultas e información útil"
                  onKeyDown={(e) => onPanelKeyDown(e, panelId)}
                >
                  <p className="nav-dropdown__head">Información útil</p>
                  {CONSULTAS_NAV_LINKS.map((link) => {
                    const active = isPathActive(pathname, link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        title={link.title}
                        role="menuitem"
                        className={`nav-dropdown__item${
                          active ? ' nav-dropdown__item--active' : ''
                        }`}
                        onClick={() => setOpenId(null)}
                      >
                        <span className="nav-dropdown__item-title">{link.title}</span>
                        <span className="nav-dropdown__item-desc">{link.description}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })()}

        {(() => {
          const herramientasOpen = openId === 'herramientas';
          const herramientasActive =
            pathname === '/herramientas' ||
            pathname.startsWith('/herramientas/') ||
            HERRAMIENTAS_NAV_LINKS.some((l) => isPathActive(pathname, l.href));
          const panelId = `${baseId}-herramientas`;
          return (
            <div
              className={`nav-dropdown${herramientasOpen ? ' nav-dropdown--open' : ''}`}
              onMouseEnter={() => openMenu('herramientas')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`site-header__more${
                  herramientasActive || herramientasOpen
                    ? ' site-header__nav-link--active'
                    : ''
                }`}
                aria-expanded={herramientasOpen}
                aria-haspopup="menu"
                aria-controls={panelId}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openMenu('herramientas');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openMenu('herramientas');
                    focusFirstItem(panelId);
                  }
                }}
              >
                Herramientas
              </button>
              {herramientasOpen ? (
                <div
                  id={panelId}
                  className="nav-dropdown__panel"
                  role="menu"
                  aria-label="Herramientas y calculadoras"
                  onKeyDown={(e) => onPanelKeyDown(e, panelId)}
                >
                  <p className="nav-dropdown__head">Calculadoras</p>
                  {HERRAMIENTAS_NAV_LINKS.map((link) => {
                    const active = isPathActive(pathname, link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        title={link.title}
                        role="menuitem"
                        className={`nav-dropdown__item${
                          active ? ' nav-dropdown__item--active' : ''
                        }`}
                        onClick={() => setOpenId(null)}
                      >
                        <span className="nav-dropdown__item-title">{link.title}</span>
                        <span className="nav-dropdown__item-desc">{link.description}</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })()}

        <Link
          href="/admix"
          className={`site-header__product${
            pathname === '/admix' || pathname.startsWith('/admix/')
              ? ' site-header__product--active'
              : ''
          }`}
          title="ADMIX — plantilla Excel de inventarios FREE y PRO"
        >
          ADMIX
        </Link>

        <Link
          href="/cursos/certificados"
          className={`site-header__product${
            pathname === '/cursos/certificados' || pathname.startsWith('/cursos/')
              ? ' site-header__product--active'
              : ''
          }`}
          title="Cursos de contabilidad y Excel en Udemy"
        >
          Cursos
        </Link>

        <Link
          href="/descargas"
          className={`site-header__cta${
            pathname === '/descargas' ||
            pathname.startsWith('/descargas/') ||
            pathname.startsWith('/categoria/descargas')
              ? ' site-header__cta--active'
              : ''
          }`}
          title="Descargar plantillas Excel gratis"
        >
          Descargas
        </Link>

        {more.length > 0 ? (
          <div
            className={`nav-dropdown${openId === 'more' ? ' nav-dropdown--open' : ''}`}
            onMouseEnter={() => openMenu('more')}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className={`site-header__more${openId === 'more' ? ' site-header__nav-link--active' : ''}`}
              aria-expanded={openId === 'more'}
              aria-haspopup="menu"
              aria-controls={`${baseId}-more`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openMenu('more');
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openMenu('more');
                  focusFirstItem(`${baseId}-more`);
                }
              }}
            >
              Más
            </button>
            {openId === 'more' ? (
              <div
                id={`${baseId}-more`}
                className="nav-dropdown__panel nav-dropdown__panel--end"
                role="menu"
                aria-label="Más categorías"
                onKeyDown={(e) => onPanelKeyDown(e, `${baseId}-more`)}
              >
                <p className="nav-dropdown__head">Más categorías</p>
                {renderItems(more)}
              </div>
            ) : null}
          </div>
        ) : null}
      </nav>
    </div>
  );
}
