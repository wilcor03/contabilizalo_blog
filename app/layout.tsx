import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { getAllCategories, type Category } from '@/lib/sanity';
import MobileMenu from '@/components/MobileMenu';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { htmlToPlainText } from '@/lib/sanitizeHtml';
import { getSiteUrl } from '@/lib/siteUrl';

const siteUrl = getSiteUrl();
const HEADER_NAV_VISIBLE = 5;
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s | Contabilizalo.com',
    default: 'Contabilizalo.com — Blog de Contabilidad y Finanzas',
  },
  description:
    'Aprende contabilidad, Excel, NIIF, tributaria y nómina con artículos claros y prácticos para Colombia y Latinoamérica.',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Contabilizalo.com',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getAllCategories();
  const navCategories = [...categories].sort((a, b) =>
    (a.title ?? '').localeCompare(b.title ?? '', 'es')
  );

  return (
    <html lang="es">
      <head>
        {adsenseClient || gaMeasurementId ? (
          <>
            {adsenseClient ? (
              <>
                <link
                  rel="preconnect"
                  href="https://pagead2.googlesyndication.com"
                  crossOrigin="anonymous"
                />
                <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
              </>
            ) : null}
            {gaMeasurementId ? (
              <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
            ) : null}
          </>
        ) : null}
      </head>
      <body>
        {adsenseClient ? (
          <Script
            id="adsense-adsbygoogle"
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`}
            crossOrigin="anonymous"
          />
        ) : null}
        <GoogleAnalytics />
        <SiteHeader categories={navCategories} />
        <main className="min-h-[50vh] bg-slate-50/70">{children}</main>
        <SiteFooter categories={navCategories} />
      </body>
    </html>
  );
}

function SiteHeader({ categories }: { categories: Category[] }) {
  const visible = categories.slice(0, HEADER_NAV_VISIBLE);
  const rest = categories.slice(HEADER_NAV_VISIBLE);

  const catHref = (cat: Category) =>
    cat.slug?.current ? `/categoria/${cat.slug.current}` : '#';

  return (
    <header className="site-header">
      <div className="site-header__shell">
        <a href="/" className="site-header__logo" aria-label="Contabilizalo.com — Inicio">
          <span className="site-header__logo-mark">Contabilizalo</span>
          <span className="site-header__logo-tld">.com</span>
        </a>
        <div className="site-header__nav-wrap">
          <MobileMenu categories={categories} />
          <div className="site-header__nav-desktop">
            <nav className="site-header__nav-scroll" aria-label="Navegación principal">
              <a href="/" className="site-header__pill shrink-0" title="Ir al inicio del blog">
                <span className="site-header__pill-inner">Inicio</span>
              </a>
              {visible.map((cat) => (
                <a key={cat._id} href={catHref(cat)} title={cat.title} className="site-header__pill">
                  <span className="site-header__pill-inner">{cat.title}</span>
                </a>
              ))}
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
        </div>
      </div>
    </header>
  );
}

function SiteFooter({ categories }: { categories: Category[] }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-gray-900 text-gray-400">
      <div className="container-blog py-12">
        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="mb-3 text-base font-semibold tracking-tight text-white">
              Contabilizalo.com
            </h3>
            <p className="text-sm leading-relaxed text-gray-400">
              Blog educativo de contabilidad, tributaria, NIIF y Excel para profesionales
              de Colombia y Latinoamérica.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold tracking-tight text-white">Categorías</h3>
            <ul className="space-y-1.5 text-sm">
              {categories.map((cat) => {
                const tip =
                  cat.description?.trim() ?
                    htmlToPlainText(cat.description).slice(0, 200)
                  : undefined;
                return (
                  <li key={cat._id}>
                    <a
                      href={cat.slug?.current ? `/categoria/${cat.slug.current}` : '#'}
                      className="text-gray-400 transition-colors hover:text-white"
                      title={tip}
                    >
                      {cat.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-base font-semibold tracking-tight text-white">Enlaces</h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href="/conta/quienes-somos"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Quiénes somos
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-gray-400 transition-colors hover:text-white">
                  Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          <p>© {year} Contabilizalo.com — Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
}
