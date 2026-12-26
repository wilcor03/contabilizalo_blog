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
  formatPesos,
  isSmmlv2027Vigente,
  minWageEmployerCost,
  smmlv2027Eyebrow,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const c = minWageEmployerCost(2027);

const PAGE_TITLE = 'Salario mínimo 2027: bruto vs neto en el desprendible';
const PAGE_DESCRIPTION = `Con SMMLV ${formatPesos(SMMLV_2027)} + auxilio, el neto aproximado es ${formatPesos(c.neto)} tras salud y pensión (8% IBC). Qué entra y qué no en el desprendible.`;
const OG_TITLE = `Mínimo 2027: neto ≈ ${formatPesos(c.neto)}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'salario mínimo 2027 neto',
    'cuánto queda salario mínimo 2027',
    'desprendible salario mínimo 2027',
    'bruto vs neto salario mínimo Colombia',
    'descuentos salud pensión mínimo 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}/salario-minimo-2027-neto` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/salario-minimo-2027-neto`,
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function SalarioMinimo2027NetoPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const payrollDownloads = resolveCatalogDownloads(['nomina']);

  const faq = [
    {
      q: '¿Cuánto queda de salario mínimo 2027 en neto?',
      a: `Si ganas el SMMLV ${isSmmlv2027Vigente() ? '' : 'anunciado '}y tienes auxilio: bruto ${formatPesos(c.basePrestaciones)}. Descuentos de salud y pensión ≈ ${formatPesos(c.descTrabajador)}. Neto aproximado ${formatPesos(c.neto)}.${isSmmlv2027Vigente() ? '' : ' Pendiente decreto.'}`,
    },
    {
      q: '¿El auxilio de transporte se descuenta para salud y pensión?',
      a: 'No en esta simplificación: el IBC es el SMMLV. El auxilio se suma al pago pero no aumenta esos descuentos del 4% + 4%.',
    },
    {
      q: '¿La prima y las cesantías aparecen en el desprendible mensual?',
      a: 'La prima de diciembre y los intereses/cesantías tienen momentos de pago o consignación propios; no son el “neto” del mes ordinario.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/salario-minimo-2027-neto`,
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
            <li className="text-gray-600">Bruto vs neto</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Vista trabajador · {smmlv2027Eyebrow()}</p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            No confundas los <strong>{formatPesos(c.basePrestaciones)}</strong> (mínimo + auxilio)
            con lo que llega a bolsillo tras salud y pensión.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <NormativeStatusBanner />
          <p className="mt-3 text-sm text-slate-600">
            Detalle de cifras en{' '}
            <a
              href="/salario-minimo-2027"
              className="font-medium text-brand-700 hover:underline"
            >
              salario mínimo 2027
            </a>
            .
          </p>

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Neto aproximado (mínimo + auxilio)
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(c.neto)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              Tras descontar {formatPesos(c.descTrabajador)} (4% salud + 4% pensión sobre IBC{' '}
              {formatPesos(c.ibc)})
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/salario-minimo-2027-neto"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Del bruto al neto</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Línea del desprendible</th>
                    <th className="px-4 py-3">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Salario básico (SMMLV)</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(c.smmlv)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">(+) Auxilio de transporte</td>
                    <td className="px-4 py-2.5">{formatPesos(c.auxilio)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">(=) Devengado con auxilio</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(c.basePrestaciones)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">(−) Salud 4%</td>
                    <td className="px-4 py-2.5">{formatPesos(c.saludTrab)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">(−) Pensión 4%</td>
                    <td className="px-4 py-2.5">{formatPesos(c.pensionTrab)}</td>
                  </tr>
                  <tr className="border-t border-slate-200 bg-slate-50">
                    <td className="px-4 py-2.5 font-semibold">(=) Neto aproximado</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(c.neto)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambia (y qué no) en tu desprendible</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Sube el básico y, si aplica, el auxilio desde el 1-ene-2027 (según el anuncio).
              </li>
              <li>
                En el salario mínimo, el trabajador sigue aportando 4% de salud y 4% de pensión.
                Por encima de 3 SMMLV, la salud del trabajador sube desde el 1 de enero de 2027.{' '}
                <a href="/aportes-salud-trabajador" className="font-medium text-brand-700 hover:underline">
                  Aportes a salud 2027
                </a>
                .
              </li>
              <li>
                El auxilio no es “salario” para varios efectos, pero sí suele entrar en prima y
                cesantías.
              </li>
              <li>
                El costo para tu empleador es mayor que tu bruto: ver{' '}
                <a
                  href="/costo-empleado-salario-minimo-2027"
                  className="font-medium text-brand-700 hover:underline"
                >
                  costo empleado mínimo 2027
                </a>
                .
              </li>
            </ul>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Revisa tu desprendible en Excel"
            lead="Plantilla de nómina Contabilizalo (aún con parámetros 2026 hasta el decreto)."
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
            Ejemplo educativo sin horas extras, libranzas ni retención en la fuente. Revisión:{' '}
            {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/salario-minimo-2027-neto" />
        </div>
      </div>
    </>
  );
}
