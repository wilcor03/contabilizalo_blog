import { publicCategoryHref } from '@/lib/contabilidadBasicaCourse';
import { categoryNavLabel, EXCEL_NAV_LINKS, type NavCategory } from '@/lib/navLabels';
import { SITE_SOCIAL_LINKS, type SiteSocialId } from '@/lib/siteSocial';

const FOOTER_LINKS = [
  { href: '/admix', label: 'ADMIX FREE / PRO', title: 'Plantilla Excel ADMIX — FREE y PRO', featured: true },
  { href: '/consultas', label: 'Consultas', title: 'TRM, UVT, salario mínimo y plazos' },
  { href: '/herramientas', label: 'Herramientas' },
  { href: '/descargas', label: 'Descargas / Plantillas Excel' },
  { href: '/cursos/certificados', label: 'Cursos en Udemy', title: 'Cursos de contabilidad y Excel en Udemy' },
  { href: '/sitemap.xml', label: 'Sitemap' },
] as const;

const linkClass = 'text-gray-400 transition-colors hover:text-white';

function SocialIcon({ id }: { id: SiteSocialId }) {
  const common = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'currentColor',
    'aria-hidden': true as const,
  };

  if (id === 'youtube') {
    return (
      <svg {...common}>
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.8 15.5v-7l6.2 3.5-6.2 3.5z" />
      </svg>
    );
  }

  if (id === 'instagram') {
    return (
      <svg {...common}>
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 1.8A3.7 3.7 0 0 0 3.8 7.5v9A3.7 3.7 0 0 0 7.5 20.2h9a3.7 3.7 0 0 0 3.7-3.7v-9A3.7 3.7 0 0 0 16.5 3.8h-9zM12 7.2A4.8 4.8 0 1 1 7.2 12 4.8 4.8 0 0 1 12 7.2zm0 1.8A3 3 0 1 0 15 12a3 3 0 0 0-3-3zm5.35-2.95a1.15 1.15 0 1 1-1.15 1.15 1.15 1.15 0 0 1 1.15-1.15z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M14.5 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V3h-2.2C12.3 3 11 4.6 11 6.8v1.7H9v2.7h2V21h3.2v-9.8h2.3l.5-2.7h-2.8z" />
    </svg>
  );
}

export default function SiteFooter({ categories }: { categories: NavCategory[] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-14 bg-gray-900 text-gray-400">
      <div className="container-blog py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          <div>
            <p className="font-display text-base font-semibold tracking-tight text-white">
              Contabilizalo.com
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-400">
              Contabilidad, tributaria, NIIF y Excel para Colombia y Latinoamérica. Creador de{' '}
              <a href="/admix" className="text-sky-300 transition-colors hover:text-white">
                ADMIX
              </a>
              , plantilla de inventarios en Excel.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">
              Síguenos
            </p>
            <ul className="mt-2 flex flex-wrap gap-1">
              {SITE_SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                  >
                    <SocialIcon id={item.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Categorías">
            <p className="font-display text-base font-semibold tracking-tight text-white">Categorías</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm md:grid-cols-1">
              {EXCEL_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.title}
                  </a>
                </li>
              ))}
              {categories.map((cat) => {
                const label = categoryNavLabel(cat);
                return (
                  <li key={cat._id}>
                    <a href={publicCategoryHref(cat.slug?.current) ?? '#'} className={linkClass}>
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <nav aria-label="Enlaces del sitio">
            <p className="font-display text-base font-semibold tracking-tight text-white">Enlaces</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm md:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={'featured' in link && link.featured ? 'font-medium text-sky-300 transition-colors hover:text-white' : linkClass}
                    title={'title' in link ? link.title : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t border-gray-800 pt-5 text-center text-xs text-gray-500">
          © {year} Contabilizalo.com — Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
