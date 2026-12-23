import type { Metadata } from 'next';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/iva-compras-shein-temu-colombia';
const PAGE_TITLE = 'IVA en compras de Shein, Temu y tiendas del exterior';
const PAGE_DESCRIPTION =
  'Si compras en Shein o Temu desde China, un pedido de hasta USD 200 ya puede pagar IVA del 19% en Colombia. El tope de USD 200 quita el arancel, no el IVA. Guía clara con la norma vigente.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'iva shein colombia',
    'impuestos shein y temu colombia',
    'impuestos shein y temu',
    'iva compras internacionales colombia',
    'temu iva colombia',
  ],
  alternates: { canonical: `${getSiteUrl()}${PATH}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}${PATH}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

const FAQ = [
  {
    q: '¿Una compra de Shein o Temu de menos de USD 200 ya paga IVA?',
    a: 'Si el paquete sale de China, sí: hoy causa IVA del 19%, aunque valga menos de USD 200. Ese tope puede dejar el envío sin arancel. El IVA es otro cobro y no desaparece solo porque el pedido sea pequeño.',
  },
  {
    q: '¿El límite de USD 200 quita el IVA?',
    a: 'No. Hasta USD 200, mirando el valor de la mercancía sin el envío, el paquete puede entrar sin arancel. El IVA se decide aparte. Solo puede no cobrarse si el país de origen tiene un tratado que obligue a no cobrarlo y la compra no es para revender.',
  },
  {
    q: '¿La reforma ya obliga a pagar IVA desde enero de 2027?',
    a: 'Todavía no. Al 22 de diciembre de 2026 el Congreso aprobó la reforma, pero falta la sanción y la publicación. El texto aprobado quitaría, desde el 1 de enero de 2027, la excepción de IVA que hoy pueden usar algunos envíos. Eso aún no es ley.',
  },
  {
    q: '¿Shein o Temu ya tienen que cobrar el IVA al pagar?',
    a: 'Hoy no hay una ley sancionada que les obligue a retener ese IVA en el pago. En el texto aprobado, esa obligación de las plataformas empezaría 12 meses después de la resolución de la DIAN. Hay que confirmarlo cuando se publique la ley.',
  },
];

export default function IvaComprasSheinTemuPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="IVA Shein y Temu"
      eyebrow="Compras del exterior · regla vigente"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          El precio de la aplicación no siempre es lo que pagas al recibir el paquete. Hay dos
          cobros distintos: el arancel y el IVA. En Shein y Temu, lo que más cambia la cuenta es
          de dónde sale el envío. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            Si pides en <strong>Shein o Temu</strong> y el paquete sale de{' '}
            <strong>China</strong>, hoy <strong>sí puede cobrarte IVA del 19%</strong>, aunque
            el pedido valga menos de USD 200.
          </p>
          <p>
            Esos USD 200 sirven para otra cosa: un envío de hasta ese valor puede llegar{' '}
            <strong>sin arancel</strong>. El IVA no se borra por ese tope. La excepción de IVA
            que todavía existe es más estrecha y, en la práctica, se usa sobre todo en envíos
            desde Estados Unidos para uso personal.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué pagas hoy, en palabras simples</h2>
            <p className="mt-3 text-base text-slate-600">
              Mira tres cosas: cuánto vale la mercancía, de qué país sale el paquete y si la
              compra es para ti o para vender. La norma no nombra a Shein ni a Temu. Trata el
              pedido como un envío que llega del exterior.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Tu caso</th>
                    <th className="px-4 py-3">Arancel</th>
                    <th className="px-4 py-3">IVA</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      Hasta USD 200 y el paquete sale de China
                    </td>
                    <td className="px-4 py-2.5">No se cobra</td>
                    <td className="px-4 py-2.5">Sí, 19%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      Hasta USD 200, sale de un país cuyo tratado pide no cobrar IVA, y es para
                      uso personal
                    </td>
                    <td className="px-4 py-2.5">No se cobra</td>
                    <td className="px-4 py-2.5">Puede no cobrarse</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de USD 200</td>
                    <td className="px-4 py-2.5">Puede cobrarse</td>
                    <td className="px-4 py-2.5">Sí, 19%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              El tope de USD 200 se mira sobre el valor de la mercancía, sin sumar el costo del
              envío. Para pasar dólares a pesos, usa la{' '}
              <a href="/trm-dolar-hoy" className="font-medium text-brand-700 hover:underline">
                TRM de hoy
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tres cosas que suelen confundir</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong>Pagar en diciembre no congela la regla.</strong> Cuentan los impuestos
                vigentes el día en que el paquete llega a Colombia. Un pedido de diciembre
                puede liquidarse con la norma del día de llegada.
              </li>
              <li>
                <strong>El 19% no siempre se calcula solo sobre lo que viste en la app.</strong>{' '}
                La mensajería o la aduana liquidan el IVA sobre la base de importación, que
                puede incluir flete y seguro.
              </li>
              <li>
                <strong>La regla de USD 50 ya no aplica.</strong> En 2026 se habló de bajar el
                tope a USD 50. La Corte suspendió ese decreto y la DIAN volvió a la regla de
                USD 200 desde el 29 de enero de 2026.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">La norma, para quien lleva la contabilidad</h2>
            <p className="mt-3 text-base text-slate-600">
              Esta parte deja el artículo y el decreto. El resto de la guía explica el mismo
              resultado en lenguaje cotidiano.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                El IVA de estos envíos se mira en el literal j) del artículo 428 del Estatuto
                Tributario. La exclusión aplica a tráfico postal, envíos urgentes o de entrega
                rápida de hasta USD 200, solo si el país de origen tiene un tratado de libre
                comercio que obligue expresamente a no cobrar el impuesto, y la importación no
                tiene fines comerciales.
              </li>
              <li>
                China no tiene con Colombia un tratado que obligue a no cobrar ese IVA. Por eso
                un envío habitual de Shein o Temu causa el 19%, aunque no supere USD 200. El
                caso que más se cita para la exclusión es el tratado con Estados Unidos.
              </li>
              <li>
                El arancel es una regla distinta. El parágrafo del artículo 261 del Decreto
                1165 de 2019, adicionado por el Decreto 1090 de 2020, deja sin gravamen
                arancelario el envío postal o urgente cuyo valor FOB sea igual o inferior a USD
                200, sin incluir los gastos de entrega.
              </li>
              <li>
                Por encima de USD 200 puede causarse arancel. En envíos urgentes, si no se
                declara la subpartida específica, aplica la 98.07.20.00.00, que la DIAN indica
                con gravamen del 10%. Esta modalidad llega hasta USD 2.000 y 50 kilos.
              </li>
              <li>
                El numeral 6 del artículo 14 del Decreto 1165 de 2019 ordena liquidar los
                tributos de esta modalidad con las tarifas vigentes en la fecha de llegada de
                la mercancía.
              </li>
              <li>
                El umbral de USD 50 del artículo 3 del Decreto Legislativo 1474 de 2025 dejó de
                producir efectos. El Concepto DIAN 1470 de 2026 recoge que, desde el 29 de
                enero de 2026, el IVA se liquida otra vez con el literal j) del artículo 428.
              </li>
            </ul>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambiaría si se sanciona la reforma</h2>
            <p className="mt-3 text-base text-slate-600">
              El Congreso ya aprobó un texto, pero al 22 de diciembre de 2026{' '}
              <strong>todavía no es ley</strong>. Si se sanciona como está, desde el 1 de enero
              de 2027 desaparecería la excepción de IVA de algunos envíos de hasta USD 200.
              Eso afectaría sobre todo a los paquetes que hoy pueden entrar sin IVA por un
              tratado. Los envíos desde China ya causan IVA con la regla vigente.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Para el contador: el texto conciliado derogaría el literal j) del artículo 428
              desde el 1 de enero de 2027. El texto aprobado en el Senado crea además el
              artículo 437-6, para que las plataformas retengan el 100% del IVA al momento del
              pago. Esa retención sería exigible 12 meses después de la resolución de la DIAN.
              Mientras tanto, si la derogatoria llega a regir, el IVA se cobraría en la
              importación. Hay que confirmar el mecanismo en el texto sancionado. No des por
              hecho que la aplicación cobrará el IVA el 1 de enero.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El arancel del 0% hasta USD 200 es una regla aparte y este cambio de IVA no la
              reemplaza. El estado del trámite está en{' '}
              <a
                href="/reforma-tributaria-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                reforma tributaria 2026
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Un ejemplo para ubicarte</h2>
            <p className="mt-3 text-base text-slate-600">
              Pides en Temu mercancía por USD 50 y el paquete sale de China. Como no supera
              USD 200, el arancel puede quedar en 0%. El IVA del 19% sí aplica: sobre esos USD
              50 serían USD 9,50. El cobro real puede ser un poco mayor si la liquidación
              suma flete y seguro, y el valor en pesos depende de la TRM y de lo que cobre la
              mensajería.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuentes: artículo 428 literal j) del Estatuto Tributario, Concepto
          DIAN 1470 de 2026, Decreto 1090 de 2020 y Decreto 1165 de 2019, artículos 14, 253,
          254 y 261. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
