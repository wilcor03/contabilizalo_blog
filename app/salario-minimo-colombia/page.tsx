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
  LABOR_REVIEWED_AT,
  SMMLV_2025,
  SMMLV_2026,
  SMMLV_2027,
  SMMLV_2027_CON_AUXILIO,
  SMMLV_2027_PCT,
  derived2026,
  derived2027,
  formatPesos,
  formatPct,
  isSmmlv2027Vigente,
  moneyIndicators,
  provisionRates,
  socialSecurityRates,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

/** Hub evergreen: query «cuánto es el salario mínimo en Colombia» + año vigente. */
const PAGE_TITLE = 'Salario mínimo Colombia 2026: valor, auxilio y aportes';
const PAGE_DESCRIPTION = `SMMLV 2026: ${formatPesos(SMMLV_2026)}. Auxilio ${formatPesos(AUXILIO_2026)}. 2027 ${isSmmlv2027Vigente() ? 'vigente' : 'anunciado'}: ${formatPesos(SMMLV_2027)} (+${(SMMLV_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}%). Salud, pensión y provisiones.`;
const OG_TITLE = PAGE_TITLE;
const OG_IMAGE = '/images/consultas/salario-minimo-2027-hero.jpg';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'cuánto es el salario mínimo en Colombia',
    'salario mínimo 2026',
    'salario mínimo en Colombia 2026',
    'valor salario mínimo 2026 Colombia',
    'auxilio de transporte 2026',
    'smmlv 2026',
    'aportes salud pensión empleador',
    'provisiones cesantías prima',
    'salario mínimo 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}/salario-minimo-colombia` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/salario-minimo-colombia`,
    images: [
      {
        url: OG_IMAGE,
        width: 1376,
        height: 768,
        alt: PAGE_TITLE,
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

const statusLabel: Record<string, string> = {
  vigente: 'Vigente',
  anunciado: 'Anunciado',
  proyectado: 'Proyectado',
  pendiente: 'Pendiente',
};

export default function SalarioMinimoColombiaPage() {
  const d = derived2026();
  const d27 = derived2027();
  const money = moneyIndicators();
  const rates = socialSecurityRates();
  const provisions = provisionRates();
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const payrollDownloads = resolveCatalogDownloads([
    'nomina',
    'liquidacion-contrato',
    'vacaciones',
  ]);

  const year2026 = money.filter((m) => m.year === 2026);
  const year2027 = money.filter((m) => m.year === 2027);
  const year2025 = money.filter((m) => m.year === 2025);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${base}/salario-minimo-colombia`,
    inLanguage: 'es-CO',
    dateModified: LABOR_REVIEWED_AT,
    isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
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
              <a href="/categoria/curso-nomina-y-laboral-gratis-en-video-online" className="hover:text-brand-600">
                Laboral
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Salario mínimo</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Consulta rápida</p>
          <h1 className="page-title mt-4">Salario mínimo Colombia 2026: valor, auxilio y aportes</h1>
          <p className="page-lead">
            SMMLV vigente 2026, acuerdo anunciado para 2027, auxilio de transporte, aportes a
            seguridad social y provisiones laborales. Cifras de referencia para liquidar nómina
            en pyme.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-amber-800">
              Anuncio 2027 · 15 dic 2026
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(SMMLV_2027)}
            </p>
            <p className="mt-3 text-sm text-slate-700">
              +{(SMMLV_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}%
              vs. 2026 · Auxilio{' '}
              <a
                href="/auxilio-transporte-2027"
                className="font-medium text-brand-800 underline-offset-2 hover:underline"
              >
                {formatPesos(AUXILIO_2027)}
              </a>{' '}
              · Con auxilio {formatPesos(SMMLV_2027_CON_AUXILIO)}
            </p>
            <div className="mt-4">
              <NormativeStatusBanner />
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Detalle en{' '}
              <a
                href="/salario-minimo-2027"
                className="font-medium text-brand-700 underline-offset-2 hover:underline"
              >
                cuánto es el salario mínimo 2027
              </a>
              {' · '}
              <a
                href="/auxilio-transporte-2027"
                className="font-medium text-brand-700 underline-offset-2 hover:underline"
              >
                auxilio 2027
              </a>
              {' · '}
              <a
                href="/costo-empleado-salario-minimo-2027"
                className="font-medium text-brand-700 underline-offset-2 hover:underline"
              >
                costo empleador
              </a>
              .
            </p>
          </section>

          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              SMMLV 2026 (vigente hoy)
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(SMMLV_2026)}
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Auxilio de transporte: <strong>{formatPesos(AUXILIO_2026)}</strong> (hasta 2
              SMMLV = {formatPesos(d.topeAuxilio)}).
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Vs. 2025 ({formatPesos(SMMLV_2025)}): +23% nominal.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Fuentes 2026: Decretos 1469 y 1470 de 2025; Decreto 0159 de 2026 (SMMLV
              transitorio mientras avanza proceso judicial). Revisión Contabilizalo:{' '}
              {LABOR_REVIEWED_AT}.
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/salario-minimo-colombia"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Valores 2026</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">Valor</th>
                    <th className="px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {year2026.map((row) => (
                    <tr key={row.id} className="border-t border-slate-100">
                      <td className="px-4 py-2.5">
                        <span className="font-medium text-slate-900">{row.label}</span>
                        {row.note ? (
                          <p className="mt-0.5 text-xs text-slate-500">{row.note}</p>
                        ) : null}
                      </td>
                      <td className="px-4 py-2.5 font-semibold">
                        {row.amount == null
                          ? '—'
                          : row.unit === 'UVT'
                            ? formatPesos(row.amount)
                            : formatPesos(row.amount)}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600">
                        {statusLabel[row.status]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                SMMLV diario ≈ {formatPesos(Math.round(d.smmlvDiario))}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Auxilio diario ≈ {formatPesos(Math.round(d.auxilioDiario))}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Tope FSP (4 SMMLV): {formatPesos(d.topeFsp)}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Tope exoneración 114-1 (10 SMMLV): {formatPesos(d.topeExoneracion)}
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Salud, pensión y parafiscales</h2>
            <p className="mt-3 text-base text-slate-600">
              Porcentajes sobre IBC (simplificación habitual en pyme). Confirma siempre tu
              caso (persona natural empleadora, ARL por clase, tramos FSP altos).
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Quién</th>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">%</th>
                    <th className="px-4 py-3">Nota</th>
                  </tr>
                </thead>
                <tbody>
                  {rates.map((r) => (
                    <tr key={r.id} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 capitalize text-slate-600">{r.who}</td>
                      <td className="px-4 py-2.5 font-medium text-slate-900">{r.label}</td>
                      <td className="px-4 py-2.5 font-semibold">{formatPct(r.rate)}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">
                        {r.note || r.base}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              ARL: según clase de riesgo (aprox. 0,522% a 6,96%). No se fija un único %.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Provisiones (aprovisionamientos)</h2>
            <p className="mt-3 text-base text-slate-600">
              Referencia mensual usada en la plantilla de nómina Contabilizalo. Sirve para
              proyectar costo laboral; no reemplaza la liquidación formal al retiro.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Provisión</th>
                    <th className="px-4 py-3">%</th>
                    <th className="px-4 py-3">Base</th>
                  </tr>
                </thead>
                <tbody>
                  {provisions.map((p) => (
                    <tr key={p.id} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium text-slate-900">{p.label}</td>
                      <td className="px-4 py-2.5 font-semibold">{formatPct(p.rate)}</td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">{p.baseNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">2027 anunciado y UVT</h2>
            <p className="mt-3 text-base text-slate-600">
              Incremento SMMLV {formatPesos(d27.deltaSmmlv)}/mes; con auxilio,{' '}
              {formatPesos(d27.deltaTotal)} más que el paquete 2026. No uses estas cifras en
              liquidaciones de 2026: rigen desde el 1 de enero de 2027, cuando se publique el
              decreto.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">Año</th>
                    <th className="px-4 py-3">Valor</th>
                    <th className="px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {year2027.map((row) => (
                    <tr key={row.id} className="border-t border-slate-100">
                      <td className="px-4 py-2.5">
                        <span className="font-medium">{row.label}</span>
                        {row.note ? (
                          <p className="mt-0.5 text-xs font-normal text-slate-500">
                            {row.note}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-2.5">{row.year}</td>
                      <td className="px-4 py-2.5 font-semibold">
                        {row.amount == null ? '—' : formatPesos(row.amount)}
                      </td>
                      <td className="px-4 py-2.5">{statusLabel[row.status]}</td>
                    </tr>
                  ))}
                  {money
                    .filter((m) => m.id.startsWith('uvt'))
                    .map((row) => (
                      <tr key={row.id} className="border-t border-slate-100">
                        <td className="px-4 py-2.5 font-medium">
                          {row.label}
                          {row.note ? (
                            <p className="mt-0.5 text-xs font-normal text-slate-500">
                              {row.note}
                            </p>
                          ) : null}
                        </td>
                        <td className="px-4 py-2.5">{row.year}</td>
                        <td className="px-4 py-2.5 font-semibold">
                          {row.amount == null ? '—' : formatPesos(row.amount)}
                        </td>
                        <td className="px-4 py-2.5">{statusLabel[row.status]}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Referencia 2025: SMMLV {formatPesos(SMMLV_2025)}
              {year2025.find((x) => x.id === 'auxilio-2025')
                ? ` · auxilio ${formatPesos(year2025.find((x) => x.id === 'auxilio-2025')!.amount!)}`
                : ''}
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Plantillas para liquidar</h2>
            <p className="mt-3 text-base text-slate-600">
              Usa estos valores en Excel sin armar la nómina desde cero. Descarga aquí mismo
              (modal con versión):
            </p>
            <CatalogDownloadCta
              items={payrollDownloads}
              heading="Descargar formatos laborales"
              lead="Nómina, liquidación y vacaciones. Elige la versión en el modal."
              className="mt-4"
            />
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Ya quedó el salario mínimo 2027?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Sí hubo acuerdo de concertación el 15 de diciembre de 2026: SMMLV{' '}
              {formatPesos(SMMLV_2027)} y auxilio {formatPesos(AUXILIO_2027)}. Falta el decreto
              en Diario Oficial. Ver{' '}
              <a href="/salario-minimo-2027" className="font-medium text-brand-700 hover:underline">
                detalle 2027
              </a>
              .
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿El SMMLV 2026 puede cambiar?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              El monto publicado es {formatPesos(SMMLV_2026)}. El Decreto 0159/2026 lo reiteró
              con carácter transitorio por un proceso judicial. Si hay sentencia o nuevo
              decreto, actualizamos esta página.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Quién paga salud 8,5%?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              El empleador, salvo exoneración del art. 114-1 del Estatuto Tributario (casos
              típicos &lt; 10 SMMLV). El trabajador aporta 4% sobre IBC.
            </p>
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Información de referencia educativa. No constituye asesoría legal ni tributaria.
            Verifica siempre la norma vigente y tu situación particular.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/salario-minimo-colombia" />
        </div>
      </div>
    </>
  );
}
