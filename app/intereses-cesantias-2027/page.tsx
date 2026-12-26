import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import {
  AUXILIO_2026,
  LABOR_REVIEWED_AT,
  SMMLV_2026,
  formatPesos,
  minWageEmployerCost,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const c = minWageEmployerCost(2026);
const PLAZO = '31 de enero de 2027';

const PAGE_TITLE = 'Intereses sobre cesantías 2026: plazo y fórmula';
const PAGE_DESCRIPTION = `Intereses de cesantías 2026: 12% anual, pago al trabajador a más tardar el ${PLAZO}. Ejemplo al mínimo ${formatPesos(c.interesesAnual)}.`;
const OG_TITLE = `Intereses cesantías: paga antes del ${PLAZO}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'intereses cesantías 2027',
    'intereses sobre cesantías 2026',
    'hasta cuándo pagan intereses cesantías',
    'cómo calcular intereses de cesantías',
    'plazo intereses cesantías enero',
  ],
  alternates: { canonical: `${getSiteUrl()}/intereses-cesantias-2027` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/intereses-cesantias-2027`,
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function InteresesCesantias2027Page() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const payrollDownloads = resolveCatalogDownloads([
    'nomina',
    'liquidacion-contrato',
  ]);

  const faq = [
    {
      q: '¿Hasta cuándo se pagan los intereses de cesantías de 2026?',
      a: `A más tardar el ${PLAZO}, directamente al trabajador (salvo acuerdo válido de mensualización).`,
    },
    {
      q: '¿Cómo se calculan los intereses sobre cesantías?',
      a: `Regla general: 12% anual sobre las cesantías causadas, o proporcional al tiempo trabajado. Ejemplo mínimo + auxilio año completo: cesantías ${formatPesos(c.cesantiasAnual)} → intereses ${formatPesos(c.interesesAnual)}.`,
    },
    {
      q: '¿Se pueden pagar intereses mensuales (Ley 2466)?',
      a: 'La reforma permite acordar por escrito la mensualización (≈1% mensual sobre la base). Sin acuerdo escrito, aplica el esquema anual con pago en enero.',
    },
    {
      q: '¿Los intereses se consignan al fondo de cesantías?',
      a: 'No. Los intereses se pagan al trabajador. Al fondo van las cesantías (ver guía de consignación).',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/intereses-cesantias-2027`,
      inLanguage: 'es-CO',
      datePublished: '2026-12-16',
      dateModified: LABOR_REVIEWED_AT,
      author: {
        '@type': 'Organization',
        name: 'Contabilizalo.com',
        url: base,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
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
              <a href="/categoria/curso-nomina-y-laboral-gratis-en-video-online" className="hover:text-brand-600">
                Laboral
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Intereses cesantías</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Plazo · {PLAZO}</p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            12% anual sobre las cesantías de 2026, pagados al trabajador. Ejemplo al mínimo +
            auxilio: <strong>{formatPesos(c.interesesAnual)}</strong>.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section
            className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 text-sm text-emerald-950 sm:p-6"
            role="note"
          >
            <p className="font-semibold">Respuesta rápida</p>
            <p className="mt-2 leading-relaxed">
              Intereses = cesantías causadas × 12% (o proporción). Pago en efectivo/transferencia
              al trabajador ≤ <strong>{PLAZO}</strong>. La consignación al fondo es otro plazo (
              <a href="/cesantias-2026-consignacion" className="font-medium underline">
                guía cesantías
              </a>
              ).
            </p>
          </section>

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Ejemplo · mínimo 2026 + auxilio · año completo
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(c.interesesAnual)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              Cesantías {formatPesos(c.cesantiasAnual)} × 12%
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/intereses-cesantias-2027"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo liquidarlos</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                Determina las <strong className="text-slate-800">cesantías 2026</strong> (base ×
                días / 360; base suele incluir auxilio si aplica).
              </li>
              <li>
                Aplica <strong className="text-slate-800">12%</strong> anual o la proporción del
                tiempo laborado.
              </li>
              <li>
                Paga al trabajador a más tardar el <strong className="text-slate-800">{PLAZO}</strong>
                .
              </li>
            </ol>
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">SMMLV 2026</td>
                    <td className="px-4 py-2.5">{formatPesos(SMMLV_2026)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Auxilio 2026</td>
                    <td className="px-4 py-2.5">{formatPesos(AUXILIO_2026)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Cesantías (año completo)</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(c.cesantiasAnual)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Intereses 12%</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(c.interesesAnual)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Ley 2466: mensualización (opcional)</h2>
            <p className="mt-3 text-base text-slate-600">
              La reforma laboral permite acordar por escrito el pago mensual de intereses (1% de
              la base). Eso no elimina la obligación de liquidar bien ni convierte el anticipo de
              cesantías al fondo en “pago al bolsillo”. Sin acuerdo, sigue el 12% anual con tope
              de pago en enero.
            </p>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Liquidar intereses en Excel"
            lead="Nómina y liquidación Contabilizalo con provisión de intereses."
            className="mt-10"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {faq.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
                  {item.q}
                </h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Referencia educativa. Confirma novedades (anticipos, retiros) caso a caso. Revisión:{' '}
            {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/intereses-cesantias-2027" />
        </div>
      </div>
    </>
  );
}
