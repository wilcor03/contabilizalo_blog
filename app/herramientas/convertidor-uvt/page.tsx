import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import UvtConverter from '@/components/UvtConverter';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { roundEt868 } from '@/lib/herramientas/uvt';
import { formatPesos, UVT_2026 } from '@/lib/herramientas/uvt-config.web';
import { UVT_2027_PROYECTADA } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Convertir UVT a pesos colombianos';
const PAGE_DESCRIPTION =
  'Convierte UVT a pesos. La declaración de 2027 usa la UVT 2026 de $52.374. La UVT 2027 sigue en proyecto y el convertidor la marca como no definitiva.';

const EXAMPLES_2026 = [1, 10, 100, 1_400, 4_500] as const;
const EXAMPLES_2027 = [1, 10, 100] as const;

const FAQ = [
  {
    q: '¿Cómo se convierte UVT a pesos colombianos?',
    a: `Multiplica la cantidad de UVT por el valor de la UVT del año. Para la declaración que se presenta en 2027 se usa la UVT 2026, ${formatPesos(UVT_2026)}. Si la norma pide la cifra en pesos, se aproxima como dice el artículo 868 del Estatuto Tributario.`,
  },
  {
    q: '¿Cuánto es 1 UVT en pesos para declarar en 2027?',
    a: `La declaración que se presenta en 2027 corresponde al año gravable 2026. 1 UVT de ese año equivale a ${formatPesos(UVT_2026)}, según la Resolución DIAN 000238 de 2025. La aproximación del artículo 868 deja 1 UVT en ${formatPesos(roundEt868(UVT_2026))}.`,
  },
  {
    q: '¿Cuánto vale la UVT 2027?',
    a: `La UVT 2027 sigue en proyecto. El proyecto de resolución de la DIAN del 25 de noviembre de 2026 la propone en ${formatPesos(UVT_2027_PROYECTADA)}. Esa cifra sirve para simular en el convertidor y queda marcada como no definitiva hasta la resolución.`,
  },
  {
    q: '¿Cómo paso pesos a UVT?',
    a: `Divide el valor en pesos entre la UVT del año. ${formatPesos(1_000_000)} divididos entre ${formatPesos(UVT_2026)} dan cerca de ${(1_000_000 / UVT_2026).toLocaleString('es-CO', { maximumFractionDigits: 2 })} UVT, con la UVT de la declaración que se presenta en 2027.`,
  },
  {
    q: '¿Qué UVT uso para declarar renta en 2027?',
    a: 'La del año gravable que se declara. La declaración que se presenta en 2027 corresponde al año gravable 2026 y usa la UVT 2026. Los topes nuevos del año gravable 2027 se miden con la UVT 2027, y esa declaración se presenta en 2028.',
  },
  {
    q: '¿La sanción mínima son exactamente 10 UVT en pesos?',
    a: `La norma habla de 10 UVT. Con la UVT 2026, 10 × ${formatPesos(UVT_2026)} = ${formatPesos(10 * UVT_2026)}. Con la aproximación del artículo 868, el resultado queda en ${formatPesos(roundEt868(10 * UVT_2026))}. Una sanción que se liquide en 2027 usará la UVT 2027 cuando la resolución esté publicada.`,
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'convertir uvt a pesos colombianos',
    'convertir uvt a pesos',
    'uvt a pesos',
    'convertidor uvt',
    'uvt 2027 a pesos',
    'uvt 2026 a pesos',
    'calculadora uvt a pesos',
    'pasar pesos a uvt',
    'cuánto es una uvt en pesos',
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
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
  },
};

