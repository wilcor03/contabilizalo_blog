import type { Metadata } from 'next';
import {
  AdSenseBanner,
  AdSenseInArticle,
  AdSenseMultiplex,
} from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import NormativeStatusBanner from '@/components/NormativeStatusBanner';
import ShareBar from '@/components/ShareBar';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { uvtEquivalences2026, uvtToCopRounded } from '@/lib/herramientas/uvt';
import {
  LABOR_REVIEWED_AT,
  UVT_2026,
  UVT_2027_PROYECTADA,
  UVT_2027_RESOLUTION,
  formatPesos,
  isUvt2027Vigente,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const REVIEWED_AT = LABOR_REVIEWED_AT;
const uvt2027Label = isUvt2027Vigente() ? 'vigente' : 'proyecto';

/** Meta alineada a consultas reales: «valor uvt 2026», «cuánto vale la uvt». */
const PAGE_TITLE = `Valor UVT 2026 Colombia: ${formatPesos(UVT_2026)} oficial`;
const PAGE_DESCRIPTION = `La UVT 2026 es ${formatPesos(UVT_2026)} (Res. DIAN 000238/2025). UVT 2027 (${uvt2027Label}): ${formatPesos(UVT_2027_PROYECTADA)}. Tabla de equivalencias, sanción mínima 10 UVT y convertidor gratis.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'valor uvt 2026',
    'uvt 2026 colombia',
    'cuánto vale la uvt 2026',
    'uvt 2027',
    'unidad de valor tributario 2026',
    'sanción mínima 10 uvt',
    'convertir uvt a pesos',
    'uvt dian 2026',
  ],
  alternates: { canonical: `${getSiteUrl()}/valor-uvt-colombia` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/valor-uvt-colombia`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-default.jpg'],
  },
};

