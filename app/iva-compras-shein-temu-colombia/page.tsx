import type { Metadata } from 'next';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/iva-compras-shein-temu-colombia';
const PAGE_TITLE = 'IVA en compras de Shein, Temu y tiendas del exterior';
const PAGE_DESCRIPTION =
  'Qué IVA y arancel paga hoy una compra en Shein, Temu o un casillero en Colombia. Envíos de hasta USD 200, origen del paquete y qué cambiaría si se sanciona la reforma.';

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
    a: 'Si el envío sale de China, sí causa IVA del 19%, porque la exclusión de hasta USD 200 solo aplica cuando un tratado obliga a no cobrar ese impuesto. El tope de USD 200 sí puede dejar el envío sin arancel.',
  },
  {
    q: '¿El límite de USD 200 quita el IVA?',
    a: 'No. Ese tope, en la regla de arancel, deja sin gravamen arancelario el envío postal o urgente de hasta USD 200 FOB. El IVA es otro cobro y tiene su propia condición.',
  },
  {
    q: '¿La reforma ya obliga a pagar IVA desde enero de 2027?',
    a: 'No. Al 22 de diciembre de 2026 la Ley de Rescate no está sancionada. El texto aprobado derogaría la exclusión desde el 1 de enero de 2027, si la ley se publica y esa fecha se mantiene.',
  },
  {
    q: '¿Shein o Temu ya tienen que cobrar el IVA al pagar?',
    a: 'Hoy no hay una ley sancionada que les imponga esa retención. En el texto del Senado, la obligación de las plataformas sería exigible 12 meses después de la resolución de la DIAN. Hay que confirmarlo en el texto sancionado.',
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
          El precio que ves en la aplicación no siempre es el valor final. Arancel e IVA se
          miran por separado, y el origen del paquete cambia el resultado. Revisión:{' '}
          {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            Hoy, 22 de diciembre de 2026, un envío postal o urgente de hasta{' '}
            <strong>USD 200</strong> no paga IVA solo si un tratado de libre comercio obliga a
            no cobrarlo y la compra no tiene fin comercial. Esa es la regla del literal j) del
            artículo 428.
          </p>
          <p>
            Un pedido que sale de <strong>China</strong>, el caso habitual de Shein y Temu,{' '}
            <strong>ya causa IVA del 19%</strong> aunque valga menos de USD 200. El mismo tope
            sí puede dejar ese envío sin arancel.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué se paga hoy, según origen y valor</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Caso</th>
                    <th className="px-4 py-3">Arancel</th>
                    <th className="px-4 py-3">IVA</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Hasta USD 200 FOB, sale de China</td>
                    <td className="px-4 py-2.5">0%, por el Decreto 1090 de 2020</td>
                    <td className="px-4 py-2.5">19%, porque no hay tratado que obligue a no cobrarlo</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      Hasta USD 200, tratado que obliga a no cobrar IVA, sin fin comercial
                    </td>
                    <td className="px-4 py-2.5">0%</td>
                    <td className="px-4 py-2.5">Puede quedar excluido por el literal j)</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de USD 200</td>
                    <td className="px-4 py-2.5">Puede causarse, según la partida</td>
                    <td className="px-4 py-2.5">19% sobre la base de importación</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              En la práctica, la exclusión de IVA se cita sobre todo para envíos amparados por
              el tratado con Estados Unidos. La norma no dice “Shein” ni “Temu”: mira de dónde
              sale el paquete y si hay tratado que obligue a no cobrar el impuesto.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tres datos que cambian la cuenta</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                El tope de arancel se mide sobre el valor FOB, sin el flete. Lo dice el
                parágrafo del artículo 261 del Decreto 1165 de 2019, adicionado por el Decreto
                1090 de 2020.
              </li>
              <li>
                Los tributos de un envío postal o urgente son los vigentes en la fecha de
                llegada de la mercancía. Un pedido pagado en diciembre puede quedar sujeto a la
                regla del día en que el paquete llega.
              </li>
              <li>
                El umbral temporal de USD 50 del Decreto 1474 de 2025 ya no rige. La Corte lo
                dejó sin efecto y la DIAN volvió al literal j) desde el 29 de enero de 2026,
                según el Concepto 1470 de 2026.
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Para pasar dólares a pesos, usa la{' '}
              <a href="/trm-dolar-hoy" className="font-medium text-brand-700 hover:underline">
                TRM de hoy
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambiaría si se sanciona la reforma</h2>
            <p className="mt-3 text-base text-slate-600">
              El texto conciliado derogaría el literal j) del artículo 428 desde el 1 de enero
              de 2027. Eso ampliaría el IVA a envíos que hoy pueden quedar excluidos, sobre
              todo los amparados por un tratado. <strong>Todavía no es norma.</strong>
            </p>
            <p className="mt-3 text-base text-slate-600">
              El texto aprobado en el Senado crea además el artículo 437-6: las plataformas
              retendrían el 100% del IVA al momento del pago. Esa obligación sería exigible 12
              meses después de la resolución de la DIAN. Mientras tanto, si la derogatoria
              rige, el IVA se cobraría en la importación. Hay que confirmar ese mecanismo en el
              texto sancionado. No des por hecho que la aplicación cobrará el IVA el 1 de enero.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El arancel del 0% hasta USD 200 es una regla aparte. El mismo proyecto da una
              facultad para revisarlo después. El estado del trámite está en{' '}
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
            <h2 className="section-title--ruled">Ejemplo de lectura, sin TRM fija</h2>
            <p className="mt-3 text-base text-slate-600">
              Un pedido de USD 50 que sale de China, con valor FOB dentro del tope: arancel 0%
              y IVA 19%, es decir USD 9,50, antes de mirar flete y seguro en la base que liquide
              la aduana o la mensajería. El cobro en pesos depende de la TRM y de la
              liquidación del intermediario.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuentes: artículo 428 literal j) del Estatuto Tributario, Concepto
          DIAN 1470 de 2026, Decreto 1090 de 2020 y Decreto 1165 de 2019. Revisión:{' '}
          {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
