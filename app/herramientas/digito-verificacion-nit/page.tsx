import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import NitDvCalculator from '@/components/NitDvCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { explainNitCheckDigit } from '@/lib/herramientas/nit-dv';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Dígito de verificación del NIT: cómo calcularlo';
const PAGE_DESCRIPTION =
  'Calcula el dígito de verificación del NIT o de la cédula. En el RUT, el NIT va en la casilla 5 y el DV en la casilla 6.';

const EXAMPLE_NIT = '900123456';
const example = explainNitCheckDigit(EXAMPLE_NIT)!;

const FAQ = [
  {
    q: '¿Cómo se calcula el dígito de verificación del NIT?',
    a: 'Se multiplica cada dígito del NIT, de derecha a izquierda, por los pesos 3, 7, 13, 17, 19, 23, 29, 37, 41 y siguientes. Se suman los productos y se saca el residuo de dividir entre 11. Si el residuo es 0 o 1, ese es el dígito. Si es mayor, el dígito es 11 menos el residuo.',
  },
  {
    q: '¿El dígito de verificación del RUT es el mismo del NIT?',
    a: 'Sí. En el RUT, la casilla 5 es el NIT sin el dígito y la casilla 6 es el dígito de verificación de ese NIT. No son dos cálculos distintos.',
  },
  {
    q: '¿Cómo calcular el dígito de verificación de la cédula?',
    a: 'En la mayoría de personas naturales adultas, el NIT es el mismo número de la cédula. El dígito se calcula sobre el NIT de la casilla 5. Si el RUT muestra un NIT distinto a la cédula, se usa el número de esa casilla.',
  },
  {
    q: '¿Dónde consulto el dígito de verificación?',
    a: 'El dato oficial está en el RUT: casilla 5 el NIT y casilla 6 el DV. Esta calculadora reproduce el cálculo. No consulta el RUT ni confirma que el NIT esté inscrito en la DIAN.',
  },
  {
    q: '¿El dígito de verificación es el último dígito para los vencimientos?',
    a: 'No. El calendario de la DIAN usa el último dígito del NIT sin el dígito de verificación. Si el NIT es 900123456-8, el plazo se mira con el 6, no con el 8.',
  },
  {
    q: '¿Puedo calcular varios NIT en Excel?',
    a: 'Sí. La plantilla del dígito de verificación calcula el dígito de una lista de NIT, sin macros. Esta página calcula un NIT a la vez.',
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'dígito de verificación nit',
    'cómo calcular el dígito de verificación del nit',
    'calcular dígito de verificación',
    'dígito de verificación rut',
    'dígito de verificación cédula',
    'calculadora dígito de verificación nit',
    'dv nit',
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
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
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
      alternateName: [
        'Calculadora dígito de verificación NIT',
        'Calcular dígito de verificación del NIT',
        'DV del RUT',
      ],
      url: `${base}/herramientas/digito-verificacion-nit`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Herramientas', item: `${base}/herramientas` },
        {
          '@type': 'ListItem',
          position: 3,
          name: PAGE_TITLE,
          item: `${base}/herramientas/digito-verificacion-nit`,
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
            <li className="text-gray-600">Dígito de verificación del NIT</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Calculadora gratis · RUT</p>
          <h1 className="page-title mt-4">Dígito de verificación del NIT: cómo calcularlo</h1>
          <p className="page-lead">
            El dígito de verificación es el número que va después del guion. Para el NIT{' '}
            {EXAMPLE_NIT}, el dígito es <strong>{example.dv}</strong>, y se escribe{' '}
            {EXAMPLE_NIT}-{example.dv}. En el RUT, el NIT va en la casilla 5 y el dígito en la
            casilla 6.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <NitDvCalculator />

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="¿Varios NIT a la vez?"
              lead="La plantilla de Excel calcula el dígito de verificación de una lista. Pega los NIT en la columna A, sin el dígito."
              className="mt-6"
            />
          ) : null}

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué es el dígito de verificación del NIT</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El dígito de verificación, o DV, acompaña al NIT y sirve para detectar un error al
              escribir el número. El instructivo del RUT de la DIAN lo describe así:{' '}
              <em className="italic">
                «El dígito de verificación -DV- es un número único asignado de forma automática
                por el Sistema tecnológico de la DIAN, el cual no se considera como número
                integrante del NIT, cuya función es individualizar y garantizar la veracidad de
                su expedición y la exclusividad para el contribuyente al que se asigna»
              </em>
              .
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Por eso el formulario separa las dos cifras. La casilla 5 guarda el NIT. La casilla
              6 guarda el dígito. Quien busca el dígito de verificación del RUT está buscando esa
              casilla 6.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo calcular el dígito de verificación</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Toma el NIT sin el dígito. No incluyas puntos ni el número que va después del guion.</li>
              <li>
                Multiplica cada dígito, empezando por la derecha, por 3, 7, 13, 17, 19, 23, 29,
                37, 41, 43, 47, 53, 59, 67 y 71.
              </li>
              <li>Suma esos productos y divide la suma entre 11. Quédate con el residuo.</li>
              <li>
                Si el residuo es 0 o 1, ese es el dígito. Si es mayor, el dígito es 11 menos el
                residuo.
              </li>
            </ol>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La Orden Administrativa 4 de 1989 de la DIAN fija esa regla:{' '}
              <em className="italic">
                «si este número es igual a uno o cero, el dígito de verificación DV es el mismo
                valor, de lo contrario el DV es igual a once menos este número»
              </em>
              . El mismo anexo multiplica cada dígito por un número primo según su posición.
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo: NIT {EXAMPLE_NIT}</h2>
            <p className="mt-4 text-base text-slate-600">
              La suma de los productos da {example.sum}. El residuo de {example.sum} entre 11 es{' '}
              {example.rem}. Como {example.rem} es mayor que 1, el dígito es 11 − {example.rem} ={' '}
              {example.dv}. El NIT completo queda {EXAMPLE_NIT}-{example.dv}.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Dígito</th>
                    <th className="px-4 py-3">Peso</th>
                    <th className="px-4 py-3">Producto</th>
                  </tr>
                </thead>
                <tbody>
                  {example.steps.map((step, index) => (
                    <tr key={`${step.digit}-${index}`} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-mono">{step.digit}</td>
                      <td className="px-4 py-2.5">{step.weight}</td>
                      <td className="px-4 py-2.5">{step.product}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-slate-200 bg-slate-50 font-semibold">
                    <td className="px-4 py-2.5" colSpan={2}>
                      Suma
                    </td>
                    <td className="px-4 py-2.5">{example.sum}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              El ejemplo de la Orden Administrativa 4 de 1989 usa el NIT 860.324.218 y llega al
              dígito 1. La calculadora aplica la misma regla a ese número y a cualquier otro NIT
              de hasta 15 dígitos.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Cédula, persona natural y último dígito</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              En la mayoría de personas naturales adultas, el NIT coincide con la cédula. El
              dígito se calcula sobre ese número. Hay casos en los que la DIAN asignó un NIT
              distinto, por ejemplo en los rangos 600 millones o 700 millones. En esos casos se
              calcula sobre el NIT de la casilla 5, no sobre otro documento.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El último dígito que usa el calendario tributario es otra cifra. Se toma del NIT
              sin el dígito de verificación. En {EXAMPLE_NIT}-{example.dv}, el vencimiento se
              mira con el {EXAMPLE_NIT.slice(-1)}. Las fechas según ese dígito están en el{' '}
              <a
                href="/herramientas/calendario-tributario"
                className="font-medium text-brand-700 hover:underline"
              >
                calendario tributario DIAN
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Dónde ver el dígito oficial</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Si el NIT ya está inscrito, el dígito oficial es el de la casilla 6 del RUT. La
              calculadora sirve para obtenerlo o para revisar si un número cuadra. No reemplaza
              la consulta del RUT ni el trámite en la DIAN. Qué es ese registro y para qué se
              usa está en{' '}
              <a href="/que-es-el-rut" className="font-medium text-brand-700 hover:underline">
                qué es el RUT
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-base text-slate-600">
                  {item.a}
                </p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a href="/que-es-el-rut" className="font-medium text-brand-700 hover:underline">
              Qué es el RUT
            </a>
            {' · '}
            <a
              href="/plantilla-digito-verificacion-nit-excel"
              className="font-medium text-brand-700 hover:underline"
            >
              Plantilla del dígito de verificación
            </a>
            {' · '}
            <a
              href="/herramientas/calendario-tributario"
              className="font-medium text-brand-700 hover:underline"
            >
              Calendario tributario
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
            </a>
          </p>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Herramienta educativa. El cálculo se hace en el navegador y no consulta la DIAN.
            Fuentes: Orden Administrativa DIAN 4 de 1989; instructivo del RUT IN-CAC-0237,
            casillas 5 y 6.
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
