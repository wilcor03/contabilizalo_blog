import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import GmfCalculator from '@/components/GmfCalculator';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  GMF_EXEMPT_PESOS,
  GMF_EXEMPT_UVT,
  GMF_LOW_AMOUNT_PESOS,
  GMF_LOW_AMOUNT_UVT,
  GMF_TOOL_HREF,
  GMF_UVT,
  GMF_UVT_YEAR,
  formatPesos,
} from '@/lib/herramientas/gmf-4x1000';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Calculadora del 4x1000 Colombia 2027';
const PAGE_DESCRIPTION = `Calcula el 4x1000 de cualquier monto. Tarifa 4 por mil. Exención ${GMF_EXEMPT_UVT} UVT: ${formatPesos(GMF_EXEMPT_PESOS)} con la UVT ${GMF_UVT_YEAR}. El tope en pesos de 2027 espera la UVT nueva.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'calculadora 4x1000',
    'calculadora del 4x1000',
    'calculadora 4x1000 2027',
    'cómo se calcula el 4x1000',
    'cuánto es el 4x1000',
    'exención 4x1000',
    'quiénes pueden pedir exención del 4x1000',
    'monto exento 4x1000',
    'cuenta exenta 4x1000',
    '4x1000 de 1 millón',
  ],
  alternates: { canonical: `${getSiteUrl()}${GMF_TOOL_HREF}` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}${GMF_TOOL_HREF}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function Calculadora4x1000Page() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const unMillon = 4_000;
  const veinte = 80_000;

  const faq = [
    {
      q: '¿Cómo se calcula el 4x1000?',
      a: 'Multiplica el monto que sale de la cuenta por 4 y divide entre 1.000. El 4x1000 de $1.000.000 es $4.000. Si el movimiento queda dentro de la exención, el cobro de ese movimiento es cero.',
    },
    {
      q: '¿Cuánto es el 4x1000 de un millón?',
      a: `Si el movimiento está gravado, el 4x1000 de $1.000.000 es ${formatPesos(unMillon)}. De la cuenta salen ${formatPesos(1_000_000 + unMillon)} cuando el banco cobra el impuesto aparte.`,
    },
    {
      q: '¿Cuál es el monto exento del 4x1000 en 2027?',
      a: `La exención sigue en ${GMF_EXEMPT_UVT} UVT al mes y el depósito de bajo monto en ${GMF_LOW_AMOUNT_UVT} UVT. El valor en pesos de 2027 sale cuando la DIAN publique la UVT de ese año. Mientras tanto rige la UVT ${GMF_UVT_YEAR} de ${formatPesos(GMF_UVT)}: ${formatPesos(GMF_EXEMPT_PESOS)} y ${formatPesos(GMF_LOW_AMOUNT_PESOS)}.`,
    },
    {
      q: '¿Quiénes pueden pedir la exención del 4x1000?',
      a: 'La exención de 350 UVT es para persona natural, en cuenta de ahorros, depósito electrónico o tarjeta prepago de un solo titular. La cuenta corriente no tiene esa exención. La empresa tampoco la usa como persona natural.',
    },
    {
      q: '¿Hay que marcar la cuenta en el banco?',
      a: 'Desde el 13 de diciembre de 2024 la ley pide a los bancos aplicar las 350 UVT sin exigir una sola cuenta marcada. Varios bancos todavía piden marcar una cuenta de ahorros. Pregunta en tu banco y revisa el extracto. Si te cobraron de más, pide el reintegro por escrito.',
    },
    {
      q: '¿El 4x1000 se cobra cuando me consignan?',
      a: 'No. Lo paga la cuenta de donde sale la plata: un retiro, una transferencia o un pago. Quien recibe la consignación no paga el 4x1000 por recibirla.',
    },
    {
      q: '¿Hasta dónde me pueden cobrar el 4x1000?',
      a: 'No hay un tope en pesos del impuesto. La tarifa es siempre 4 por cada 1.000 del monto gravado. Lo que sí tiene tope es la exención: cuando el mes pasa de 350 UVT, se cobra sobre lo que exceda. En cuenta corriente se puede cobrar desde el primer peso.',
    },
    {
      q: '¿El traslado entre mis cuentas de bancos distintos ya no paga 4x1000?',
      a: 'La Ley 2646 de 2026, artículo 137, deja exento el traslado entre cuentas del mismo y único titular, aunque estén en entidades distintas. El ejemplo está en la guía de 4x1000 entre cuentas propias. Revisa el extracto: si el banco cobró ese traslado después de la ley, pide el reintegro.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: ['Calculadora 4x1000', 'Calculadora del 4x1000'],
      url: `${base}${GMF_TOOL_HREF}`,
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
          name: 'Calculadora del 4x1000',
          item: `${base}${GMF_TOOL_HREF}`,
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
            <li className="text-gray-600">Calculadora del 4x1000</li>
          </ol>
        </nav>

        <header className="mx-auto mb-6 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · Colombia 2027</p>
          <h1 className="page-title mt-4">Calculadora del 4x1000 2027</h1>
          <p className="page-lead">
            El 4x1000 es el gravamen a los movimientos financieros. Son{' '}
            <strong>4 pesos por cada 1.000</strong> que salen de la cuenta. Escribe
            el monto y mira cuánto te cobran.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <GmfCalculator />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué es el 4x1000</h2>
            <p className="mt-4 text-base text-slate-600">
              El nombre oficial es gravamen a los movimientos financieros, o GMF.
              La tarifa vigente es del cuatro por mil, artículo 872 del Estatuto
              Tributario. El banco lo descuenta cuando ocurre el movimiento y lo
              entrega a la DIAN. Tú no presentas una declaración por cada retiro.
            </p>
            <p className="mt-4 text-base text-slate-600">
              Se causa cuando dispones de la plata: retiro en cajero, transferencia
              a otra persona o pago con débito. Artículos 871 y 873 del Estatuto
              Tributario. La base es el valor total de esa transacción, artículo 874.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo se cobra y cómo se calcula</h2>
            <p className="mt-4 text-base text-slate-600">
              La cuenta es simple: <strong>monto × 4 ÷ 1.000</strong>. El 4x1000 de{' '}
              {formatPesos(1_000_000)} es {formatPesos(unMillon)}. El de{' '}
              {formatPesos(20_000_000)} es {formatPesos(veinte)}.
            </p>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Toma el valor que sale de la cuenta.</li>
              <li>Si ese valor cabe en la exención del mes, el cobro es cero.</li>
              <li>Si se pasa del tope, calcula el 4x1000 solo sobre lo que excede.</li>
              <li>Si la cuenta no tiene exención, calcula el 4x1000 sobre todo el monto.</li>
            </ol>
            <p className="mt-4 text-base text-slate-600">
              En una transferencia, lo usual es que a la otra persona le llegue el
              monto enviado y que el banco te debite ese monto más el 4x1000. Por
              eso la calculadora suma el impuesto al total que sale de tu cuenta.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Hasta dónde te pueden cobrar</h2>
            <p className="mt-4 text-base text-slate-600">
              El impuesto no tiene un máximo en pesos. Mientras el movimiento esté
              gravado, la tarifa sigue siendo 4 por mil. Lo que tiene tope es la
              exención.
            </p>
            <p className="mt-4 text-base text-slate-600">
              En 2027 la exención sigue en {GMF_EXEMPT_UVT} UVT al mes. El valor
              en pesos de ese año se calcula con la UVT 2027, cuando la DIAN la
              publique. Hasta entonces rige la UVT {GMF_UVT_YEAR} de{' '}
              {formatPesos(GMF_UVT)}: {GMF_EXEMPT_UVT} UVT equivalen a{' '}
              <strong>{formatPesos(GMF_EXEMPT_PESOS)}</strong>. Si en el mes los
              retiros de esa exención suman menos, no hay cobro. Si suman más, el
              4x1000 se cobra sobre el exceso. El tope se reinicia al mes siguiente.
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cuentas pueden estar exentas</h2>
            <ul className="mt-4 space-y-4 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">Ahorros, depósito electrónico o tarjeta prepago de persona natural.</strong>{' '}
                Exención de hasta {GMF_EXEMPT_UVT} UVT al mes, artículo 879 numeral 1.
                El producto debe ser de un solo titular. Una cuenta conjunta no entra
                en esa regla.
              </li>
              <li>
                <strong className="text-slate-800">Depósito de bajo monto o cuenta de trámite simplificado.</strong>{' '}
                Tope propio de {GMF_LOW_AMOUNT_UVT} UVT al mes,{' '}
                {formatPesos(GMF_LOW_AMOUNT_PESOS)} en {GMF_UVT_YEAR}. En cada entidad,
                solo un producto de ese tipo goza del beneficio. Puede convivir con la
                exención de 350 UVT de otro producto. No todo lo que el banco llama
                depósito electrónico tiene este tope de 65 UVT: hay que mirar el tipo
                de producto.
              </li>
              <li>
                <strong className="text-slate-800">Traslados entre cuentas del mismo titular.</strong>{' '}
                Desde la Ley 2646 de 2026, el traslado entre cuentas corrientes, de
                ahorros y demás depósitos del mismo y único titular está exento,
                aunque las cuentas estén en entidades distintas. El detalle está en{' '}
                <a href="/4x1000-cuentas-propias" className="font-medium text-brand-700 hover:underline">
                  4x1000 entre cuentas propias
                </a>
                . La calculadora no marca ese traslado: si el movimiento es solo entre
                tus cuentas, el cobro de ese traslado debe ser cero.
              </li>
              <li>
                <strong className="text-slate-800">Cuenta de pensionado.</strong>{' '}
                La cuenta de ahorros donde se consigna la mesada, hasta el monto de
                la mesada y hasta 41 UVT, tiene una regla propia. El pensionado puede
                tener además la exención de 350 UVT en otra cuenta.
              </li>
              <li>
                <strong className="text-slate-800">Cuenta corriente y cuentas de empresa.</strong>{' '}
                No tienen la exención de 350 UVT de la persona natural. El 4x1000 se
                puede cobrar desde el primer movimiento, salvo otra exención concreta
                del artículo 879.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quiénes pueden pedir la exención del 4x1000</h2>
            <p className="mt-4 text-base text-slate-600">
              Puede pedirla la persona natural titular de una cuenta de ahorros, un
              depósito electrónico o una tarjeta prepago. El monto de la exención
              general es {GMF_EXEMPT_UVT} UVT al mes, no un valor fijo en pesos.
            </p>
            <p className="mt-4 text-base text-slate-600">
              No la pide, por esa misma regla, quien mueve la plata desde una cuenta
              corriente. Tampoco la usa la persona jurídica como si fuera persona
              natural. Si tienes un depósito de bajo monto a tu nombre, ese producto
              puede tener su propio tope de {GMF_LOW_AMOUNT_UVT} UVT.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo pedir la exención al banco</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Entra a la app o llama a la línea del banco y pregunta si tu cuenta de ahorros ya tiene la exención del 4x1000.</li>
              <li>Si el banco todavía pide marcar una cuenta, marca la cuenta de ahorros de un solo titular por donde más sale plata. El trámite es del banco, no de la DIAN.</li>
              <li>Si tienes productos en varios bancos, pregunta cómo están sumando el tope del mes. Desde el 13 de diciembre de 2024 el artículo 881-1 pide aplicar las 350 UVT sin obligarte a marcar una sola cuenta.</li>
              <li>Revisa el extracto del mes. El movimiento exento no debe mostrar el cobro.</li>
              <li>Si te retuvieron de más, pide por escrito al banco el reintegro. Guarda el extracto. El banco es quien practicó la retención.</li>
            </ol>
            <p className="mt-4 text-base text-slate-600">
              Cada banco tiene su canal: app, línea o sucursal. Lleva la cédula si vas
              a oficina. Nadie debe cobrarte por marcar la exención.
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

          <section className="mt-10">
            <h2 className="section-title--ruled">Más herramientas y artículos</h2>
            <p className="mt-4 text-base text-slate-600">
              El tope del 4x1000 se mide en UVT. Estas páginas ayudan a pasar ese
              tope a pesos y a seguir con otros cálculos del año.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  href: '/herramientas/convertidor-uvt',
                  title: 'Convertidor UVT',
                  text: 'Pasa UVT a pesos y pesos a UVT.',
                },
                {
                  href: '/herramientas/sancion-minima-uvt',
                  title: 'Sanción mínima en UVT',
                  text: 'Calcula 10 UVT u otro monto en pesos.',
                },
                {
                  href: '/herramientas/topes-renta-uvt',
                  title: 'Topes de renta en UVT',
                  text: 'Compara ingresos y patrimonio con los topes del año.',
                },
                {
                  href: '/herramientas/calendario-tributario',
                  title: 'Calendario tributario DIAN',
                  text: 'Fechas de retención, IVA y renta según el NIT.',
                },
                {
                  href: '/valor-uvt-colombia',
                  title: 'Valor UVT en Colombia',
                  text: 'La cifra vigente y para qué se usa.',
                },
                {
                  href: '/que-es-la-uvt-unidad-de-valor-tributario',
                  title: 'Qué es la UVT',
                  text: 'La unidad con la que se mide la exención.',
                },
                {
                  href: '/quien-declara-renta-colombia',
                  title: 'Quién declara renta',
                  text: 'Topes de ingresos, patrimonio y consignaciones.',
                },
                {
                  href: '/herramientas',
                  title: 'Todas las herramientas',
                  text: 'El listado completo de calculadoras y consultas.',
                },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
                  >
                    <span className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </span>
                    <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Herramienta educativa. No es asesoría tributaria ni liquidación del banco.
            Fuentes: Estatuto Tributario, artículos 871, 872, 873, 874, 879 y 881-1;
            Ley 2646 de 2026, artículo 137; UVT {GMF_UVT_YEAR} según Resolución DIAN
            000238 de 2025. Revisión Contabilizalo: 26 de diciembre de 2026.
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
