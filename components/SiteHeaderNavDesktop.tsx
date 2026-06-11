'use client';

import { usePathname } from 'next/navigation';
import type { Category } from '@/lib/sanity';

interface SiteHeaderNavDesktopProps {
  visible: Category[];
  rest: Category[];
}

function catHref(cat: Category) {
  return cat.slug?.current ? `/categoria/${cat.slug.current}` : '#';
}

/**
 * Navegación principal escritorio: enlaces planos y estado activo según ruta.
 */
export default function SiteHeaderNavDesktop({ visible, rest }: SiteHeaderNavDesktopProps) {
  const pathname = usePathname() ?? '/';

  const linkClass = (href: string) => {
    const active =
      href === '/' ? pathname === '/' || pathname === ''
      : pathname === href || pathname.startsWith(`${href}/`);
    return `site-header__nav-link shrink-0${active ? ' site-header__nav-link--active' : ''}`;
  };

  return (
    <div className="site-header__nav-desktop">
      <nav className="site-header__nav-scroll" aria-label="Navegación principal">
        <a href="/" className={linkClass('/')} title="Ir al inicio del blog">
          Inicio
        </a>
        {visible.map((cat) => {
          const href = catHref(cat);
          return (
            <a key={cat._id} href={href} title={cat.title} className={linkClass(href)}>
              {cat.title}
            </a>
          );
        })}
      </nav>
      {rest.length > 0 ? (
        <details className="nav-dropdown">
          <summary className="site-header__more whitespace-nowrap">Más</summary>
          <div className="nav-dropdown__panel">
            {rest.map((cat) => (
              <a key={cat._id} href={catHref(cat)} title={cat.title}>
                {cat.title}
              </a>
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}
