import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import ImpuestoVehicularApp from '@/components/ImpuestoVehicularApp';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  IMPUESTO_VEHICULAR_FICHAS,
  IMPUESTO_VEHICULAR_HREF,
  IMPUESTO_VEHICULAR_REVIEWED_AT,
} from '@/lib/herramientas/impuesto-vehicular';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Impuesto vehicular en Colombia: dónde pagar y fechas';
const PAGE_DESCRIPTION =
  'Consulta dónde pagar el impuesto vehicular según la ciudad de matrícula. Fichas de Bogotá y los 32 departamentos, con enlace oficial, fechas y alivios cuando la fuente ya los publicó.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'impuesto vehicular',
    'impuesto vehicular bogota',
    'impuesto vehicular medellin',
    'impuesto vehicular cali',
    'impuesto vehicular antioquia',
    'donde pagar impuesto de vehiculo',
    'impuesto de vehiculos colombia',
    'impuesto vehicular 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}${IMPUESTO_VEHICULAR_HREF}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}${IMPUESTO_VEHICULAR_HREF}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

const faq = [
  {
    q: '¿Dónde se paga el impuesto vehicular en Colombia?',
    a: 'Se declara y se paga ante el departamento, o ante Bogotá, donde el vehículo está matriculado. No se paga en el municipio donde vive la persona. Cundinamarca no incluye a Bogotá.',
  },
  {
    q: '¿Dónde pago el impuesto vehicular si el carro está matriculado en Medellín?',
    a: 'En Antioquia. Medellín, Envigado, Bello e Itagüí abren la ficha de Antioquia. El portal oficial es vehiculosantioquia.com.co. Para 2027, la Ordenanza 43 de 2026 da 10% de descuento hasta el 31 de marzo y plazo sin sanción hasta el 30 de julio.',
  },
  {
    q: '¿El impuesto vehicular de Bogotá se paga en Cundinamarca?',
    a: 'No. Bogotá cobra el impuesto de los vehículos matriculados en el Distrito. Soacha, Chía y Funza se pagan en Cundinamarca. El calendario 2027 de Bogotá seguía en proyecto al 25 de diciembre de 2026.',
  },
  {
    q: '¿Dónde pago el impuesto vehicular de Cali?',
    a: 'En el Valle del Cauca, en vehiculosvalle.com.co. El calendario ordinario de 2027 no estaba publicado al 25 de diciembre de 2026. Sí hay un alivio oficial de intereses y sanciones: 100% hasta el 31 de diciembre de 2026 y 80% del 1 de enero al 28 de febrero de 2027.',
  },
  {
    q: '¿La placa dice en qué departamento se paga?',
    a: 'No. La placa nacional no indica el lugar de matrícula. Hay que mirar la ciudad de matrícula en la licencia de tránsito o en el RUNT.',
  },
  {
    q: '¿Las motos de 125 cc pagan impuesto vehicular?',
    a: 'La Ley 488 de 1998 excluye bicicletas, motonetas y motocicletas con motor hasta de 125 cc. También excluye, entre otros, el transporte público de pasajeros y de carga. Bogotá u otro departamento puede tener reglas propias: confírmalas en la fuente oficial de esa ficha.',
  },
  {
    q: '¿Esta página calcula cuánto debo pagar?',
    a: 'No. El valor sale de la liquidación del departamento o de Bogotá, con el avalúo que fija el Ministerio de Transporte. Aquí ves dónde pagar, el enlace oficial y las fechas que ya están publicadas.',
  },
  {
    q: '¿El impuesto vehicular es lo mismo que el SOAT?',
    a: 'No. El SOAT es el seguro obligatorio y se compra con una aseguradora. El impuesto vehicular es un tributo anual del departamento o de Bogotá donde está matriculado el vehículo.',
  },
];

function ImpuestoVehicularFallback() {
  return (
    <div className="animate-pulse rounded-2xl border-2 border-brand-200 bg-sky-50/50 p-8 text-sm text-slate-500">
      Cargando consulta de impuesto vehicular…
    </div>
  );
}

export default function ImpuestoVehicularPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: [
        'Impuesto vehicular Bogotá',
        'Impuesto vehicular Medellín',
        'Impuesto vehicular Cali',
        'Dónde pagar el impuesto de vehículos',
      ],
      url: `${base}${IMPUESTO_VEHICULAR_HREF}`,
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
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Herramientas',
          item: `${base}/herramientas`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Impuesto vehicular',
          item: `${base}${IMPUESTO_VEHICULAR_HREF}`,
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
      <div className="container-blog py-6 sm:py-8">
        <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-gray-400">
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
            <li className="text-gray-600">Impuesto vehicular</li>
          </ol>
        </nav>

        <header className="mx-auto mb-4 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · Colombia</p>
          <h1 className="page-title mt-3">Impuesto vehicular en Colombia: dónde pagar y fechas</h1>
          <p className="page-lead">
            El impuesto de vehículos se paga donde el carro o la moto está matriculado: en el
            departamento o en Bogotá. No se paga en la alcaldía de la ciudad donde vives. Escribe
            la ciudad de matrícula y abre el portal oficial.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm leading-relaxed text-slate-600">
            Contabilizalo no recauda este impuesto. Antes de pagar, confirma el valor y la fecha en
            el portal oficial. Desconfía de enlaces que lleguen por mensaje y pidan pagar en otra
            página.
          </p>

          <Suspense fallback={<ImpuestoVehicularFallback />}>
            <ImpuestoVehicularApp />
          </Suspense>

          <div className="mt-6">
            <ShareBar
              title={PAGE_TITLE}
              url={IMPUESTO_VEHICULAR_HREF}
              text="Dónde pagar el impuesto vehicular en Colombia, según la ciudad de matrícula."
            />
          </div>

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo saber dónde pagar</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Mira la ciudad de matrícula en la licencia de tránsito. La placa no basta.</li>
              <li>Busca esa ciudad. Medellín abre Antioquia. Soacha abre Cundinamarca. Bogotá abre Bogotá.</li>
              <li>Entra solo al portal oficial de esa ficha y liquida con la placa.</li>
              <li>Si la ficha dice pendiente o proyecto, la fecha de 2027 todavía no está en firme.</li>
            </ol>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {faq.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Herramienta informativa. No liquida ni recauda el impuesto. La base es la Ley 488 de
            1998, artículos 146 y 147. Hay {IMPUESTO_VEHICULAR_FICHAS.length} fichas: 32
            departamentos y Bogotá. Revisión Contabilizalo: {IMPUESTO_VEHICULAR_REVIEWED_AT}.
            Relacionado:{' '}
            <a
              href="/herramientas/calculadora-soat-moto"
              className="font-medium text-brand-700 hover:underline"
            >
              SOAT de moto
            </a>
            .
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
