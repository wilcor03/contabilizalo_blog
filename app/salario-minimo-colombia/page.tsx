import type { Metadata } from 'next';
import { AdSenseBanner } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import {
  AUXILIO_2026,
  LABOR_REVIEWED_AT,
  SMMLV_2025,
  SMMLV_2026,
  derived2026,
  formatPesos,
  formatPct,
  moneyIndicators,
  provisionRates,
  socialSecurityRates,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Salario mínimo Colombia 2026 y aportes';
const PAGE_DESCRIPTION =
  'SMMLV 2026 ($1.750.905), auxilio de transporte, salud, pensión, parafiscales y provisiones. Referencia 2025 y pendiente 2027. Consulta rápida para pyme y contadores.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'salario mínimo 2026 colombia',
    'smmlv 2026',
    'auxilio de transporte 2026',
    'aportes salud pensión empleador',
    'provisiones cesantías prima',
    'salario mínimo 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}/salario-minimo-colombia` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/salario-minimo-colombia`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-default.jpg'],
  },
};

const statusLabel: Record<string, string> = {
  vigente: 'Vigente',
  proyectado: 'Proyectado',
  pendiente: 'Pendiente',
};

export default function SalarioMinimoColombiaPage() {
  const d = derived2026();
  const money = moneyIndicators();
  const rates = socialSecurityRates();
  const provisions = provisionRates();
  const slotTop = adsenseSlots.articleTop();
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
              <a href="/consultas" className="hover:text-brand-600">
                Consultas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Salario mínimo</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Consulta rápida</p>
          <h1 className="page-title mt-4">Salario mínimo Colombia 2026</h1>
          <p className="page-lead">
            SMMLV, auxilio de transporte, aportes a seguridad social y provisiones laborales.
            Cifras de referencia para liquidar nómina en pyme. Mirada a 2027 cuando aún no hay
            decreto.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              SMMLV 2026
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
              Fuentes: Decretos 1469 y 1470 de 2025; Decreto 0159 de 2026 (SMMLV transitorio
              mientras avanza proceso judicial). Revisión Contabilizalo: {LABOR_REVIEWED_AT}.
            </p>
          </section>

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

          <section className="mt-10">
            <h2 className="section-title--ruled">2027 (pendiente) y UVT</h2>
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
                      <td className="px-4 py-2.5 font-medium">{row.label}</td>
                      <td className="px-4 py-2.5">{row.year}</td>
                      <td className="px-4 py-2.5">
                        {row.amount == null ? 'Por decreto' : formatPesos(row.amount)}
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
              ¿El SMMLV 2026 puede cambiar?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              El monto publicado es $1.750.905. El Decreto 0159/2026 lo reiteró con carácter
              transitorio por un proceso judicial. Si hay sentencia o nuevo decreto, actualizamos
              esta página.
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