export default function ValorUvtColombiaPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotMid2 = adsenseSlots.articleInContent2();
  const slotBottom = adsenseSlots.articleBottom();
  const slotEnd = adsenseSlots.articleEnd();
  const base = getSiteUrl();
  const equivalences = uvtEquivalences2026(UVT_2026);
  const sancionMin = uvtToCopRounded(10, UVT_2026);
  const excelDownloads = resolveCatalogDownloads(['tabla-retencion-fuente']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/valor-uvt-colombia`,
      inLanguage: 'es-CO',
      dateModified: REVIEWED_AT,
      isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
      about: {
        '@type': 'Thing',
        name: 'Unidad de Valor Tributario Colombia',
      },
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
            text: `La UVT vigente para 2026 es ${formatPesos(UVT_2026)}, fijada por la Resolución DIAN 000238 de 2025 (variación IPC clase media 5,17%).`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuánto será la UVT en 2027?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: isUvt2027Vigente()
              ? `La UVT 2027 es ${formatPesos(UVT_2027_PROYECTADA)}, según la ${UVT_2027_RESOLUTION}. Aplica al año 2027. La declaración que se presenta en 2027 corresponde al año gravable 2026 y usa la UVT 2026.`
              : `Al ${REVIEWED_AT} sigue siendo proyecto: la DIAN (25 de noviembre de 2026) propone ${formatPesos(UVT_2027_PROYECTADA)} (+6,30% IPC clase media). La consulta pública cerró el 4 de diciembre de 2026; aún no hay resolución definitiva en Diario Oficial.`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo se convierte UVT a pesos?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Multiplicas la cantidad de UVT por ${formatPesos(UVT_2026)} (año 2026) y, cuando la norma lo exige, aproximas el resultado según el artículo 868 del Estatuto Tributario.`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuánto es la sanción mínima en pesos 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `La referencia más citada es 10 UVT ≈ ${formatPesos(sancionMin)} en 2026 (tras aproximación art. 868 ET). Confirma el artículo y el procedimiento de tu sanción.`,
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué es la UVT?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La Unidad de Valor Tributario es la unidad de medida que usa la DIAN para expresar topes, bases y sanciones. Se reajusta cada año con el IPC de clase media certificado por el DANE (art. 868 ET).',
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
              <a href="/guias/contabilidad-excel-tributaria" className="hover:text-brand-600">
                Contabilidad, Excel y Tributaria
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Valor UVT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Consulta rápida · DIAN</p>
          <h1 className="page-title mt-4">
            Valor UVT Colombia 2026: {formatPesos(UVT_2026)}
          </h1>
          <p className="page-lead">
            <strong>Respuesta corta:</strong> la UVT oficial de 2026 es{' '}
            <strong>{formatPesos(UVT_2026)}</strong> (Resolución DIAN 000238 de 2025). Abajo está
            la UVT 2027 ({uvt2027Label}), equivalencias en pesos (sanción mínima, topes de renta) y
            el{' '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              convertidor UVT ↔ pesos
            </a>
            .
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-2">
            <section className="rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white p-6 shadow-sm sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
                UVT 2026 · vigente
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                {formatPesos(UVT_2026)}
              </p>
              <p className="mt-3 text-sm text-slate-600">
                Resolución DIAN <strong>000238 de 2025</strong> (15 de diciembre de 2025). Variación
                IPC clase media DANE: <strong>5,17%</strong>.
              </p>
            </section>

            <section
              className={`rounded-2xl border p-6 shadow-sm sm:p-7 ${
                isUvt2027Vigente()
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : 'border-amber-300 bg-amber-50/60'
              }`}
            >
              <p
                className={`text-sm font-semibold uppercase tracking-wide ${
                  isUvt2027Vigente() ? 'text-emerald-900' : 'text-amber-900'
                }`}
              >
                UVT 2027 · {uvt2027Label}
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                {formatPesos(UVT_2027_PROYECTADA)}
              </p>
              <p
                className={`mt-3 text-sm ${
                  isUvt2027Vigente() ? 'text-emerald-950/90' : 'text-amber-950/90'
                }`}
              >
                {isUvt2027Vigente() ? (
                  <>
                    {UVT_2027_RESOLUTION ? (
                      <>
                        <strong>{UVT_2027_RESOLUTION}</strong>.{' '}
                      </>
                    ) : null}
                    Valor oficial para el año gravable 2027. Los topes de renta que se declaran en
                    2027 (AG 2026) siguen con UVT 2026.
                  </>
                ) : (
                  <>
                    Proyecto DIAN del <strong>25 de noviembre de 2026</strong> (IPC +6,30%).
                    Consulta pública cerró el <strong>4 de diciembre</strong>. Al {REVIEWED_AT}{' '}
                    <strong>no hay resolución definitiva</strong>. No uses este valor en
                    declaraciones.
                  </>
                )}
              </p>
            </section>
          </div>

          <ShareBar title={PAGE_TITLE} url="/valor-uvt-colombia" lead="Comparte esta consulta" />

          <div className="mt-4">
            <NormativeStatusBanner variant="uvt2027" />
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Revisión Contabilizalo: {REVIEWED_AT}. Fuentes: Res. 000238/2025
            {!isUvt2027Vigente() ? (
              <>
                {' '}
                y{' '}
                <a
                  href="https://www.dian.gov.co/Prensa/Paginas/NN-Proyecto-de-Resolucion-25-11-2026.aspx"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  proyecto UVT 2027 (DIAN)
                </a>
              </>
            ) : null}
            .
          </p>

          <p className="mt-6 flex flex-wrap gap-3">
            <a href="/herramientas/convertidor-uvt" className="btn-primary">
              Convertir UVT a pesos
            </a>
            <a
              href="/quien-declara-renta-colombia"
              className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-brand-300 hover:text-brand-800"
            >
              Topes renta en UVT
            </a>
          </p>

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Equivalencias clave en 2026</h2>
            <p className="mt-3 text-base text-slate-600">
              Montos en UVT × {formatPesos(UVT_2026)}, con aproximación del{' '}
              <strong>artículo 868 del Estatuto Tributario</strong>. Son orientativos: confirma el
              artículo y el año gravable de tu caso.
            </p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">UVT</th>
                    <th className="px-4 py-3">Pesos (aprox.)</th>
                  </tr>
                </thead>
                <tbody>
                  {equivalences.map((row) => (
                    <tr key={row.id} className="border-t border-slate-100">
                      <td className="px-4 py-3">
                        <span className="font-medium text-slate-900">{row.label}</span>
                        {row.note ? (
                          <p className="mt-0.5 text-xs text-slate-500">{row.note}</p>
                        ) : null}
                        {row.href ? (
                          <a
                            href={row.href}
                            className="mt-1 inline-block text-xs font-medium text-brand-700 hover:underline"
                          >
                            Ver guía →
                          </a>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-slate-800">
                        {row.uvt.toLocaleString('es-CO')}
                      </td>
                      <td className="px-4 py-3 font-display text-base font-bold text-slate-900">
                        {formatPesos(row.pesos)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo convertir UVT a pesos (paso a paso)</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>
                Multiplica la cantidad de UVT por el valor del año (
                <strong>{formatPesos(UVT_2026)}</strong> en 2026). No redondees la UVT unitaria antes
                de multiplicar.
              </li>
              <li>
                Si la norma pide expresar el resultado en pesos, aplica la aproximación del art. 868
                ET: al peso (hasta $100), a $100 (hasta $10.000) o a $1.000 (si supera $10.000).
              </li>
              <li>
                Ejemplo: 10 UVT × {formatPesos(UVT_2026)} → tras aproximación ≈{' '}
                <strong>{formatPesos(sancionMin)}</strong> (sanción mínima de referencia).
              </li>
              <li>
                Para cualquier otro monto usa el{' '}
                <a
                  href="/herramientas/convertidor-uvt"
                  className="font-medium text-brand-700 hover:underline"
                >
                  convertidor UVT
                </a>
                .
              </li>
            </ol>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Para qué se usa la UVT en la práctica</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Contadores, pyme y personas naturales la usan casi a diario: topes de{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              , bases mínimas de retención, sanciones y muchos umbrales del Estatuto Tributario. Si
              liquidas nómina o aportes, cruza también el{' '}
              <a
                href="/salario-minimo-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                salario mínimo y aportes
              </a>{' '}
              o el{' '}
              <a
                href="/salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                anuncio SMMLV 2027
              </a>
              .
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong>Retención en la fuente:</strong> varias bases mínimas van en UVT; descarga la{' '}
                <a href="/descargas" className="font-medium text-brand-700 hover:underline">
                  tabla Excel
                </a>{' '}
                o el bloque de descarga más abajo.
              </li>
              <li>
                <strong>Calendario DIAN:</strong> plazos y obligaciones en la{' '}
                <a
                  href="/herramientas/calendario-tributario"
                  className="font-medium text-brand-700 hover:underline"
                >
                  herramienta de calendario tributario
                </a>
                .
              </li>
              <li>
                <strong>Asientos de retefuente:</strong>{' '}
                <a
                  href="/herramientas/retencion-fuente-asientos"
                  className="font-medium text-brand-700 hover:underline"
                >
                  plantilla de asientos
                </a>{' '}
                para contrastar bases en UVT.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué es la UVT y cómo se fija</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La <strong>Unidad de Valor Tributario (UVT)</strong> es la medida con la que la DIAN
              expresa muchos topes, bases y sanciones. Evita actualizar a mano cientos de cifras en
              pesos cada año: se reajusta con la variación del <strong>IPC de clase media</strong>{' '}
              certificada por el DANE (periodo octubre a octubre), según el{' '}
              <strong>artículo 868 del Estatuto Tributario</strong>.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              La DIAN publica el valor por resolución, normalmente antes del 1 de enero del año
              aplicable. En 2026 rige la Res. <strong>000238 de 2025</strong>. La UVT 2027 es{' '}
              {formatPesos(UVT_2027_PROYECTADA)}, según la Resolución DIAN 000045 de 2026.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Introducción más larga (concepto y video):{' '}
              <a
                href="/que-es-la-uvt-unidad-de-valor-tributario"
                className="font-medium text-brand-700 hover:underline"
              >
                qué es la UVT
              </a>
              .
            </p>
          </section>

          {slotMid2 ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid2} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cuánto vale la UVT en 2026?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              <strong>{formatPesos(UVT_2026)}</strong>, según la Resolución DIAN 000238 de 2025.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Ya hay UVT 2027 oficial?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Sí. La UVT 2027 es <strong>{formatPesos(UVT_2027_PROYECTADA)}</strong>, según la
              Resolución DIAN 000045 de 2026, publicada en el Diario Oficial 53.733. La declaración
              del año gravable 2026, que se presenta en 2027, sigue con la UVT 2026 de{' '}
              {formatPesos(UVT_2026)}.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cuánto es la sanción mínima en pesos (2026)?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Referencia habitual: 10 UVT ≈ <strong>{formatPesos(sancionMin)}</strong> tras
              aproximación del art. 868 ET. Confirma el artículo y el procedimiento que aplique a tu
              sanción.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Dónde calculo un monto distinto de UVT?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              En el{' '}
              <a
                href="/herramientas/convertidor-uvt"
                className="font-medium text-brand-700 hover:underline"
              >
                convertidor UVT a pesos
              </a>
              . Para topes de renta, ve a{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              .
            </p>
          </section>

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="Descargar tabla de retención en la fuente"
              lead="Excel con UVT vigente y conceptos frecuentes para contrastar bases en UVT. Misma familia de formatos de la sección de descargas."
              className="mt-10"
            />
          ) : null}

          <PocketRelatedTools currentHref="/valor-uvt-colombia" />

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Convertidor UVT
            </a>
            {' · '}
            <a
              href="/que-es-la-uvt-unidad-de-valor-tributario"
              className="font-medium text-brand-700 hover:underline"
            >
              ¿Qué es la UVT?
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Descargas Excel
            </a>
            {' · '}
            <a href="/guias/contabilidad-excel-tributaria" className="font-medium text-brand-700 hover:underline">
              Mapa de contabilidad
            </a>
          </p>

          <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Contenido pedagógico. No sustituye el texto oficial de la DIAN ni asesoría profesional.
            Verifica siempre la resolución vigente en el Diario Oficial.
          </p>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}

          {slotEnd ? (
            <div className="mt-8">
              <AdSenseMultiplex adSlot={slotEnd} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
