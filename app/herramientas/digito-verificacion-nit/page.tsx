import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import NitDvCalculator from '@/components/NitDvCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';

/** Título orientado a queries orgánicas: «cómo calcular» + NIT + RUT (casilla 6). */
const PAGE_TITLE = 'Cómo calcular el dígito de verificación del NIT (RUT)';
const PAGE_DESCRIPTION =
  'Calculadora gratis del dígito de verificación (DV) del NIT / RUT en Colombia. Algoritmo DIAN, resultado al instante y explicación paso a paso. Casilla 5 y 6 del RUT.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'cómo calcular el dígito de verificación del nit',
    'cómo calcular dígito de verificación rut',
    'dígito de verificación nit',
    'dígito de verificación rut',
    'calculadora dígito verificación',
    'plantilla excel dígito verificación nit',
    'dv nit colombia',
    'casilla 6 rut',
  ],
  alternates: {
    canonical: `${getSiteUrl()}/herramientas/digito-verificacion-nit`,
  },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/digito-verificacion-nit`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function DigitoVerificacionNitPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const excelDownloads = resolveCatalogDownloads(['digito-verificacion-nit-excel']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      url: `${base}/herramientas/digito-verificacion-nit`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cómo calcular el dígito de verificación del NIT o del RUT?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Se multiplican los dígitos del NIT (casilla 5 del RUT, sin DV) por los pesos 3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67 y 71 desde la derecha. La suma se divide módulo 11: si el residuo es 0 o 1, ese es el DV (casilla 6); si es mayor, el DV es 11 menos el residuo.',
          },
        },
        {
          '@type': 'Question',
          name: '¿El dígito de verificación del RUT es el mismo del NIT?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. En el RUT, la casilla 5 es el NIT y la casilla 6 es el dígito de verificación de ese mismo NIT. No son dos algoritmos distintos.',
          },
        },
        {
          '@type': 'Question',
          name: '¿El dígito de verificación sirve para cédula?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'El mismo algoritmo se usa con el número de identificación (cédula) cuando es la base del NIT de persona natural. Verifica siempre el RUT oficial ante la DIAN.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Esta calculadora reemplaza al RUT de la DIAN?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Solo calcula el dígito de verificación. La inscripción y actualización del RUT se hacen en los canales oficiales de la DIAN (MUISCA).',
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
              <a href="/herramientas" className="hover:text-brand-600">
                Herramientas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Dígito de verificación NIT / RUT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Calculadora gratis</p>
          <h1 className="page-title mt-4">
            Cómo calcular el dígito de verificación del NIT (RUT)
          </h1>
          <p className="page-lead">
            Escribe el NIT o la cédula (casilla 5 del RUT, sin el DV) y obtén al instante el
            dígito de verificación (casilla 6). Mismo algoritmo DIAN; sin registro.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <NitDvCalculator />

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="¿Varios NIT a la vez?"
              lead="Calcula el dígito de verificación para múltiples NIT: descarga la plantilla de Excel (sin macros). Pega la lista en la columna A y listo."
              className="mt-6"
            />
          ) : null}

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué es el dígito de verificación del NIT / RUT</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El dígito de verificación (DV) acompaña al NIT después del guion (por ejemplo{' '}
              <span className="font-mono text-slate-800">900123456-8</span>). En el{' '}
              <strong>RUT</strong> de la DIAN, el NIT va en la <strong>casilla 5</strong> y el DV
              en la <strong>casilla 6</strong>. Por eso mucha gente busca «dígito de verificación
              del RUT»: es el mismo DV del NIT.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Se calcula con pesos y módulo 11 (Orden Administrativa DIAN). Úsalo en formularios,
              bancos y facturación electrónica. Esta página no consulta MUISCA: el cálculo es
              local en tu navegador.
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo usarla</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Escribe o pega el NIT <strong>sin</strong> el dígito de verificación.</li>
              <li>El DV aparece de inmediato debajo del campo.</li>
              <li>Copia el NIT completo con guion si lo necesitas en otro formulario.</li>
              <li>Opcional: abre «paso a paso» para ver pesos y residuo.</li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cómo calcular el dígito de verificación del NIT o del RUT?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Cada dígito del NIT (sin DV) se multiplica por un peso (3, 7, 13… desde la derecha).
              Se suma, se saca módulo 11 y, si el residuo es mayor que 1, el DV es 11 menos ese
              residuo. Es el valor de la casilla 6 del RUT.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿El DV del RUT es distinto al del NIT?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. En el RUT, casilla 5 = NIT y casilla 6 = DV del mismo NIT. «DV del RUT» y «DV
              del NIT» son la misma cifra.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Sirve para cédula?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              En persona natural el NIT suele ser la cédula; el algoritmo es el mismo. Confirma
              siempre frente a tu RUT oficial.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Esta calculadora reemplaza al RUT de la DIAN?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Solo calcula el DV. Inscripción o actualización del RUT: canales oficiales
              DIAN (MUISCA).
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Siguiente:{' '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Convertidor UVT
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
            </a>
            {' · '}
            <a href="/consultas" className="font-medium text-brand-700 hover:underline">
              Consultas
            </a>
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
