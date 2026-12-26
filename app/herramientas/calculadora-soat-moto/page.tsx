import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import SoatMotoCalculator from '@/components/SoatMotoCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  SOAT_REVIEWED_AT,
  SOAT_SIMULATOR_URL,
  SOAT_SOURCE_2026,
  SOAT_SOURCE_2027,
  SOAT_SOURCE_RUNT,
  SOAT_TOOL_HREF,
  formatPesos,
  getSoatTariff,
  getSoatYear,
} from '@/lib/herramientas/soat-moto';
import { getSiteUrl } from '@/lib/siteUrl';

const moto150 = getSoatTariff('moto-100-200', '2026');
const motoBaja = getSoatTariff('moto-menos-100', '2026');
const motoAlta = getSoatTariff('moto-mas-200', '2026');
const ciclomotor = getSoatTariff('ciclomotor', '2026');
const motocarro = getSoatTariff('motocarro', '2026');
const moto150_2027 = getSoatTariff('moto-100-200', '2027');
const ciclomotor2027 = getSoatTariff('ciclomotor', '2027');
const motocarro2027 = getSoatTariff('motocarro', '2027');
const tabla2026 = getSoatYear('2026');
const tabla2027 = getSoatYear('2027');
const alzaMoto150 = moto150_2027.total - moto150.total;

