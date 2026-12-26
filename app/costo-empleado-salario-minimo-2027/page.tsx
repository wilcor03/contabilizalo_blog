import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import NormativeStatusBanner from '@/components/NormativeStatusBanner';
import ShareBar from '@/components/ShareBar';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import {
  LABOR_REVIEWED_AT,
  SMMLV_2027,
  SMMLV_2027_PCT,
  derived2027,
  formatPesos,
  formatPct,
  isSmmlv2027Vigente,
  minWageEmployerCost,
  smmlv2027DisclaimerShort,
  smmlv2027Eyebrow,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const c = minWageEmployerCost(2027);
const c26 = minWageEmployerCost(2026);
const pctSmmlv = (SMMLV_2027_PCT * 100).toLocaleString('es-CO', {
  maximumFractionDigits: 1,
});
const d = derived2027();
const statusHint = isSmmlv2027Vigente()
  ? 'vigente'
  : 'anuncio; pendiente decreto';

const PAGE_TITLE = 'Cuánto cuesta un empleado con salario mínimo 2027';
const PAGE_DESCRIPTION = `Costo empleador SMMLV 2027: sueldo + auxilio + aportes + provisiones. Ejemplo pyme ≈ ${formatPesos(c.costoMes)}/mes (${statusHint}).`;
const OG_TITLE = `Costo mínimo 2027 ≈ ${formatPesos(c.costoMes)}/mes`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'costo salario mínimo 2027 Colombia',
    'cuánto cuesta un empleado salario mínimo 2027',
    'aportes parafiscales SMMLV 2027',
    'costo nómina mínimo 2027',
    'provisiones salario mínimo 2027',
  ],
  alternates: {
    canonical: `${getSiteUrl()}/costo-empleado-salario-minimo-2027`,
  },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/costo-empleado-salario-minimo-2027`,
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function CostoEmpleadoSalarioMinimo2027Page() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const payrollDownloads = resolveCatalogDownloads([
    'nomina',
    'liquidacion-contrato',
    'vacaciones',
  ]);

  const faq = [
    {
      q: '¿Cuánto cuesta un empleado con salario mínimo en 2027?',
      a: `Con el SMMLV ${isSmmlv2027Vigente() ? 'vigente' : 'anunciado'} (${formatPesos(c.smmlv)}) + auxilio, aportes pyme con exoneración 114-1 (pensión, caja, ARL clase I) y provisiones mensuales, el costo aproximado es ${formatPesos(c.costoMes)} al mes.${isSmmlv2027Vigente() ? '' : ' Falta el decreto oficial.'}`,
    },
    {
      q: '¿El auxilio de transporte entra en el IBC?',
      a: 'En esta simplificación el IBC es el SMMLV; el auxilio se suma al pago al trabajador y a la base de prima/cesantías, pero no al IBC de seguridad social.',
    },
    {
      q: '¿Qué es la exoneración del artículo 114-1?',
      a: 'Hasta el 31 de diciembre de 2026, muchos empleadores pyme no cotizan salud del empleador, SENA ni ICBF si el trabajador gana menos de 10 SMMLV. Desde el 1 de enero de 2027 esa exoneración cubre salarios de hasta 3 SMMLV. El salario mínimo sigue dentro de ese tope. El detalle está en la guía de parafiscales 2027.',
    },
    {
      q: '¿Las provisiones son plata que se paga cada mes?',
      a: 'Son causación contable. Prima, cesantías e intereses tienen fechas de pago/consignación distintas; vacaciones cuando se disfrutan o liquidan.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/costo-empleado-salario-minimo-2027`,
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
            <li>
              <a href="/salario-minimo-2027" className="hover:text-brand-600">
                SMMLV 2027
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Costo empleador</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">
            {smmlv2027Eyebrow()} · +{pctSmmlv}%
          </p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            Del mínimo de <strong>{formatPesos(SMMLV_2027)}</strong> al costo real aproximado:{' '}
            <strong>{formatPesos(c.costoMes)}</strong>/mes (pyme con 114-1 + ARL clase I +
            provisiones).
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <NormativeStatusBanner />
          <p className="mt-3 text-xs text-slate-500">
            ARL varía por actividad; aquí usamos clase I de referencia.
          </p>

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Costo mensual aproximado 2027*
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(c.costoMes)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              Vs. 2026 ≈ {formatPesos(c26.costoMes)} · Δ{' '}
              {formatPesos(c.costoMes - c26.costoMes)}
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/costo-empleado-salario-minimo-2027"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Desglose (mínimo + auxilio)</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">2027*</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">SMMLV</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(c.smmlv)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Auxilio de transporte</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(c.auxilio)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Pensión empleador 12%</td>
                    <td className="px-4 py-2.5">{formatPesos(c.pensionEmp)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Caja 4%</td>
                    <td className="px-4 py-2.5">{formatPesos(c.caja)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">ARL clase I ({formatPct(0.00522)})</td>
                    <td className="px-4 py-2.5">{formatPesos(c.arl)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Cesantías (1/12)</td>
                    <td className="px-4 py-2.5">{formatPesos(c.cesantiasMes)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Intereses cesantías ≈1%/mes</td>
                    <td className="px-4 py-2.5">{formatPesos(c.interesesMes)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Prima (1/12)</td>
                    <td className="px-4 py-2.5">{formatPesos(c.primaMes)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Vacaciones (≈4,17%)</td>
                    <td className="px-4 py-2.5">{formatPesos(c.vacacionesMes)}</td>
                  </tr>
                  <tr className="border-t border-slate-200 bg-slate-50">
                    <td className="px-4 py-2.5 font-semibold">Total aproximado</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(c.costoMes)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {smmlv2027DisclaimerShort()} En el salario mínimo, salud del empleador, SENA e
              ICBF siguen en cero con la exoneración 114-1, también desde 2027. El tope de esa
              exoneración pasa de 10 a 3 SMMLV el 1 de enero de 2027.{' '}
              <a href="/exoneracion-parafiscales" className="font-medium text-brand-700 hover:underline">
                Parafiscales 2027
              </a>
              . Tope auxilio 2 SMMLV: {formatPesos(d.topeAuxilio)}.
            </p>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué ve el trabajador</h2>
            <ul className="mt-4 space-y-2 text-base text-slate-600">
              <li>
                Bruto con auxilio: <strong>{formatPesos(c.basePrestaciones)}</strong>
              </li>
              <li>
                Descuentos salud + pensión (8% IBC):{' '}
                <strong>{formatPesos(c.descTrabajador)}</strong>
              </li>
              <li>
                Neto aproximado:{' '}
                <strong>{formatPesos(c.neto)}</strong> — detalle en{' '}
                <a
                  href="/salario-minimo-2027-neto"
                  className="font-medium text-brand-700 hover:underline"
                >
                  bruto vs neto 2027
                </a>
                .
              </li>
            </ul>
            <p className="mt-4 text-base text-slate-600">
              Cifras base:{' '}
              <a
                href="/salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                cuánto es el SMMLV 2027
              </a>{' '}
              ·{' '}
              <a
                href="/auxilio-transporte-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                auxilio 2027
              </a>
              .
            </p>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Simula en Excel (parámetros 2026)"
            lead="Las plantillas siguen en 2026 hasta el decreto. Usa esta página para proyectar 2027."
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
            Simplificación educativa pyme. ARL, horas extras, FSP y casos sin 114-1 cambian el
            total. Revisión: {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/costo-empleado-salario-minimo-2027" />
        </div>
      </div>
    </>
  );
}
