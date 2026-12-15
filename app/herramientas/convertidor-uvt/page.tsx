import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import UvtConverter from '@/components/UvtConverter';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { formatPesos, UVT_2026 } from '@/lib/herramientas/uvt-config.web';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Convertidor UVT a pesos Colombia';
const PAGE_DESCRIPTION = `Convierte UVT a pesos y pesos a UVT. UVT 2026 = ${formatPesos(UVT_2026)}. Sanción mínima 10 UVT y topes de renta. Gratis en Contabilizalo.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'convertidor uvt',
    'uvt a pesos',
    'cuánto es una uvt 2026',
    'sanción mínima uvt',
    'uvt colombia',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/convertidor-uvt` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/convertidor-uvt`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function ConvertidorUvtPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      url: `${base}/herramientas/convertidor-uvt`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cuánto vale la UVT en 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `La UVT 2026 es ${formatPesos(UVT_2026)}, fijada por la DIAN (Resolución 000238 de 2025).`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo paso UVT a pesos?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Multiplica la cantidad de UVT por el valor de la UVT del año. En esta herramienta el cálculo es automático.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué es la sanción mínima en UVT?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La sanción mínima tributaria equivale a 10 UVT (art. 639 del Estatuto Tributario). El valor en pesos cambia cada año con la UVT; la DIAN puede aplicar reglas de aproximación.',
          },
        },
      ],
    },
  ];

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
            <li className="text-gray-600">Convertidor UVT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">Convertidor UVT a pesos</h1>
          <p className="page-lead">
            Pasa UVT a pesos colombianos (y al revés) con la UVT {formatPesos(UVT_2026)} de 2026.
            Incluye atajos de sanción mínima y topes de renta.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <UvtConverter />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué es la UVT</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La Unidad de Valor Tributario (UVT) es la medida que usa la DIAN para expresar topes,
              sanciones y muchos valores del Estatuto Tributario. Se actualiza cada año según el
              IPC (art. 868 ET).
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              En 2026 la UVT es <strong>{formatPesos(UVT_2026)}</strong>. Si trabajas liquidaciones
              del año gravable anterior, confirma qué UVT aplica a ese periodo. Tabla de valores y
              proyecto 2027:{' '}
              <a href="/valor-uvt-colombia" className="font-medium text-brand-700 hover:underline">
                valor UVT Colombia
              </a>
              .
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplos rápidos (UVT 2026)</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                1 UVT = {formatPesos(UVT_2026)}
              </li>
              <li>
                10 UVT (sanción mínima de referencia) = {formatPesos(10 * UVT_2026)}
              </li>
              <li>
                1.400 UVT ≈ {formatPesos(1400 * UVT_2026)} (tope frecuente de ingresos en renta PN)
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cuánto vale la UVT en 2026?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              {formatPesos(UVT_2026)} (Resolución DIAN 000238 de 2025).
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cómo paso UVT a pesos?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Multiplica las UVT por el valor de la UVT del año. Arriba el convertidor lo hace al
              escribir.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿La sanción mínima son exactamente 10 UVT en pesos?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              La norma habla de 10 UVT; en la práctica la DIAN puede redondear. Usa el atajo como
              referencia y verifica el acto administrativo vigente.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/valor-uvt-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Valor UVT 2026 (tabla oficial)
            </a>
            {' · '}
            <a
              href="/quien-declara-renta-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Quién declara renta
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Descargas Excel
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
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