const PAGE_TITLE = 'Cuánto debo pagar por el SOAT de moto 2026 y 2027';
const PAGE_DESCRIPTION = `Cuánto debes pagar por el SOAT de moto en 2026 y cuánto costaría en 2027. Una moto de 100 a 200 cc paga ${formatPesos(moto150.total)} hoy y unos ${formatPesos(moto150_2027.total)} en 2027, todavía en proyecto. También ciclomotor y motocarro.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'cuánto debo pagar por el soat de moto',
    'cuánto debo pagar por el soat en 2027',
    'cuánto debo pagar por el soat de moto en 2027',
    'precio soat moto',
    'precio soat 2027',
    'soat 2027 moto',
    'soat moto 125',
    'soat moto 150',
    'tabla soat motos',
    'tabla soat 2027',
    'soat ciclomotor',
    'soat motocarro',
    'soat tricimoto',
    'soat cuadriciclo',
    'calculadora soat moto',
  ],
  alternates: { canonical: `${getSiteUrl()}${SOAT_TOOL_HREF}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}${SOAT_TOOL_HREF}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function CalculadoraSoatMotoPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const faq = [
    {
      q: '¿Cuánto debo pagar por el SOAT de mi moto?',
      a: `En 2026, una moto de menos de 100 cc paga ${formatPesos(motoBaja.total)}; de 100 a 200 cc, ${formatPesos(moto150.total)}; y de más de 200 cc, ${formatPesos(motoAlta.total)}. Ese total ya suma la prima, el aporte a la ADRES y la tasa RUNT.`,
    },
    {
      q: '¿Qué son la prima, la ADRES y la tasa RUNT del SOAT?',
      a: `La prima es la tarifa del seguro que fija la Superfinanciera. La ADRES es la entidad que administra recursos de la salud: encima de la prima se cobra el 52% para esa entidad. La tasa RUNT es un cobro fijo, ${formatPesos(2400)} en 2026, para registrar la póliza en el Registro Único Nacional de Tránsito.`,
    },
    {
      q: '¿Cuánto debo pagar por el SOAT en 2027?',
      a: `Todavía no hay tarifa oficial. Con el proyecto, una moto de 100 a 200 cc costaría unos ${formatPesos(moto150_2027.total)}, frente a ${formatPesos(moto150.total)} en 2026. Un ciclomotor quedaría cerca de ${formatPesos(ciclomotor2027.total)} y un motocarro cerca de ${formatPesos(motocarro2027.total)}.`,
    },
    {
      q: '¿Cuánto sube el SOAT de una moto en 2027?',
      a: `Si se mantiene el proyecto, una moto de 100 a 200 cc subiría unos ${formatPesos(alzaMoto150)}. El aumento no es igual para todos los cilindrajes. Hasta que salga la circular, se paga la tarifa de 2026.`,
    },
    {
      q: '¿Cuánto cuesta el SOAT de un ciclomotor?',
      a: `En 2026, un ciclomotor de hasta 50 cc o 4 kW paga ${formatPesos(ciclomotor.total)}. Si pasa de ese límite, se cobra como moto de características similares.`,
    },
    {
      q: '¿El motocarro, la tricimoto y el cuadriciclo pagan igual?',
      a: `Sí. En 2026 pagan ${formatPesos(motocarro.total)}. El motocarro de 5 pasajeros tiene la misma tarifa.`,
    },
    {
      q: '¿Qué cilindraje cuenta para el SOAT de la moto?',
      a: 'El de la tarjeta de propiedad, no el nombre comercial. 99 cc queda en menos de 100. 100 y 200 cc quedan en el rango de 100 a 200. Desde 201 cc el precio sube.',
    },
    {
      q: '¿La ciudad cambia el precio del SOAT?',
      a: 'No. La tarifa máxima es la misma en todo el país. Ninguna aseguradora autorizada puede cobrar más que ese tope.',
    },
    {
      q: '¿El precio del SOAT 2027 ya es oficial?',
      a: 'Todavía no. La Superfinanciera publicó un proyecto. Mientras no salga la circular definitiva, el valor para pagar sigue siendo el de 2026. Esta página marca 2027 como estimación.',
    },
    {
      q: '¿Dónde se compra el SOAT?',
      a: 'Solo con una aseguradora autorizada o un intermediario autorizado. Esta página no vende ni expide el SOAT. Para confirmar el valor con los datos de tu vehículo, usa el simulador de la Superfinanciera.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: [
        'Calculadora SOAT moto',
        'Cuánto debo pagar por el SOAT en 2027',
        'Precio SOAT 2027 moto',
        'Precio SOAT ciclomotor',
        'Precio SOAT motocarro',
      ],
      url: `${base}${SOAT_TOOL_HREF}`,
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
          name: 'SOAT de moto, ciclomotor y motocarro',
          item: `${base}${SOAT_TOOL_HREF}`,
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
            <li className="text-gray-600">SOAT moto</li>
          </ol>
        </nav>

        <header className="mx-auto mb-4 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · Colombia</p>
          <h1 className="page-title mt-3">
            Cuánto debo pagar por el SOAT de moto
          </h1>
          <p className="page-lead">
            Compara cuánto pagas en 2026 y cuánto costaría en 2027. Sirve para
            moto, ciclomotor, motocarro, tricimoto y cuadriciclo.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <SoatMotoCalculator />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">
              Cuánto debo pagar por el SOAT en 2026
            </h2>
            <p className="mt-4 text-base text-slate-600">
              El valor que pagas no es solo la prima. Suma tres partes: la tarifa
              del seguro, la contribución a la ADRES y la tasa RUNT. La ciudad no
              cambia ese tope.
            </p>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">La prima</strong> es el precio
                del SOAT. La fija la Superintendencia Financiera según el tipo de
                vehículo. Con esa plata la aseguradora atiende a las víctimas de
                un accidente de tránsito.
              </li>
              <li>
                <strong className="text-slate-800">La ADRES</strong> es la
                Administradora de los Recursos del Sistema General de Seguridad
                Social en Salud. Encima de la prima se cobra el 52% para la
                ADRES. Ese aporte ayuda a pagar la atención en salud de
                accidentes de tránsito. En la tabla ya viene redondeado.
              </li>
              <li>
                <strong className="text-slate-800">La tasa RUNT</strong> es un
                cobro fijo del Ministerio de Transporte. En 2026 vale{' '}
                {formatPesos(2400)} y es igual para moto, ciclomotor y motocarro.
                Sirve para registrar la póliza en el Registro Único Nacional de
                Tránsito.
              </li>
            </ul>
            <p className="mt-4 text-base text-slate-600">
              Ejemplo: una moto de 100 a 200 cc paga en 2026 prima{' '}
              {formatPesos(moto150.prima)} + ADRES {formatPesos(moto150.adres)} +
              RUNT {formatPesos(moto150.runt)} = {formatPesos(moto150.total)}.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Vehículo</th>
                    <th className="py-2 pr-3 font-semibold">Prima</th>
                    <th className="py-2 pr-3 font-semibold">ADRES</th>
                    <th className="py-2 pr-3 font-semibold">RUNT</th>
                    <th className="py-2 font-semibold">Total 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {tabla2026.rows.map((row) => (
                    <tr key={row.categoryId} className="border-b border-slate-100 text-slate-700">
                      <td className="py-2 pr-3">{row.label}</td>
                      <td className="py-2 pr-3">{formatPesos(row.prima)}</td>
                      <td className="py-2 pr-3">{formatPesos(row.adres)}</td>
                      <td className="py-2 pr-3">{formatPesos(row.runt)}</td>
                      <td className="py-2 font-semibold text-slate-900">
                        {formatPesos(row.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Fuente: {SOAT_SOURCE_2026}. {SOAT_SOURCE_RUNT}.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplos sencillos</h2>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">Moto 150.</strong> Si la tarjeta
                dice 149 cc, cae en 100 a 200 cc. En 2026 pagas{' '}
                {formatPesos(moto150.total)}. En 2027 costaría unos{' '}
                {formatPesos(moto150_2027.total)}.
              </li>
              <li>
                <strong className="text-slate-800">99 cc y 100 cc.</strong> Con 99 cc
                pagas {formatPesos(motoBaja.total)}. Con 100 cc ya pagas{' '}
                {formatPesos(moto150.total)}.
              </li>
              <li>
                <strong className="text-slate-800">200 cc y 201 cc.</strong> 200 cc
                sigue en hasta 200. Con 201 cc el total sube a{' '}
                {formatPesos(motoAlta.total)}.
              </li>
              <li>
                <strong className="text-slate-800">Ciclomotor.</strong> Hasta 50 cc o
                4 kW pagas {formatPesos(ciclomotor.total)} en 2026. Si es más
                potente, se cobra como moto.
              </li>
              <li>
                <strong className="text-slate-800">Motocarro.</strong> Motocarro,
                tricimoto o cuadriciclo pagan {formatPesos(motocarro.total)} en
                2026. El de 5 pasajeros también.
              </li>
              <li>
                <strong className="text-slate-800">El descuento ya viene incluido.</strong>{' '}
                No le restes otro 50% al valor de la tabla.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">
              Cuánto debo pagar por el SOAT en 2027
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Esa cifra todavía no es oficial. La Superfinanciera publicó un
              proyecto. La tabla compara lo que pagas hoy con lo que costaría en
              2027, si se mantiene el 52% de ADRES y la tasa RUNT de{' '}
              {formatPesos(2400)}. Esa tasa de 2027 aún no está confirmada.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Vehículo</th>
                    <th className="py-2 pr-3 font-semibold">2026</th>
                    <th className="py-2 pr-3 font-semibold">2027 estimado</th>
                    <th className="py-2 font-semibold">Diferencia</th>
                  </tr>
                </thead>
                <tbody>
                  {tabla2026.rows.map((row) => {
                    const next = tabla2027.rows.find(
                      (item) => item.categoryId === row.categoryId,
                    );
                    const diff = next ? next.total - row.total : 0;
                    return (
                      <tr key={row.categoryId} className="border-b border-slate-100 text-slate-700">
                        <td className="py-2 pr-3">{row.label}</td>
                        <td className="py-2 pr-3 font-semibold text-slate-900">
                          {formatPesos(row.total)}
                        </td>
                        <td className="py-2 pr-3">
                          {next ? formatPesos(next.total) : '—'}
                        </td>
                        <td className="py-2">
                          {diff > 0 ? `+${formatPesos(diff)}` : formatPesos(diff)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Fuente 2027: {SOAT_SOURCE_2027}. El total 2027 es una estimación.
            </p>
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
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
                  {item.q}
                </h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Herramienta informativa. No vende ni expide el SOAT. La compra se hace
            solo con una aseguradora autorizada. Para confirmar el valor con tu
            vehículo, usa el{' '}
            <a
              href={SOAT_SIMULATOR_URL}
              className="font-medium text-brand-700 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              simulador de la Superfinanciera
            </a>
            . El aporte a la ADRES es el 52% de la prima, según la Ley 2161 de
            2021. Revisión Contabilizalo: {SOAT_REVIEWED_AT}. El impuesto
            vehicular es otro cobro:{' '}
            <a
              href="/herramientas/impuesto-vehicular"
              className="font-medium text-brand-700 hover:underline"
            >
              dónde pagarlo según la ciudad de matrícula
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
