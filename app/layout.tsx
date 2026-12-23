import type { Metadata } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { getAllCategories, type Category } from '@/lib/sanity';
import MobileMenu from '@/components/MobileMenu';
import SiteHeaderNavDesktop from '@/components/SiteHeaderNavDesktop';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { htmlToPlainText } from '@/lib/sanitizeHtml';
import { getSiteUrl } from '@/lib/siteUrl';
import { SITE_DEFAULT_DESCRIPTION } from '@/lib/siteDefaultDescription';
import { categoryNavLabel } from '@/lib/navLabels';

/**
 * Display vía next/font. Body (Source Sans 3) por <link>: evita fallos del
 * loader de Google Fonts en build (TypeError null en next/font google).
 * Body usa display=optional para reducir CLS CrUX en móvil.
 */
const fontDisplay = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'optional',
  variable: '--font-display',
  weight: ['500', '600', '700', '800'],
  adjustFontFallback: true,
});

const siteUrl = getSiteUrl();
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
    categoryNavLabel(a).localeCompare(categoryNavLabel(b), 'es')
  );

  return (
    <html lang="es" className={`${fontDisplay.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&display=optional"
          rel="stylesheet"
        />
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
      <body className="font-sans antialiased">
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
        <main className="page-shell min-h-[50vh]">{children}</main>
        <SiteFooter categories={navCategories} />
      </body>
    </html>
  );
}

function SiteHeader({ categories }: { categories: Category[] }) {
  return (
    <header className="site-header">
      <div className="site-header__shell site-header__shell--wide">
        <a href="/" className="site-header__logo" aria-label="ConTabilizalo.com — Inicio">
          <span className="site-header__logo-badge" aria-hidden>
            C
          </span>
          <span className="site-header__logo-text">
            <span className="site-header__logo-mark">ConTabilizalo</span>
            <span className="site-header__logo-tld">.com</span>
          </span>
        </a>
        <div className="site-header__nav-wrap">
          <MobileMenu categories={categories} />
          <SiteHeaderNavDesktop categories={categories} />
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
              Blog educativo de contabilidad, tributaria, NIIF y Excel para Colombia y Latinoamérica.
              Creador de <a href="/admix" className="text-sky-300 transition-colors hover:text-white">ADMIX</a>,
              plantilla de inventarios en Excel.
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
                const label = categoryNavLabel(cat);
                return (
                  <li key={cat._id}>
                    <a
                      href={cat.slug?.current ? `/categoria/${cat.slug.current}` : '#'}
                      className="text-gray-400 transition-colors hover:text-white"
                      title={tip || label}
                    >
                      {label}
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
                  href="/admix"
                  className="font-medium text-sky-300 transition-colors hover:text-white"
                  title="Plantilla Excel ADMIX — FREE y PRO"
                >
                  ADMIX FREE / PRO
                </a>
              </li>
              <li>
                <a
                  href="/cursos/certificados"
                  className="text-gray-400 transition-colors hover:text-white"
                  title="Cursos de contabilidad y Excel en Udemy"
                >
                  Cursos en Udemy
                </a>
              </li>
              <li>
                <a
                  href="/herramientas"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Herramientas
                </a>
              </li>
              <li>
                <a
                  href="/consultas"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Consultas
                </a>
              </li>
              <li>
                <a
                  href="/descargas"
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Descargas / Plantillas Excel
                </a>
              </li>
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
