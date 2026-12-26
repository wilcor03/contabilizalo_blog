import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PrimaServiciosCalculator from '@/components/PrimaServiciosCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import {
  PRIMA_ARTICLE_HREF,
  PRIMA_PLAZO_DICIEMBRE,
  PRIMA_PLAZO_JUNIO,
  formatPesos,
  PRIMA_DEFAULT_AUXILIO,
  PRIMA_DEFAULT_SALARIO,
} from '@/lib/herramientas/prima-servicios';
import { LABOR_REVIEWED_AT, calcularPrima } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const ejemploCompleto = calcularPrima(
  PRIMA_DEFAULT_SALARIO + PRIMA_DEFAULT_AUXILIO,
  180,
);
const ejemploBase = PRIMA_DEFAULT_SALARIO + PRIMA_DEFAULT_AUXILIO;

const PAGE_TITLE =
  'Calculadora de prima de servicios Colombia 2026';
const PAGE_DESCRIPTION = `Calcula gratis cuánto te toca de prima de servicios en Colombia. Fórmula base × días ÷ 360. Plazos ${PRIMA_PLAZO_JUNIO} y ${PRIMA_PLAZO_DICIEMBRE}. Ejemplo mínimo + auxilio (semestre): ${formatPesos(ejemploCompleto)}.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'calculadora prima de servicios',
    'calcular prima de servicios Colombia',
    'cuánto me toca de prima',
    'calculadora prima de servicios 2026',
    'fórmula prima de servicios Colombia',
    'prima diciembre calculadora',
    'prima de servicios online gratis',
  ],
  alternates: {
    canonical: `${getSiteUrl()}/herramientas/calculadora-prima-servicios`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/calculadora-prima-servicios`,
    images: [
      { url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function CalculadoraPrimaServiciosPage() {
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
      q: '¿Cómo se calcula la prima de servicios en Colombia?',
      a: `Fórmula habitual: (salario + auxilio si aplica) × días laborados en el semestre ÷ 360. Semestre completo ≈ 180 días. Ejemplo con mínimo + auxilio 2026: base ${formatPesos(ejemploBase)} → ${formatPesos(ejemploCompleto)}.`,
    },
    {
      q: '¿Cuánto me toca de prima si gano el mínimo?',
      a: `Con salario mínimo 2026 más auxilio de transporte y semestre completo, el estimado es ${formatPesos(ejemploCompleto)}. Usa la calculadora arriba si trabajaste menos días o tienes otro salario.`,
    },
    {
      q: '¿Hasta cuándo deben pagarme la prima?',
      a: `Primera cuota a más tardar el ${PRIMA_PLAZO_JUNIO}; segunda dentro de los primeros 20 días de diciembre (en la práctica, ≤ ${PRIMA_PLAZO_DICIEMBRE}). Art. 306 del CST.`,
    },
    {
      q: '¿Si renuncio pierdo la prima?',
      a: 'No. La renuncia no elimina la prima causada: te pagan la proporción de días laborados en el semestre, normalmente en la liquidación del contrato.',
    },
    {
      q: '¿Esta calculadora de prima es exacta?',
      a: 'Es una estimación con la fórmula habitual (base × días ÷ 360). Variables, comisiones, horas extras o novedades pueden cambiar la base. No sustituye la liquidación de tu empleador.',
    },
    {
      q: '¿Quién no tiene derecho a prima de servicios?',
      a: 'Quien no tiene vínculo laboral (por ejemplo, un contrato de prestación de servicios sin relación de trabajo). Si eres trabajador dependiente, la prima se causa por el tiempo laborado.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: [
        'Calculadora prima de servicios',
        'Calcular prima de servicios Colombia',
      ],
      url: `${base}/herramientas/calculadora-prima-servicios`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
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
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: `${base}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Herramientas',
          item: `${base}/herramientas`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Calculadora de prima de servicios',
          item: `${base}/herramientas/calculadora-prima-servicios`,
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
              <a href="/herramientas" className="hover:text-brand-600">
                Herramientas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Prima de servicios</li>
          </ol>
        </nav>

        <header className="mx-auto mb-6 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · Colombia 2026</p>
          <h1 className="page-title mt-4">
            Calculadora de prima de servicios Colombia
          </h1>
          <p className="page-lead">
            Calcula <strong>cuánto te toca de prima</strong> en 3 pasos: salario,
            auxilio de transporte y días del semestre. Resultado aproximado al
            instante (fórmula legal habitual).
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <PrimaServiciosCalculator />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">
              Cómo se calcula la prima de servicios
            </h2>
            <p className="mt-4 text-base text-slate-600">
              En Colombia la fórmula práctica es:{' '}
              <strong className="text-slate-800">
                (salario mensual + auxilio si aplica) × días ÷ 360
              </strong>
              . Un semestre completo usa unos 180 días. Con salario mínimo 2026 +
              auxilio y semestre completo, el estimado es{' '}
              <strong className="text-slate-800">
                {formatPesos(ejemploCompleto)}
              </strong>
              .
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Suma el salario base y el auxilio de transporte (si tienes derecho).</li>
              <li>Multiplica por los días laborados en el semestre (máx. ~180).</li>
              <li>Divide entre 360. Ese valor es tu prima estimada de la cuota.</li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que te importa como empleado</h2>
            <ul className="mt-4 space-y-4 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">Dos pagos al año.</strong> Una
                cuota a más tardar el {PRIMA_PLAZO_JUNIO} y otra a más tardar el{' '}
                {PRIMA_PLAZO_DICIEMBRE}. Cada una equivale a unos 15 días de salario
                por semestre completo (o la proporción).
              </li>
              <li>
                <strong className="text-slate-800">Si renuncias o te liquidan.</strong>{' '}
                No “pierdes” la prima causada: te deben la proporción de días
                trabajados en ese semestre, casi siempre en la liquidación.
              </li>
              <li>
                <strong className="text-slate-800">Cuándo no hay prima.</strong> Si no
                hay contrato de trabajo (p. ej. solo prestación de servicios sin
                vínculo laboral), no aplica esta prestación. No confundas con
                “castigos” por renunciar: el tiempo laborado sí se liquida.
              </li>
              <li>
                <strong className="text-slate-800">Auxilio de transporte.</strong>{' '}
                Cuando tienes derecho, suele entrar en la base de la prima (tope
                habitual: hasta 2 salarios mínimos).
              </li>
            </ul>
            <p className="mt-5 text-base text-slate-600">
              Guía con ejemplos, mitos y checklist:{' '}
              <a
                href={PRIMA_ARTICLE_HREF}
                className="font-medium text-brand-700 hover:underline"
              >
                cómo calcular la prima de servicios diciembre 2026
              </a>
              {' · '}
              <a
                href="/cuando-y-como-se-paga-la-prima-de-servicios-plazos"
                className="font-medium text-brand-700 hover:underline"
              >
                cuándo se paga la prima
              </a>
              .
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <CatalogDownloadCta
            items={payrollDownloads}
            heading="Liquidación en Excel"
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
            Herramienta educativa. El resultado es aproximado y no constituye
            asesoría laboral ni liquidación oficial. Revisión Contabilizalo:{' '}
            {LABOR_REVIEWED_AT}.
          </p>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
