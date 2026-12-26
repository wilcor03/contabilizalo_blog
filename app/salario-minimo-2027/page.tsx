import type { Metadata } from 'next';
import Image from 'next/image';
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
  SMMLV_2027_PCT,
  derived2027,
  formatPesos,
  formatPct,
  isSmmlv2027Vigente,
  smmlv2027ColumnLabel,
  smmlv2027DisclaimerShort,
  smmlv2027Eyebrow,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const pctSmmlv = (SMMLV_2027_PCT * 100).toLocaleString('es-CO', {
  maximumFractionDigits: 1,
});
const pctAuxilio = (AUXILIO_2027_PCT * 100).toLocaleString('es-CO', {
  maximumFractionDigits: 2,
});

const HERO_SRC = '/images/consultas/salario-minimo-2027-hero.jpg';
const HERO_ALT =
  'Infografía salario mínimo Colombia 2027: $1.927.746 (+10,1%), auxilio $294.254, vigencia 1 ene 2027, concertación pendiente de decreto';

/**
 * Meta alineada a Trends 2025–26 («cuánto es…», «salario mínimo 20XX», «aumento…»).
 * Title corto: el layout añade « | Contabilizalo.com».
 */
const PAGE_TITLE = 'Cuánto es el salario mínimo 2027 en Colombia';
const PAGE_DESCRIPTION = `Ya está el SMMLV 2027: ${formatPesos(SMMLV_2027)} (+${pctSmmlv}%). Auxilio ${formatPesos(AUXILIO_2027)}. Revisa cuentas, salvedades del decreto y fuentes — entra y actualiza tu nómina.`;
const OG_TITLE = `🔥 Ya está el salario mínimo 2027: ${formatPesos(SMMLV_2027)}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'cuánto es el salario mínimo 2027',
    'cuánto es el salario mínimo en Colombia 2027',
    'salario mínimo 2027',
    'salario mínimo 2027 colombia',
    'salario mínimo en Colombia 2027',
    'aumento salario mínimo 2027',
    'valor salario mínimo 2027',
    'smmlv 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}/salario-minimo-2027` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/salario-minimo-2027`,
    images: [
      {
        url: HERO_SRC,
        width: 1376,
        height: 768,
        alt: HERO_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    images: [HERO_SRC],
  },
};

export default function SalarioMinimo2027Page() {
  const d = derived2027();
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
      q: '¿Cuánto quedó el salario mínimo 2027 en Colombia?',
      a: isSmmlv2027Vigente()
        ? `El SMMLV 2027 es ${formatPesos(SMMLV_2027)} (+${pctSmmlv}% frente a ${formatPesos(SMMLV_2026)}). Auxilio de transporte ${formatPesos(AUXILIO_2027)}.`
        : `Según el acuerdo de concertación anunciado el 15 de diciembre de 2026, el SMMLV 2027 queda en ${formatPesos(SMMLV_2027)} (+${pctSmmlv}% frente a ${formatPesos(SMMLV_2026)}). El auxilio de transporte queda en ${formatPesos(AUXILIO_2027)}. Falta el decreto en Diario Oficial.`,
    },
    {
      q: '¿El aumento del salario mínimo 2027 ya es oficial?',
      a: isSmmlv2027Vigente()
        ? 'Sí: ya está formalizado el acto oficial. Revisa la sección de fuentes de esta página para el número de decreto.'
        : 'Hubo anuncio institucional de la Ministra del Trabajo en la mesa de concertación y comunicación del Presidente. Eso no reemplaza el decreto. Hasta publicarlo en el Diario Oficial, trátalo como acuerdo anunciado, no como norma definitiva.',
    },
    {
      q: '¿Desde cuándo rige el SMMLV 2027?',
      a: 'La vigencia anunciada es el 1 de enero de 2027. En 2026 sigue aplicando el SMMLV vigente de ese año.',
    },
    {
      q: '¿Los $2.222.000 incluyen auxilio de transporte?',
      a: `Sí: ${formatPesos(SMMLV_2027)} + ${formatPesos(AUXILIO_2027)} = ${formatPesos(SMMLV_2027_CON_AUXILIO)}. El auxilio solo aplica si el trabajador tiene derecho (regla habitual: salario ≤ 2 SMMLV).`,
    },
    {
      q: '¿Quién firmó y quién se apartó?',
      a: 'Firmaron el Gobierno, gremios empresariales y centrales CGT, CTC y CDP. CUT y CPC se apartaron (pedían un incremento mayor). Eso no impide que el Gobierno formalice la cifra por decreto.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/salario-minimo-2027`,
      inLanguage: 'es-CO',
      datePublished: '2026-12-15',
      dateModified: LABOR_REVIEWED_AT,
      author: {
        '@type': 'Organization',
        name: 'Contabilizalo.com',
        url: base,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Contabilizalo.com',
        url: base,
        logo: {
          '@type': 'ImageObject',
          url: `${base}/logocontabilizalo-300x82.png`,
        },
      },
      image: [`${base}${HERO_SRC}`],
      about: {
        '@type': 'Thing',
        name: 'Salario mínimo legal mensual Colombia 2027',
      },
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
            <li className="text-gray-600">2027</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">{smmlv2027Eyebrow()}</p>
          <h1 className="page-title mt-4">
            Cuánto es el salario mínimo 2027 en Colombia
          </h1>
          <p className="page-lead">
            <strong>{formatPesos(SMMLV_2027)}</strong> (+{pctSmmlv}%). Auxilio de transporte{' '}
            <strong>{formatPesos(AUXILIO_2027)}</strong>. Con derecho a auxilio:{' '}
            {formatPesos(SMMLV_2027_CON_AUXILIO)}.
            {isSmmlv2027Vigente()
              ? ' Acto oficial publicado.'
              : ' Acuerdo de concertación; pendiente decreto en Diario Oficial.'}
          </p>
        </header>

        <figure className="mx-auto mb-8 max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
          <Image
            src={HERO_SRC}
            alt={HERO_ALT}
            width={1376}
            height={768}
            priority
            quality={80}
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <figcaption className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-slate-500">
            Resumen visual del anuncio 15-dic-2026. Cifras de concertación; no sustituyen el
            decreto. Elaboración Contabilizalo · revisión {LABOR_REVIEWED_AT}.
          </figcaption>
        </figure>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <NormativeStatusBanner />

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              SMMLV 2027 ({isSmmlv2027Vigente() ? 'vigente' : 'anunciado'})
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(SMMLV_2027)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              +{pctSmmlv}% vs. 2026 ({formatPesos(SMMLV_2026)}) · +
              {formatPesos(d.deltaSmmlv)} al mes
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Auxilio de transporte
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  <a
                    href="/auxilio-transporte-2027"
                    className="text-brand-800 hover:underline"
                  >
                    {formatPesos(AUXILIO_2027)}
                  </a>
                </dd>
                <dd className="mt-0.5 text-xs text-slate-500">
                  +{pctAuxilio}% · +{formatPesos(d.deltaAuxilio)} ·{' '}
                  <a
                    href="/auxilio-transporte-2027"
                    className="font-medium text-brand-700 hover:underline"
                  >
                    ficha auxilio 2027
                  </a>
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wide text-slate-500">
                  Mínimo + auxilio
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  {formatPesos(SMMLV_2027_CON_AUXILIO)}
                </dd>
                <dd className="mt-0.5 text-xs text-slate-500">
                  +{formatPesos(d.deltaTotal)} vs. paquete 2026
                </dd>
              </div>
            </dl>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/salario-minimo-2027"
            lead="Comparte esta consulta"
            text={`El salario mínimo 2027 es ${formatPesos(SMMLV_2027)}. Míralo aquí:`}
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Cuentas rápidas</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">2026</th>
                    <th className="px-4 py-3">{smmlv2027ColumnLabel()}</th>
                    <th className="px-4 py-3">Δ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium text-slate-900">SMMLV</td>
                    <td className="px-4 py-2.5">{formatPesos(SMMLV_2026)}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(SMMLV_2027)}</td>
                    <td className="px-4 py-2.5">{formatPesos(d.deltaSmmlv)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium text-slate-900">Auxilio</td>
                    <td className="px-4 py-2.5">{formatPesos(AUXILIO_2026)}</td>
                    <td className="px-4 py-2.5 font-semibold">{formatPesos(AUXILIO_2027)}</td>
                    <td className="px-4 py-2.5">{formatPesos(d.deltaAuxilio)}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium text-slate-900">
                      SMMLV + auxilio
                    </td>
                    <td className="px-4 py-2.5">
                      {formatPesos(SMMLV_2026 + AUXILIO_2026)}
                    </td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(SMMLV_2027_CON_AUXILIO)}
                    </td>
                    <td className="px-4 py-2.5">{formatPesos(d.deltaTotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">{smmlv2027DisclaimerShort()}</p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                SMMLV diario ≈ {formatPesos(Math.round(d.smmlvDiario))}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Auxilio diario ≈ {formatPesos(Math.round(d.auxilioDiario))}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Tope auxilio (2 SMMLV): {formatPesos(d.topeAuxilio)}
              </li>
              <li className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                Tope FSP (4 SMMLV): {formatPesos(d.topeFsp)}
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué tener en cuenta</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                <strong className="font-semibold text-slate-800">Decreto pendiente.</strong> El
                anuncio no sustituye la publicación en Diario Oficial / Función Pública.
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Vigencia.</strong> Desde el 1 de
                enero de 2027. En diciembre 2026 sigue el SMMLV {formatPesos(SMMLV_2026)}.
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Auxilio ≠ salario.</strong> Los{' '}
                {formatPesos(SMMLV_2027_CON_AUXILIO)} son SMMLV + auxilio cuando hay derecho;
                no todo el mundo recibe auxilio. Detalle en{' '}
                <a
                  href="/auxilio-transporte-2027"
                  className="font-medium text-brand-700 hover:underline"
                >
                  auxilio de transporte 2027
                </a>
                .
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Descuentos.</strong> Salud y
                pensión del trabajador (4% + 4% sobre IBC) reducen el neto. No confundas bruto
                con lo que llega a bolsillo.
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Acuerdo parcial.</strong> CUT y
                CPC se apartaron; otras centrales y gremios sí firmaron. El Gobierno puede
                igual emitir el decreto con la cifra anunciada.
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Nómina Excel.</strong> Las
                plantillas de Contabilizalo aún usan parámetros 2026 hasta actualizar por
                decreto. Proyecta 2027 a mano o espera la v siguiente.
              </li>
              <li>
                <strong className="font-semibold text-slate-800">Más cuentas 2027.</strong>{' '}
                <a
                  href="/salario-minimo-2027-neto"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Bruto vs neto
                </a>
                {' · '}
                <a
                  href="/costo-empleado-salario-minimo-2027"
                  className="font-medium text-brand-700 hover:underline"
                >
                  costo empleador
                </a>
                {' · '}
                <a
                  href="/prima-servicios-diciembre-2026"
                  className="font-medium text-brand-700 hover:underline"
                >
                  prima diciembre 2026
                </a>
                .
              </li>
            </ol>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo verificamos estas cifras</h2>
            <p className="mt-3 text-base text-slate-600">
              Contabilizalo no inventa el monto: cruza el anuncio institucional, prensa de
              referencia y el estado del decreto antes de publicar cifras.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                Anuncio del 15-dic-2026 atribuido a la Ministra del Trabajo en la mesa de
                concertación (cifras SMMLV / auxilio / % citadas de forma consistente en El Tiempo
                y Portafolio).
              </li>
              <li>
                Pieza oficial de Presidencia sobre la <strong>instalación</strong> de la mesa
                (27-nov-2026): documenta el proceso, no la cifra final.
              </li>
              <li>
                Portal MinTrabajo: al {LABOR_REVIEWED_AT} el comunicado del cierre aún no
                aparecía indexado; se deja el enlace institucional para el decreto/comunicado.
              </li>
              <li>
                Sin número de decreto en Diario Oficial → lo tratamos como{' '}
                <strong>anunciado</strong>, no vigente. Las plantillas Excel siguen en 2026.
              </li>
              <li>
                Nota de acuerdo parcial: CUT y CPC se apartaron; CGT, CTC, CDP y gremios
                firmaron.
              </li>
            </ol>
            <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Campo</th>
                    <th className="px-4 py-3">Valor</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Fecha del anuncio</td>
                    <td className="px-4 py-2.5">15 de diciembre de 2026</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Revisión Contabilizalo</td>
                    <td className="px-4 py-2.5">{LABOR_REVIEWED_AT}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Clasificación</td>
                    <td className="px-4 py-2.5">Anunciado (concertación)</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Vigencia anunciada</td>
                    <td className="px-4 py-2.5">1 de enero de 2027</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Pendiente</td>
                    <td className="px-4 py-2.5">Decreto en Diario Oficial</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Fuentes</h2>
            <p className="mt-3 text-base text-slate-600">
              Prioriza siempre el decreto cuando salga. Mientras tanto:
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="https://www.presidencia.gov.co/prensa/Paginas/Gobierno-Nacional-instala-mesa-de-concertacion-en-Bogota-para-definir-el-salario-minimo-de-2027-20261127.aspx"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Presidencia — instalación mesa de concertación SMMLV 2027
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Fuente oficial (27-nov-2026). Contexto del proceso; no trae aún la cifra
                  final.
                </p>
              </li>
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
                  Canal institucional para el comunicado/decreto. Al revisar ({LABOR_REVIEWED_AT}
                  ) el boletín del cierre del 15-dic aún no estaba indexado en el portal.
                </p>
              </li>
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="https://www.eltiempo.com/economia/por-consenso-salario-minimo-2027-queda-en-1927746-y-auxilio-de-transporte-en-294254-asi-quedan-las-cuentas-con-el-incremento-de-10-1-por-ciento-3609537"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  El Tiempo — cobertura del anuncio (15-dic-2026)
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Cita a la Ministra del Trabajo con las cifras {formatPesos(SMMLV_2027)} /{' '}
                  {formatPesos(AUXILIO_2027)} y aclara que falta el decreto.
                </p>
              </li>
              <li className="rounded-lg border border-slate-200 bg-white px-4 py-3">
                <a
                  href="https://www.portafolio.co/economia/gobierno/presidente-abelardo-de-la-espriella-celebra-acuerdo-del-salario-minimo-para-2027-colombia-lo-logramos-508371"
                  className="font-medium text-brand-700 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Portafolio — mensaje presidencial sobre el acuerdo
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  Refuerza las mismas cifras del consenso y el matiz del auxilio.
                </p>
              </li>
            </ul>
            <p className="mt-4 text-sm text-slate-500">
              Cuando publiquen el decreto, actualizaremos el estado a «vigente» aquí y en{' '}
              <a
                href="/salario-minimo-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                salario mínimo y aportes
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Aportes y nómina</h2>
            <p className="mt-3 text-base text-slate-600">
              Porcentajes de salud, pensión, parafiscales y provisiones no cambian con este
              anuncio; cambian las bases en pesos. Consulta la tabla completa en el hub:
            </p>
            <p className="mt-3">
              <a
                href="/salario-minimo-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                Salario mínimo Colombia — aportes y provisiones →
              </a>
            </p>
            <CatalogDownloadCta
              items={payrollDownloads}
              heading="Formatos laborales (parámetros 2026)"
              lead="Nómina, liquidación y vacaciones. Actualizaremos SMMLV 2027 en Excel tras el decreto."
              className="mt-6"
            />
          </section>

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
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cuánto sube el % del auxilio frente al SMMLV?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Auxilio anunciado +{pctAuxilio}% ({formatPct(AUXILIO_2027_PCT)}); SMMLV +
              {pctSmmlv}% ({formatPct(SMMLV_2027_PCT)}). Son variaciones distintas sobre bases
              2026 diferentes.
            </p>
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Información de referencia educativa. No constituye asesoría legal ni tributaria.
            Verifica el decreto en Diario Oficial y tu caso particular. Revisión Contabilizalo:{' '}
            {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/salario-minimo-2027" />
        </div>
      </div>
    </>
  );
}
