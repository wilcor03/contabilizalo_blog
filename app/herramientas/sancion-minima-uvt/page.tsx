import type { Metadata } from 'next';
import {
  AdSenseBanner,
  AdSenseInArticle,
} from '@/components/AdSense';
import UvtSanctionCalculator from '@/components/UvtSanctionCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { formatPesos, UVT_2026 } from '@/lib/herramientas/uvt-config.web';
import { uvtToCopRounded } from '@/lib/herramientas/uvt';
import { getSiteUrl } from '@/lib/siteUrl';

const sancion = uvtToCopRounded(10, UVT_2026);
const PAGE_TITLE = 'Calculadora sanción mínima UVT Colombia';
const PAGE_DESCRIPTION = `Calcula la sanción mínima tributaria en pesos: 10 UVT ≈ ${formatPesos(sancion)} en 2026. Cambia la cantidad de UVT y obtén el valor con aproximación art. 868 ET.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'sanción mínima uvt',
    '10 uvt en pesos',
    'calculadora sanción dian',
    'uvt a pesos sanción',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/sancion-minima-uvt` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/sancion-minima-uvt`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function SancionMinimaUvtPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: PAGE_TITLE,
    url: `${base}/herramientas/sancion-minima-uvt`,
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
            <li className="text-gray-600">Sanción mínima UVT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">Sanción mínima en UVT → pesos</h1>
          <p className="page-lead">
            <strong>Respuesta corta:</strong> la referencia más citada es{' '}
            <strong>10 UVT ≈ {formatPesos(sancion)}</strong> en 2026 (tras aproximación). Usa la
            calculadora para otros montos; confirma el artículo de tu sanción.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <UvtSanctionCalculator />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo se calcula</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>
                Multiplica las UVT por el valor del año ({formatPesos(UVT_2026)} en 2026).
              </li>
              <li>
                Aproxima según el art. 868 ET (peso / $100 / $1.000 según el monto).
              </li>
              <li>
                Tabla completa y proyecto 2027:{' '}
                <a
                  href="/valor-uvt-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  valor UVT Colombia
                </a>
                .
              </li>
            </ol>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Límite importante</h2>
            <p className="mt-4 text-base text-slate-600">
              Esta herramienta es pedagógica. El acto administrativo o la norma específica de tu
              sanción puede usar otra base (más de 10 UVT) o redondeos distintos. No sustituye
              asesoría ni el texto DIAN.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/sancion-por-extemporaneidad-en-las-declaraciones-tributarias"
              className="font-medium text-brand-700 hover:underline"
            >
              Sanción por extemporaneidad
            </a>
            {' · '}
            <a
              href="/valor-uvt-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Valor UVT 2026
            </a>
            {' · '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Convertidor UVT
            </a>
            {' · '}
            <a
              href="/herramientas/topes-renta-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Topes renta UVT
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Descargas Excel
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
