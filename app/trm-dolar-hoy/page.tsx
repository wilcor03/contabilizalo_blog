import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import TrmTrendChart from '@/components/TrmTrendChart';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { getSiteUrl } from '@/lib/siteUrl';
import { fetchTrmSnapshot, formatCop, formatTrmRate } from '@/lib/trm';

export const revalidate = 3600;

const PAGE_TITLE = 'TRM Colombia hoy';
const PAGE_DESCRIPTION =
  'TRM Colombia hoy: valor oficial del dólar (COP/USD), vigencia, conversiones rápidas y gráfica de tendencia. Fuente: Superintendencia Financiera / datos.gov.co.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'trm colombia hoy',
    'trm hoy',
    'dólar hoy colombia',
    'tasa representativa del mercado',
    'trm dólar',
    'precio dólar oficial colombia',
  ],
  alternates: { canonical: `${getSiteUrl()}/trm-dolar-hoy` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/trm-dolar-hoy`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-default.jpg'],
  },
};

function formatDayEs(isoDay: string): string {
  if (!isoDay) return '—';
  const d = new Date(`${isoDay}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDay;
  return d.toLocaleDateString('es-CO', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

const HISTORY_LIMIT = 45;
const TABLE_ROWS = 15;

export default async function TrmDolarHoyPage() {
  const snap = await fetchTrmSnapshot(HISTORY_LIMIT);
  const trm = snap.current;
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${base}/trm-dolar-hoy`,
    inLanguage: 'es-CO',
    isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
    about: {
      '@type': 'Thing',
      name: 'Tasa Representativa del Mercado (TRM)',
    },
    ...(trm
      ? {
          mainEntity: {
            '@type': 'ExchangeRateSpecification',
            currency: 'USD',
            currentExchangeRate: {
              '@type': 'UnitPriceSpecification',
              price: trm.valor,
              priceCurrency: 'COP',
            },
          },
        }
      : {}),
  };

  const prev = snap.recent[1];
  const delta = trm && prev ? trm.valor - prev.valor : null;
  const deltaPct = trm && prev && prev.valor ? (delta! / prev.valor) * 100 : null;

  const chartPoints = [...snap.recent]
    .reverse()
    .map((r) => ({ date: r.vigenciaDesde, value: r.valor }));

  const tableRows = snap.recent.slice(0, TABLE_ROWS);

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
              <a href="/guias/contabilidad-excel-tributaria" className="hover:text-brand-600">
                Contabilidad, Excel y Tributaria
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">TRM Colombia hoy</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Consulta rápida</p>
          <h1 className="page-title mt-4">TRM Colombia hoy</h1>
          <p className="page-lead">
            Valor oficial de la Tasa Representativa del Mercado (COP por 1 USD). Referencia para
            contabilidad, contratos y liquidaciones — no es la tasa de ventanilla de un banco.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          {snap.error ? (
            <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {snap.error} Puedes reintentar más tarde o consultar el portal de datos abiertos.
            </p>
          ) : null}

          {trm ? (
            <section
              aria-labelledby="trm-valor-heading"
              className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 id="trm-valor-heading" className="sr-only">
                Valor vigente
              </h2>
              <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                TRM vigente
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                ${formatTrmRate(trm.valor)}
                <span className="ml-2 text-lg font-semibold text-slate-500">COP</span>
              </p>
              <p className="mt-3 text-sm text-slate-600">
                Vigencia: {formatDayEs(trm.vigenciaDesde)}
                {trm.vigenciaHasta !== trm.vigenciaDesde
                  ? ` → ${formatDayEs(trm.vigenciaHasta)}`
                  : ''}
              </p>
              {delta != null && deltaPct != null ? (
                <p className="mt-2 text-sm text-slate-600">
                  Vs. registro anterior:{' '}
                  <span
                    className={
                      delta === 0
                        ? 'font-semibold text-slate-700'
                        : delta > 0
                          ? 'font-semibold text-rose-700'
                          : 'font-semibold text-emerald-700'
                    }
                  >
                    {delta > 0 ? '+' : ''}
                    {formatTrmRate(delta)} ({deltaPct > 0 ? '+' : ''}
                    {deltaPct.toFixed(2)}%)
                  </span>
                </p>
              ) : null}

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[1, 10, 100].map((usd) => (
                  <div
                    key={usd}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
                  >
                    <p className="text-xs uppercase tracking-wide text-slate-400">{usd} USD</p>
                    <p className="mt-1 font-display text-lg font-bold text-slate-900">
                      {formatCop(trm.valor * usd, 0)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <p className="mt-6 text-slate-600">
              No hay un valor de TRM disponible en este momento.
            </p>
          )}

          <ShareBar title={PAGE_TITLE} url="/trm-dolar-hoy" lead="Comparte esta consulta" />

          {chartPoints.length > 1 ? (
            <section className="mt-10">
              <h2 className="section-title--ruled">Tendencia reciente</h2>
              <TrmTrendChart points={chartPoints} className="mt-4" />
            </section>
          ) : null}

          {tableRows.length > 1 ? (
            <section className="mt-10">
              <h2 className="section-title--ruled">Histórico reciente</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Vigencia desde</th>
                      <th className="px-4 py-3 font-semibold">Hasta</th>
                      <th className="px-4 py-3 font-semibold">TRM (COP)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((row) => (
                      <tr
                        key={`${row.vigenciaDesde}-${row.valor}`}
                        className="border-t border-slate-100"
                      >
                        <td className="px-4 py-2.5">{row.vigenciaDesde}</td>
                        <td className="px-4 py-2.5">{row.vigenciaHasta}</td>
                        <td className="px-4 py-2.5 font-medium">
                          ${formatTrmRate(row.valor)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10 prose-none">
            <h2 className="section-title--ruled">Qué es la TRM</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La TRM la certifica la Superintendencia Financiera con base en operaciones del
              mercado cambiario. Sirve como referencia oficial del peso frente al dólar. En
              fines de semana o festivos, un mismo valor suele cubrir varios días
              (vigenciadesde → vigenciahasta).
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Fuente de datos:{' '}
              <a
                href="https://www.datos.gov.co/resource/32sa-8pi3.json"
                className="font-medium text-brand-700 hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                datos.gov.co (dataset TRM)
              </a>
              . Esta página se actualiza aproximadamente cada hora.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Es el mismo precio del dólar en el banco?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Bancos y casas de cambio usan tasas de compra/venta distintas. La TRM es la
              referencia oficial de mercado.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Puedo usarla en facturación o asientos?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Sí como referencia contable/cambiaria cuando la norma o tu política lo indiquen.
              Conserva la fecha de la TRM junto al valor.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            ¿Nómina o conciliación?{' '}
            <a
              href="/salario-minimo-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Salario mínimo y aportes
            </a>
            {' · '}
            <a
              href="/formato-conciliacion-bancaria-excel-gratis"
              className="font-medium text-brand-700 hover:underline"
            >
              Conciliación bancaria
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Repositorio /descargas
            </a>
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/trm-dolar-hoy" />
        </div>
      </div>
    </>
  );
}
