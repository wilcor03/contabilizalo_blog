import type { Metadata } from 'next';
import {
  AdSenseBanner,
  AdSenseInArticle,
} from '@/components/AdSense';
import RentaTopesChecker from '@/components/RentaTopesChecker';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Calculadora topes renta UVT Colombia';
const PAGE_DESCRIPTION =
  'Compara tus ingresos y patrimonio con los topes en UVT (1.400 y 4.500) para saber si podrías estar obligado a declarar renta. Gratis, interactivo.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'topes renta uvt',
    'quién declara renta calculadora',
    '1400 uvt',
    '4500 uvt patrimonio',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/topes-renta-uvt` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/topes-renta-uvt`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function TopesRentaUvtPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: PAGE_TITLE,
    url: `${base}/herramientas/topes-renta-uvt`,
    applicationCategory: 'FinanceApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
    description: PAGE_DESCRIPTION,
    inLanguage: 'es-CO',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-blog py-8">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-brand-600">
                Inicio
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/herramientas" className="hover:text-brand-600">
                Herramientas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Topes renta UVT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">Topes de renta en UVT (chequeo)</h1>
          <p className="page-lead">
            Digita ingresos/compras y patrimonio bruto del <strong>año gravable</strong>. La
            herramienta compara contra 1.400 UVT y 4.500 UVT. Basta un tope para revisar
            obligación — confirma siempre con la guía completa.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <RentaTopesChecker />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Por qué no basta un párrafo de IA</h2>
            <p className="mt-4 text-base text-slate-600">
              Los topes cambian con la UVT del año gravable y hay más criterios (consignaciones,
              consumos, etc.). Esta calculadora te obliga a <strong>meter tus cifras</strong> y
              ver el resultado; la explicación normativa está en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              .
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/valor-uvt-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Valor UVT
            </a>
            {' · '}
            <a
              href="/herramientas/sancion-minima-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Sanción mínima UVT
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Descargas
            </a>
          </p>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
