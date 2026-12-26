import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { PRIMA_TOOL_HREF } from '@/lib/herramientas/prima-servicios';
import {
  AUXILIO_2026,
  LABOR_REVIEWED_AT,
  SMMLV_2026,
  calcularPrima,
  formatPesos,
} from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const BASE_MINIMO = SMMLV_2026 + AUXILIO_2026;
const PRIMA_SEMESTRE = calcularPrima(BASE_MINIMO, 180);
const PRIMA_3_MESES = calcularPrima(BASE_MINIMO, 90);
const TOPE_AUXILIO_2026 = SMMLV_2026 * 2;
const PLAZO = '20 de diciembre de 2026';
const PLAZO_JUNIO = '30 de junio';

const PAGE_TITLE = 'Cómo calcular la prima de servicios diciembre 2026';
const PAGE_DESCRIPTION = `Prima de servicios diciembre 2026: fórmula, plazo ${PLAZO}, renuncia, mitos y ejemplo al mínimo (${formatPesos(PRIMA_SEMESTRE)}). Calculadora gratis incluida.`;
const OG_TITLE = `Prima diciembre 2026: hasta el ${PLAZO}`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'prima de servicios diciembre 2026',
    'cómo calcular prima de servicios Colombia',
    'prima con auxilio de transporte',
    'prima de navidad 2026',
    'plazo prima de servicios diciembre',
    'si renuncio pierdo la prima',
  ],
  alternates: { canonical: `${getSiteUrl()}/prima-servicios-diciembre-2026` },
  openGraph: {
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/prima-servicios-diciembre-2026`,
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function PrimaServiciosDiciembre2026Page() {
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
      q: '¿Hasta cuándo se paga la prima de servicios de diciembre 2026?',
      a: `A más tardar el ${PLAZO} (art. 306 CST: dentro de los primeros veinte días de diciembre).`,
    },
    {
      q: '¿Cuánto es la prima de un trabajador con salario mínimo y auxilio en 2026?',
      a: `Base ${formatPesos(BASE_MINIMO)} (SMMLV ${formatPesos(SMMLV_2026)} + auxilio ${formatPesos(AUXILIO_2026)}). Semestre completo: ${formatPesos(PRIMA_SEMESTRE)}. Tres meses: ${formatPesos(PRIMA_3_MESES)}.`,
    },
    {
      q: '¿El auxilio de transporte entra en la base de la prima?',
      a: `Sí, cuando el trabajador tiene derecho al auxilio (regla habitual: salario ≤ 2 SMMLV, en 2026 hasta ${formatPesos(TOPE_AUXILIO_2026)}).`,
    },
    {
      q: '¿Si renuncio pierdo la prima de servicios?',
      a: 'No. La renuncia no borra la prima causada: te pagan la proporción de días laborados en el semestre, normalmente en la liquidación del contrato.',
    },
    {
      q: '¿Me pueden quitar la prima por una falta o despido con justa causa?',
      a: 'La prima se causa por el tiempo efectivamente laborado. El retiro (con o sin justa causa) no “anula” lo ya causado; se liquida la proporción correspondiente. Casos sin vínculo laboral (p. ej. solo prestación de servicios) son otra historia: ahí no aplica esta prestación.',
    },
    {
      q: '¿La prima genera aportes a seguridad social?',
      a: 'La prima de servicios no constituye salario ni integra el IBC; no genera aportes adicionales a seguridad social por ese concepto.',
    },
    {
      q: '¿Quién no completó el semestre también recibe prima?',
      a: 'Sí, proporcional a los días laborados en el semestre. No hace falta haber trabajado los seis meses completos.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      url: `${base}/prima-servicios-diciembre-2026`,
      inLanguage: 'es-CO',
      datePublished: '2026-12-16',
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
            <li className="text-gray-600">Prima diciembre 2026</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Plazo · {PLAZO}</p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            Segunda cuota del año: 15 días de salario por semestre (o proporcional). Con mínimo +
            auxilio y semestre completo:{' '}
            <strong>{formatPesos(PRIMA_SEMESTRE)}</strong>.
          </p>
          <p className="mt-5">
            <a href={PRIMA_TOOL_HREF} className="btn-primary">
              Calcula tu prima en 3 pasos
            </a>
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section
            className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-sm text-amber-950 sm:p-6"
            role="note"
          >
            <p className="font-semibold">Respuesta rápida</p>
            <p className="mt-2 leading-relaxed">
              Fórmula habitual:{' '}
              <strong>prima = base salarial × días computables ÷ 360</strong>. Semestre completo =
              180 días. Incluye auxilio de transporte cuando aplica. Págala a más tardar el{' '}
              <strong>{PLAZO}</strong>.
            </p>
          </section>

          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Ejemplo · mínimo 2026 + auxilio · semestre completo
            </p>
            <p className="mt-2 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {formatPesos(PRIMA_SEMESTRE)}
            </p>
            <p className="mt-3 text-base text-slate-600">
              Base {formatPesos(BASE_MINIMO)} × 180 / 360
            </p>
            <p className="mt-4 text-sm text-slate-600">
              ¿Otros montos o días? Usa la{' '}
              <a
                href={PRIMA_TOOL_HREF}
                className="font-medium text-brand-700 hover:underline"
              >
                calculadora de prima de servicios
              </a>
              .
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/prima-servicios-diciembre-2026"
            lead="Comparte esta consulta"
            text={`La prima de un semestre completo al mínimo 2026 es ${formatPesos(PRIMA_SEMESTRE)}. Míralo aquí:`}
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo se calcula</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-base text-slate-600">
              <li>
                Arma la <strong className="text-slate-800">base</strong>: salario ordinario +
                factores salariales del semestre + auxilio si hay derecho.
              </li>
              <li>
                Cuenta los <strong className="text-slate-800">días computables</strong> del
                semestre (julio–diciembre para la cuota de diciembre). Ingreso a mitad de
                periodo → proporción.
              </li>
              <li>
                Aplica <strong className="text-slate-800">base × días ÷ 360</strong>. Semestre
                completo ≈ 50 % de la base mensual.
              </li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Plazos legales (vista trabajador)</h2>
            <p className="mt-3 text-base text-slate-600">
              La prima se paga en <strong>dos cuotas</strong> al año (art. 306 CST):
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">Primera cuota:</strong> a más tardar el{' '}
                {PLAZO_JUNIO} (semestre enero–junio).
              </li>
              <li>
                <strong className="text-slate-800">Segunda cuota:</strong> dentro de los primeros
                20 días de diciembre — en 2026, a más tardar el <strong>{PLAZO}</strong>{' '}
                (semestre julio–diciembre).
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Si tu empleador se pasa de la fecha sin justificación válida, puedes reclamar ante
              el Ministerio del Trabajo o por la vía laboral. Guarda desprendibles y la
              liquidación.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Si renunciaste o te liquidaron</h2>
            <p className="mt-3 text-base text-slate-600">
              Al terminar el contrato (renuncia, despido u otra forma de terminación) no
              “desaparece” la prima del tiempo que ya trabajaste en el semestre. Se liquida{' '}
              <strong>en proporción</strong> a los días computables y suele ir en la liquidación
              final junto con cesantías, intereses y vacaciones pendientes, según tu caso.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Ejemplo: mínimo + auxilio y 90 días en el semestre → aproximadamente{' '}
              <strong>{formatPesos(PRIMA_3_MESES)}</strong> (misma fórmula: base × 90 ÷ 360).
            </p>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplos con el mínimo 2026</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Caso</th>
                    <th className="px-4 py-3">Días</th>
                    <th className="px-4 py-3">Prima</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Semestre completo + auxilio</td>
                    <td className="px-4 py-2.5">180</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(PRIMA_SEMESTRE)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Tres meses + auxilio</td>
                    <td className="px-4 py-2.5">90</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(PRIMA_3_MESES)}
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      Solo SMMLV (sin derecho a auxilio)
                    </td>
                    <td className="px-4 py-2.5">180</td>
                    <td className="px-4 py-2.5 font-semibold">
                      {formatPesos(calcularPrima(SMMLV_2026, 180))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              SMMLV 2026 {formatPesos(SMMLV_2026)} · auxilio {formatPesos(AUXILIO_2026)}. Revisión{' '}
              {LABOR_REVIEWED_AT}.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Mitos frecuentes</h2>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">
                  “Si renuncio, pierdo la prima.”
                </strong>{' '}
                Falso. Se paga lo causado en proporción a los días del semestre.
              </li>
              <li>
                <strong className="text-slate-800">
                  “Solo cobra quien completó los seis meses.”
                </strong>{' '}
                Falso. Quien entró a mitad de semestre también tiene derecho proporcional.
              </li>
              <li>
                <strong className="text-slate-800">
                  “Me la quitan por una falta.”
                </strong>{' '}
                La prima no es un “premio” que el empleador retire a discreción por el tiempo ya
                laborado; se liquida según la norma y el tiempo computable. Otra cosa es no
                tener vínculo laboral (ahí no nace la prestación).
              </li>
              <li>
                <strong className="text-slate-800">
                  “El auxilio nunca entra en la base.”
                </strong>{' '}
                Cuando tienes derecho al auxilio, suele incluirse en la base de la prima.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Errores frecuentes (empleador)</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Creer que solo cobra quien completó el semestre (siempre hay proporción).</li>
              <li>Olvidar el auxilio en la base cuando el trabajador sí tiene derecho.</li>
              <li>Pagar después del 20 de diciembre sin causa justificada.</li>
              <li>Incluir la prima en el IBC de seguridad social.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Checklist empleador</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Listado de activos del semestre con fecha de ingreso/retiro.</li>
              <li>Base por persona (variables, extras, auxilio).</li>
              <li>Liquidación y pago ≤ {PLAZO}.</li>
              <li>Comprobante / desprendible archivado.</li>
            </ol>
            <p className="mt-4 text-base text-slate-600">
              Para proyectar 2027 con el mínimo anunciado, mira{' '}
              <a
                href="/salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                salario mínimo 2027
              </a>{' '}
              y el{' '}
              <a
                href="/costo-empleado-salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                costo del empleado al mínimo
              </a>
              .
            </p>
          </section>

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Liquidar prima en Excel"
            lead="Nómina y liquidación de contrato Contabilizalo (parámetros 2026 vigentes)."
            className="mt-10"
          />

          <section className="mt-10 rounded-2xl border border-brand-200 bg-brand-50/40 p-5 sm:p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Calcula tu caso en segundos
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Salario, auxilio y días del semestre → estimado al instante (aproximado).
            </p>
            <p className="mt-4">
              <a href={PRIMA_TOOL_HREF} className="btn-primary">
                Ir a la calculadora de prima
              </a>
            </p>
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
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Referencia educativa (CST art. 306 y práctica contable habitual). No es asesoría
            laboral. Revisión: {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/prima-servicios-diciembre-2026" />
        </div>
      </div>
    </>
  );
}