function EquivalenceTable({
  uvtValue,
  rows,
  projected,
}: {
  uvtValue: number;
  rows: readonly number[];
  projected?: boolean;
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">UVT</th>
            <th className="px-4 py-3">Valor exacto</th>
            <th className="px-4 py-3">Aproximado</th>
            <th className="px-4 py-3">Dónde se usa</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((uvt) => {
            const exact = uvt * uvtValue;
            const uso = projected
              ? uvt === 1
                ? 'Unidad del proyecto 2027'
                : uvt === 10
                  ? 'Sanción mínima, art. 639, en simulación'
                  : 'Conversión de ejemplo'
              : uvt === 1
                ? 'Unidad'
                : uvt === 10
                  ? 'Sanción mínima, art. 639'
                  : uvt === 100
                    ? 'Conversión de ejemplo'
                    : uvt === 1_400
                      ? 'Tope de ingresos, declaración de 2027'
                      : 'Tope de patrimonio, declaración de 2027';
            return (
              <tr key={uvt} className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-medium text-slate-900">
                  {uvt.toLocaleString('es-CO')}
                </td>
                <td className="px-4 py-2.5 whitespace-nowrap">{formatPesos(exact)}</td>
                <td className="px-4 py-2.5 whitespace-nowrap font-semibold">
                  {formatPesos(roundEt868(exact))}
                </td>
                <td className="px-4 py-2.5 text-slate-600">{uso}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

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
      alternateName: ['Convertidor UVT', 'Calculadora UVT a pesos', 'UVT a pesos'],
      url: `${base}/herramientas/convertidor-uvt`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Herramientas', item: `${base}/herramientas` },
        {
          '@type': 'ListItem',
          position: 3,
          name: PAGE_TITLE,
          item: `${base}/herramientas/convertidor-uvt`,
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
            <li className="text-gray-600">Convertir UVT a pesos</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · declaración 2027</p>
          <h1 className="page-title mt-4">Convertir UVT a pesos colombianos</h1>
          <p className="page-lead">
            Para convertir UVT a pesos, multiplica las UVT por el valor del año. La declaración
            de renta que se presenta en 2027 usa la UVT 2026: 1 UVT son{' '}
            <strong>{formatPesos(UVT_2026)}</strong>. La UVT 2027 sigue en proyecto, en{' '}
            {formatPesos(UVT_2027_PROYECTADA)}, y la calculadora la marca como no definitiva.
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
            <h2 className="section-title--ruled">Cómo pasar UVT a pesos</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>
                Elige el año de la UVT. La declaración que se presenta en 2027 usa la UVT 2026.
              </li>
              <li>
                Multiplica la cantidad de UVT por ese valor. Con la UVT 2026, 100 UVT son{' '}
                {formatPesos(100 * UVT_2026)}.
              </li>
              <li>
                Si necesitas la cifra que se usa como tope o sanción en pesos, aplica la
                aproximación del artículo 868. En ese ejemplo queda{' '}
                {formatPesos(roundEt868(100 * UVT_2026))}.
              </li>
              <li>Para el camino inverso, divide los pesos entre la UVT del mismo año.</li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico: artículo 868</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El artículo 868 del Estatuto Tributario crea la UVT y dice:{' '}
              <em className="italic">
                «La UVT es la medida de valor que permite ajustar los valores contenidos en las
                disposiciones relativas a los impuestos y obligaciones administrados por la
                Dirección de Impuestos y Aduanas Nacionales»
              </em>
              . La DIAN publica el valor antes del 1 de enero de cada año.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cuando una cifra en UVT se pasa a pesos, el mismo artículo ordena aproximar:{' '}
              <em className="italic">
                «Cuando las normas tributarias expresadas en UVT se conviertan en valores
                absolutos, se empleará el procedimiento de aproximaciones que se señala a
                continuación, a fin de obtener cifras enteras y de fácil operación»
              </em>
              . Hasta $100, al peso más cercano. Entre $100 y $10.000, al múltiplo de cien. Por
              encima de $10.000, al múltiplo de mil.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El convertidor muestra primero la multiplicación exacta. Debajo aparece la cifra
              aproximada. El valor oficial, la tabla y el estado de la UVT 2027 están en{' '}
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
            <h2 className="section-title--ruled">
              UVT 2026 en pesos: la que usa la declaración de 2027
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Estas equivalencias usan la UVT 2026 de {formatPesos(UVT_2026)}. Esa es la UVT
              del año gravable 2026, que se declara en 2027. La columna aproximada aplica el
              artículo 868.
            </p>
            <EquivalenceTable uvtValue={UVT_2026} rows={EXAMPLES_2026} />
            <p className="mt-3 text-sm text-slate-500">
              Los pagos de 2026 se cierran con esta misma UVT. La tabla de retención de esos
              pagos está en{' '}
              <a
                href="/tabla-retencion-en-la-fuente-excel"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de retención en Excel
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">UVT 2027 en pesos: cifra del proyecto</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El proyecto de resolución de la DIAN del 25 de noviembre de 2026 propone la UVT
              2027 en {formatPesos(UVT_2027_PROYECTADA)}. La tabla siguiente sirve para
              simular. La cifra queda sujeta a la resolución que la DIAN publique antes del 1
              de enero de 2027.
            </p>
            <EquivalenceTable
              uvtValue={UVT_2027_PROYECTADA}
              rows={EXAMPLES_2027}
              projected
            />
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              En los pagos de 2027, la retención laboral empieza en 65 UVT al mes. Los topes
              del año gravable 2027 incluyen 1.040 UVT. Esos valores se leen en UVT mientras
              la UVT 2027 siga en proyecto. El detalle está en{' '}
              <a
                href="/tabla-retencion-laboral"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de retención en la fuente 2027
              </a>{' '}
              y en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta en 2027
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué UVT corresponde a cada cálculo</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Los topes de una declaración se convierten con la UVT del año gravable. Quien
              declara en 2027 el año 2026 usa {formatPesos(UVT_2026)}. Con esa UVT, 1.400 UVT
              son {formatPesos(1_400 * UVT_2026)} y 4.500 UVT son{' '}
              {formatPesos(4_500 * UVT_2026)}.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Una sanción o una retención del calendario 2027 se mira con la UVT 2027, cuando
              la resolución esté publicada. Mientras tanto, el convertidor permite simular con
              el proyecto. Para comparar ingresos y patrimonio de la declaración que se
              presenta en 2027 está la{' '}
              <a
                href="/herramientas/topes-renta-uvt"
                className="font-medium text-brand-700 hover:underline"
              >
                calculadora de topes para declarar renta
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a href="/valor-uvt-colombia" className="font-medium text-brand-700 hover:underline">
              Valor UVT Colombia
            </a>
            {' · '}
            <a
              href="/herramientas/sancion-minima-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Sanción mínima UVT
            </a>
            {' · '}
            <a
              href="/herramientas/topes-renta-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Topes para declarar renta
            </a>
            {' · '}
            <a
              href="/quien-declara-renta-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Quién declara renta en 2027
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
            </a>
          </p>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Herramienta educativa. No es asesoría tributaria. Fuentes: Estatuto Tributario,
            artículos 639 y 868; Resolución DIAN 000238 de 2025, UVT 2026 de{' '}
            {formatPesos(UVT_2026)}. Proyecto de resolución DIAN del 25 de noviembre de 2026,
            UVT 2027 propuesta en {formatPesos(UVT_2027_PROYECTADA)}, sin resolución
            definitiva al 26 de diciembre de 2026.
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
