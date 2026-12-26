import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { getAllCategories, type Category } from '@/lib/sanity';
import MobileMenu from '@/components/MobileMenu';
import SiteFooter from '@/components/SiteFooter';
import SiteHeaderNavDesktop from '@/components/SiteHeaderNavDesktop';
import AdSenseScript from '@/components/AdSenseScript';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { getSiteUrl } from '@/lib/siteUrl';
import { SITE_DEFAULT_DESCRIPTION } from '@/lib/siteDefaultDescription';
import { categoryNavLabel } from '@/lib/navLabels';
import { isUnlistedPublicCategory } from '@/lib/excelCourses';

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
    apple: '/apple-touch-icon.png',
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
  const navCategories = [...categories]
    .filter((category) => !isUnlistedPublicCategory(category.slug?.current))
    .sort((a, b) => categoryNavLabel(a).localeCompare(categoryNavLabel(b), 'es'));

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
        <AdSenseScript />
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
