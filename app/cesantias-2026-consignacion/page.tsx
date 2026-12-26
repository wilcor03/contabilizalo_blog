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
  calcularPrima,
  formatPesos,
  minWageEmployerCost,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const c = minWageEmployerCost(2026);
const PLAZO = '15 de febrero de 2027';
const medioAno = calcularPrima(c.basePrestaciones, 180);

const PAGE_TITLE = 'Cesantías 2026: liquidación y consignación al fondo';
const PAGE_DESCRIPTION = `Cesantías causadas en 2026: fórmula, ejemplo al mínimo (${formatPesos(c.cesantiasAnual)}) y consignación al fondo a más tardar el ${PLAZO}.`;
const OG_TITLE = `Cesantías 2026: consigna antes del ${PLAZO}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'cesantías 2026 consignación',
    'hasta cuándo consignar cesantías 2027',
    'cómo liquidar cesantías Colombia',
    'cesantías salario mínimo 2026',
    'fecha consignación cesantías febrero',
  ],
  alternates: { canonical: `${getSiteUrl()}/cesantias-2026-consignacion` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/cesantias-2026-consignacion`,
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function Cesantias2026ConsignacionPage() {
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
      q: '¿Hasta cuándo se consignan las cesantías de 2026?',
      a: `A más tardar el ${PLAZO} (el 14 de febrero es domingo; el vencimiento se traslada al siguiente día hábil). Van al fondo elegido por el trabajador.`,
    },
    {
      q: '¿Cuánto son las cesantías de un mínimo con auxilio en 2026?',
      a: `Año completo: ${formatPesos(c.cesantiasAnual)} (base ${formatPesos(c.basePrestaciones)}). Medio año ≈ ${formatPesos(medioAno)}.`,
    },
    {
      q: '¿Las cesantías mensuales de la Ley 2466 reemplazan la consignación de febrero?',
      a: 'No automáticamente. La consignación anticipada mensual (8,33%) es una modalidad opcional sujeta a reglamentación/PILA. La regla general sigue siendo liquidar al 31 de diciembre y consignar en febrero.',
    },
    {
      q: '¿Los intereses también van al fondo?',
      a: 'No. Los intereses se pagan al trabajador (plazo 31 ene 2027). Ver guía de intereses.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/cesantias-2026-consignacion`,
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
            <li className="text-gray-600">Cesantías 2026</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Consignación · {PLAZO}</p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            Liquida al 31 de diciembre de 2026 y consigna al fondo. Ejemplo mínimo + auxilio año
            completo: <strong>{formatPesos(c.cesantiasAnual)}</strong>.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section
            className="rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 text-sm text-emerald-950 sm:p-6"
            role="note"
          >
            <p className="font-semibold">Dos plazos distintos</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
              <li>
                <strong>Intereses</strong> → al trabajador ≤ 31 ene 2027 (
                <a href="/intereses-cesantias-2027" className="font-medium underline">
                  guía
                </a>
                ).
              </li>
              <li>
                <strong>Cesantías</strong> → al fondo ≤ {PLAZO}.
              </li>
            </ul>
          </section>

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Ejemplo · mínimo 2026 + auxilio · año completo
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(c.cesantiasAnual)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              Base {formatPesos(SMMLV_2026)} + {formatPesos(AUXILIO_2026)} ={' '}
              {formatPesos(c.basePrestaciones)}
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/cesantias-2026-consignacion"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Paso a paso</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                Define la <strong className="text-slate-800">base</strong> (salario + auxilio
                cuando aplica + variables salariales).
              </li>
              <li>
                Calcula <strong className="text-slate-800">base × días / 360</strong> con corte
                31-dic-2026 (o fracción si ingresó/retiró en el año).
              </li>
              <li>Resta anticipos legalmente autorizados y revisa consignaciones mensuales si las hay.</li>
              <li>
                Consigna en el fondo de cada trabajador a más tardar el{' '}
                <strong className="text-slate-800">{PLAZO}</strong>.
              </li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplos rápidos</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Caso</th>
                    <th className="px-4 py-3">Cesantías</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Año completo + auxilio</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(c.cesantiasAnual)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Medio año (180 días) + auxilio</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(medioAno)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Año completo sin auxilio</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(SMMLV_2026)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Reforma laboral: consignación mensual</h2>
            <p className="mt-3 text-base text-slate-600">
              La Ley 2466 permite aportar mensualmente al fondo el 8,33% de la base como
              consignación anticipada. No es pago parcial al trabajador ni sustituye, por sí sola,
              el control de cierre anual. Mientras la operación en PILA/reglamentación no esté
              clara en tu caso, liquida y consigna con la regla general de febrero.
            </p>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Provisiones y liquidación en Excel"
            lead="Nómina y liquidación de contrato Contabilizalo (parámetros 2026)."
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
            Referencia educativa. Verifica fondos, anticipos y novedades por trabajador. Revisión:{' '}
            {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/cesantias-2026-consignacion" />
        </div>
      </div>
    </>
  );
}
