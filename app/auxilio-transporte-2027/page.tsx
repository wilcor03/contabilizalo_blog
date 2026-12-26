import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import NormativeStatusBanner from '@/components/NormativeStatusBanner';
import ShareBar from '@/components/ShareBar';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import {
  AUXILIO_2026,
  AUXILIO_2027,
  AUXILIO_2027_PCT,
  LABOR_REVIEWED_AT,
  SMMLV_2026,
  SMMLV_2027,
  SMMLV_2027_CON_AUXILIO,
  derived2027,
  formatPesos,
  formatPct,
  isSmmlv2027Vigente,
  smmlv2027ColumnLabel,
  smmlv2027DisclaimerShort,
  smmlv2027Eyebrow,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const pctAuxilio = (AUXILIO_2027_PCT * 100).toLocaleString('es-CO', {
  maximumFractionDigits: 2,
});

/** Trends: «auxilio de transporte 20XX» / «cuánto es el auxilio…». Title sin brand (layout). */
const PAGE_TITLE = 'Cuánto es el auxilio de transporte 2027';
const PAGE_DESCRIPTION = `Auxilio de transporte 2027: ${formatPesos(AUXILIO_2027)} (+${pctAuxilio}%). Tope 2 SMMLV. Mínimo + auxilio ${formatPesos(SMMLV_2027_CON_AUXILIO)}. ${isSmmlv2027Vigente() ? 'Vigente.' : 'Anuncio; pendiente decreto.'}`;
const OG_TITLE = `${PAGE_TITLE}: ${formatPesos(AUXILIO_2027)}`;
const OG_IMAGE = '/images/consultas/salario-minimo-2027-hero.jpg';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'auxilio de transporte 2027',
    'cuánto es el auxilio de transporte 2027',
    'auxilio de transporte 2027 colombia',
    'subsidio de transporte 2027',
    'auxilio transporte salario mínimo',
    'tope 2 salarios mínimos auxilio',
  ],
  alternates: { canonical: `${getSiteUrl()}/auxilio-transporte-2027` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/auxilio-transporte-2027`,
    images: [
      {
        url: OG_IMAGE,
        width: 1376,
        height: 768,
        alt: `Auxilio de transporte 2027 Colombia ${formatPesos(AUXILIO_2027)}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function AuxilioTransporte2027Page() {
  const d = derived2027();
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const payrollDownloads = resolveCatalogDownloads(['nomina', 'liquidacion-contrato']);

  const faq = [
    {
      q: '¿Cuánto es el auxilio de transporte 2027 en Colombia?',
      a: isSmmlv2027Vigente()
        ? `El auxilio de transporte 2027 es ${formatPesos(AUXILIO_2027)} (+${pctAuxilio}% frente a ${formatPesos(AUXILIO_2026)}).`
        : `Según el anuncio de concertación del 15 de diciembre de 2026, el auxilio queda en ${formatPesos(AUXILIO_2027)} (+${pctAuxilio}% frente a ${formatPesos(AUXILIO_2026)}). Falta el decreto en Diario Oficial.`,
    },
    {
      q: '¿Quién tiene derecho al auxilio de transporte?',
      a: `Regla habitual: trabajadores que devengan hasta 2 SMMLV. Con el SMMLV 2027 (${formatPesos(SMMLV_2027)}), el tope es ${formatPesos(d.topeAuxilio)}. Confirma tu caso (teletrabajo / trabajo en casa pueden usar auxilio de conectividad con reglas propias).`,
    },
    {
      q: '¿El auxilio de transporte es salario?',
      a: 'Para varios efectos laborales no se considera salario, pero sí suele entrar en la base de prima y cesantías cuando aplica. No entra en vacaciones ni, en la práctica simplificada, en la base de indemnización art. 64.',
    },
    {
      q: '¿Cuánto es el mínimo + auxilio en 2027?',
      a: `${formatPesos(SMMLV_2027)} + ${formatPesos(AUXILIO_2027)} = ${formatPesos(SMMLV_2027_CON_AUXILIO)}, solo si el trabajador tiene derecho al auxilio.`,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/auxilio-transporte-2027`,
      inLanguage: 'es-CO',
      dateModified: LABOR_REVIEWED_AT,
      datePublished: '2026-12-15',
      isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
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
            <li>
              <a href="/salario-minimo-colombia" className="hover:text-brand-600">
                Salario mínimo
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Auxilio 2027</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">{smmlv2027Eyebrow()}</p>
          <h1 className="page-title mt-4">
            Cuánto es el auxilio de transporte 2027 en Colombia
          </h1>
          <p className="page-lead">
            +{pctAuxilio}% vs. 2026 ({formatPesos(AUXILIO_2026)}). Tope habitual: hasta 2 SMMLV.
            {isSmmlv2027Vigente()
              ? ' Mismo acto oficial del salario mínimo.'
              : ' Mismo aviso de concertación del salario mínimo; pendiente decreto.'}
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <NormativeStatusBanner />
          {!isSmmlv2027Vigente() ? (
            <p className="mt-3 text-sm text-slate-600">
              En 2026 sigue vigente el auxilio {formatPesos(AUXILIO_2026)}.
            </p>
          ) : null}

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Auxilio de transporte 2027 (
              {isSmmlv2027Vigente() ? 'vigente' : 'anunciado'})
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(AUXILIO_2027)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              +{pctAuxilio}% · +{formatPesos(d.deltaAuxilio)} al mes vs. 2026
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Auxilio 2026 (vigente hoy)
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  {formatPesos(AUXILIO_2026)}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Tope 2 SMMLV 2027*
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  {formatPesos(d.topeAuxilio)}
                </dd>
                <dd className="mt-0.5 text-xs text-slate-500">
                  Sobre SMMLV anunciado {formatPesos(SMMLV_2027)}
                </dd>
              </div>
            </dl>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/auxilio-transporte-2027"
            lead="Comparte esta consulta"
            text={`El auxilio de transporte 2027 es ${formatPesos(AUXILIO_2027)}. Míralo aquí:`}
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Cuentas con el salario mínimo</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">2026</th>
                    <th className="px-4 py-3">{smmlv2027ColumnLabel()}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">SMMLV</td>
                    <td className="px-4 py-2.5">{formatPesos(SMMLV_2026)}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(SMMLV_2027)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Auxilio de transporte</td>
                    <td className="px-4 py-2.5">{formatPesos(AUXILIO_2026)}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(AUXILIO_2027)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Mínimo + auxilio</td>
                    <td className="px-4 py-2.5">
                      {formatPesos(SMMLV_2026 + AUXILIO_2026)}
                    </td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(SMMLV_2027_CON_AUXILIO)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Auxilio diario ≈</td>
                    <td className="px-4 py-2.5">
                      {formatPesos(Math.round(AUXILIO_2026 / 30))}
                    </td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(Math.round(d.auxilioDiario))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {smmlv2027DisclaimerShort()} Variación auxilio: {formatPct(AUXILIO_2027_PCT)}.
            </p>
            <p className="mt-4 text-base text-slate-600">
              Detalle del SMMLV, descuentos y fuentes del acuerdo:{' '}
              <a
                href="/salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                cuánto es el salario mínimo 2027
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué tener en cuenta</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                El auxilio no lo reciben todos: aplica si el salario está dentro del tope (hasta 2
                SMMLV en la regla clásica).
              </li>
              <li>
                No confundas {formatPesos(SMMLV_2027_CON_AUXILIO)} con el SMMLV solo (
                {formatPesos(SMMLV_2027)}).
              </li>
              <li>
                En nómina Excel Contabilizalo los parámetros siguen en 2026 hasta el decreto.
              </li>
              <li>
                Teletrabajo / trabajo en casa: puede operar como auxilio de conectividad con
                normas propias; no asumas equivalencia automática.
              </li>
            </ol>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Fuentes</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="https://www.mintrabajo.gov.co/"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Ministerio del Trabajo
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Canal del comunicado/decreto. El auxilio suele fijarse en decreto paralelo al
                  SMMLV.
                </p>
              </li>
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="https://www.eltiempo.com/economia/por-consenso-salario-minimo-2027-queda-en-1927746-y-auxilio-de-transporte-en-294254-asi-quedan-las-cuentas-con-el-incremento-de-10-1-por-ciento-3609537"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  El Tiempo — SMMLV y auxilio del anuncio (15-dic-2026)
                </a>
              </li>
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="/salario-minimo-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Hub salario mínimo y aportes
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Auxilio 2026 vigente, aportes y provisiones.
                </p>
              </li>
            </ul>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Nómina con auxilio (parámetros 2026)"
            lead="La plantilla aplica auxilio si el empleado está marcado y gana ≤ 2 SMMLV."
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
            Información de referencia educativa. No constituye asesoría legal ni tributaria.
            Revisión Contabilizalo: {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/auxilio-transporte-2027" />
        </div>
      </div>
    </>
  );
}
