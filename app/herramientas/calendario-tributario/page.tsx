import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CalendarioTributarioApp from '@/components/CalendarioTributarioApp';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { CALENDARIO_META } from '@/lib/herramientas/calendario-tributario';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Calendario tributario DIAN 2026 por NIT';
const PAGE_DESCRIPTION =
  'Consulta vencimientos DIAN 2026 por NIT. El cierre de diciembre ya aparece con fecha en enero 2027: retención e IVA del 13 al 26, según el último dígito.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'calendario tributario 2026',
    'calendario dian 2026',
    'vencimientos dian por nit',
    'retención en la fuente fechas',
    'iva bimestral vencimiento',
    'declarar renta fechas nit',
    'vencimientos dian enero 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/calendario-tributario` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/calendario-tributario`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function CalendarioTributarioPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      url: `${base}/herramientas/calendario-tributario`,
      applicationCategory: 'FinanceApplication',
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
          name: '¿Cómo sé mi fecha de vencimiento DIAN?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La DIAN fija plazos según el último dígito del NIT sin el dígito de verificación. Introduce tu NIT en esta herramienta y marca las obligaciones de tu RUT.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Esta herramienta reemplaza al calendario oficial DIAN?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Es una consulta orientativa basada en el Calendario Tributario DIAN 2026. Confirma siempre en el PDF o portal oficial si hubo comunicados o cambios.',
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
            <li className="text-gray-600">Calendario tributario</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">Calendario tributario DIAN 2026 por NIT</h1>
          <p className="page-lead">
            Escribe tu NIT (sin DV), marca retención, IVA o renta según tu caso y mira qué debes
            declarar y en qué fecha. Datos del calendario oficial DIAN {CALENDARIO_META.year}. El
            cierre de diciembre ya vence en enero de 2027: consulta la{' '}
            <a
              href="/vencimientos-dian-enero-2027"
              className="font-medium text-brand-700 hover:underline"
            >
              tabla de vencimientos de enero 2027
            </a>
            . El título sigue en 2026 porque el PDF anual 2027 todavía no es la pieza publicada.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <CalendarioTributarioApp />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo funciona</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Pega el NIT o cédula sin el dígito de verificación.</li>
              <li>Marca solo las obligaciones que te aplican (RUT / calificación DIAN).</li>
              <li>Revisa la lista de próximos vencimientos ordenada por fecha.</li>
              <li>
                Contrasta con el{' '}
                <a
                  href={CALENDARIO_META.sourceUrl}
                  className="font-medium text-brand-700 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PDF oficial DIAN
                </a>{' '}
                si hubo comunicados posteriores.
              </li>
            </ol>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué incluye (versión simple)</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Retención en la fuente (mensual)</li>
              <li>IVA bimestral y cuatrimestral</li>
              <li>Renta grandes contribuyentes y personas jurídicas</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Aún no detalla renta de personas naturales por rangos de dos dígitos, ICA distrital ni
              todos los impuestos especiales: consulta el PDF DIAN para esos casos. Más adelante:
              Excel descargable, app y alertas de pago (membresía).
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿El dígito es con o sin verificación?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Sin DV. Si tu NIT es 900.123.456-8, el último dígito para plazos es el 6.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Las alertas ya están activas?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Todavía no. Puedes apuntarte en la lista de espera arriba; la consulta web seguirá
              gratis.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/que-es-el-calendario-tributario-y-como-entenderlo"
              className="font-medium text-brand-700 hover:underline"
            >
              Qué es el calendario tributario
            </a>
            {' · '}
            <a
              href="/como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian"
              className="font-medium text-brand-700 hover:underline"
            >
              Formulario 350
            </a>
            {' · '}
            <a
              href="/herramientas/digito-verificacion-nit"
              className="font-medium text-brand-700 hover:underline"
            >
              Dígito de verificación NIT
            </a>
            {' · '}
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
