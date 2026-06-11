import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { getAllCategories, type Category } from '@/lib/sanity';
import MobileMenu from '@/components/MobileMenu';
import SiteHeaderNavDesktop from '@/components/SiteHeaderNavDesktop';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { htmlToPlainText } from '@/lib/sanitizeHtml';
import { getSiteUrl } from '@/lib/siteUrl';
import { SITE_DEFAULT_DESCRIPTION } from '@/lib/siteDefaultDescription';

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
  description: SITE_DEFAULT_DESCRIPTION,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'Contabilizalo.com',
    url: siteUrl,
    title: 'Contabilizalo.com — Blog de Contabilidad y Finanzas',
    description: SITE_DEFAULT_DESCRIPTION,
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Contabilizalo.com — Blog de contabilidad, NIIF, Excel y tributación',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contabilizalo.com — Blog de Contabilidad y Finanzas',
    description: SITE_DEFAULT_DESCRIPTION,
    images: ['/og-default.jpg'],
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
        <link rel="preconnect" href="https://cdn.sanity.io" crossOrigin="anonymous" />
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

  return (
    <header className="site-header">
      <div className="site-header__shell">
        <a href="/" className="site-header__logo" aria-label="ConTabilizalo.com — Inicio">
          <span className="site-header__logo-mark">ConTabilizalo</span>
          <span className="site-header__logo-tld">.com</span>
        </a>
        <span className="site-header__divider hidden shrink-0 text-slate-300 md:inline" aria-hidden>
          |
        </span>
        <div className="site-header__nav-wrap">
          <MobileMenu categories={categories} />
          <SiteHeaderNavDesktop visible={visible} rest={rest} />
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
