import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/alivio-sanciones-dian-2027';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Alivio de sanciones DIAN 2027: pagar el 5% hasta junio';
const PAGE_DESCRIPTION =
  'Alivio DIAN hasta el 30 de junio de 2027: pagar el 100% del impuesto, el 5% de la sanción e intereses al 5% anual. Qué deuda entra y qué no.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'alivio sanciones dian 2027',
    'reducción sanciones dian 2027',
    'amnistía dian 2027',
    'sanción 5% dian',
    'intereses 5% dian 2027',
  ],
  alternates: { canonical: `${getSiteUrl()}${PATH}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}${PATH}`,
    images: reformaGuideOgImages(PATH),
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    images: reformaGuideTwitterImages(PATH),
  },
};

const FAQ = [
  {
    q: '¿Hasta cuándo se puede pagar el 5% de la sanción DIAN?',
    a: 'Hasta el 30 de junio de 2027. El alivio rige desde la promulgación de la Ley 2646 de 2026.',
  },
  {
    q: '¿Qué deuda entra?',
    a: 'Obligaciones tributarias, aduaneras y cambiarias administradas por la DIAN que estuvieran en mora al 30 de septiembre de 2026. También hay reglas para declaraciones omitidas o corregidas cuyo plazo venció hasta esa fecha.',
  },
  {
    q: '¿Se rebaja el impuesto?',
    a: 'No. Hay que pagar el 100% de la obligación. La rebaja es de la sanción y de la tasa de interés.',
  },
  {
    q: '¿La UGPP tiene el mismo alivio?',
    a: 'La reducción de la sanción también aplica a la UGPP. En esa entidad se paga el 5% restante de los intereses de mora. Los intereses del Sistema General de Pensiones no se rebajan: se pagan completos.',
  },
];

export default function AlivioSancionesDian2027Page() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Alivio DIAN 2027"
      eyebrow="DIAN · plazo 30 de junio de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          El alivio no perdona el impuesto. Baja la sanción y la tasa de interés, si se cumplen
          los requisitos y se paga dentro del plazo.
        </p>
      }
      answer={
        <>
          <p>
            Hasta el <strong>30 de junio de 2027</strong> se puede pagar el{' '}
            <strong>5% de la sanción</strong>, con intereses al <strong>5% anual</strong>, si la
            obligación administrada por la DIAN estaba en mora al{' '}
            <strong>30 de septiembre de 2026</strong>.
          </p>
          <p>
            El impuesto, la retención o el tributo se paga completo. La sanción reducida no
            puede quedar por debajo de la sanción mínima del año en que se liquidó.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 146 de la Ley 2646 de 2026 reduce de forma transitoria sanciones e
              intereses de obligaciones tributarias, aduaneras y cambiarias administradas por
              la DIAN. Rige desde la promulgación y hasta el 30 de junio de 2027. La
              obligación tiene que estar en mora al 30 de septiembre de 2026.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 146 pide tres pagos:{' '}
              <em className="italic">
                «Pago del ciento por ciento (100%) de la obligación tributaria, aduanera o
                cambiaria»
              </em>
              ,{' '}
              <em className="italic">
                «Pago de los intereses moratorios. Para tal fin, la tasa de interés moratoria
                será del cinco por ciento (5%) anual»
              </em>
              ,{' '}
              y{' '}
              <em className="italic">
                «Pago del cinco por ciento (5%) de las sanciones y actualización de sanciones»
              </em>
              . La sanción a pagar no puede quedar por debajo de la sanción mínima del año en
              que se liquidó. No se aceptan compensaciones ni cruces de cuentas. El título de
              depósito judicial sirve si se constituyó hasta el 30 de septiembre de 2026.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 147 cubre la declaración omitida, la corrección que aumenta el
              impuesto y el incumplimiento de obligaciones formales, si el plazo venció hasta
              el 30 de septiembre de 2026. Hay que presentar o cumplir a más tardar el 30 de
              junio de 2027 y pagar la sanción reducida al 5%. En la omisión y en la
              corrección también se pagan el impuesto y los intereses al 5% anual. El
              parágrafo 1 alcanza el proceso en discusión mientras no se haya notificado la
              resolución del recurso de reconsideración. En ese caso el contribuyente acepta
              las glosas por escrito.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 145 permite una facilidad de pago abreviada, hasta 12 meses, con
              abono mínimo del 10%. Los intereses de esa facilidad van al 5% anual si se
              cumple el acuerdo. Si se incumple, se pierden las reducciones. El parágrafo 5
              del artículo 146 aplica a la UGPP una reducción de sanciones y exonera el 95%
              de los intereses de las contribuciones parafiscales, con reglas propias de pago.
              Esa regla no cubre los intereses de pensión. El artículo 165 deja que la
              asamblea o el concejo adopten medidas parecidas sobre impuestos territoriales.
              Si ya se notificó la resolución de reconsideración antes de la ley, el camino
              es el mutuo acuerdo del artículo 148.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué hay que pagar</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">Sin alivio</th>
                    <th className="px-4 py-3">Con el artículo 146</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Impuesto o tributo</td>
                    <td className="px-4 py-2.5">100%</td>
                    <td className="px-4 py-2.5">100%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Sanción y su actualización</td>
                    <td className="px-4 py-2.5">El valor liquidado</td>
                    <td className="px-4 py-2.5">5%, sin bajar de la sanción mínima</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Intereses de mora</td>
                    <td className="px-4 py-2.5">Tasa ordinaria</td>
                    <td className="px-4 py-2.5">5% anual</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quién puede acogerse</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Contribuyentes, responsables, agentes retenedores, garantes y deudores solidarios.</li>
              <li>Obligaciones tributarias, aduaneras y cambiarias de la DIAN.</li>
              <li>Mora al 30 de septiembre de 2026.</li>
              <li>
                Quien ya tenga una facilidad de pago vigente puede aplicar el alivio sobre el
                saldo insoluto.
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              No se aceptan compensaciones ni cruces de cuentas como medio de pago. Los títulos
              de depósito judicial sirven si se constituyeron hasta el 30 de septiembre de 2026.
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Declaración omitida o corregida</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 147 cubre también estos casos, hasta el 30 de junio de 2027:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Declaración omitida cuyo plazo venció hasta el 30 de septiembre de 2026: se
                presenta, se paga el impuesto, la sanción de extemporaneidad al 5% y los
                intereses al 5% anual.
              </li>
              <li>
                Corrección de una declaración presentada hasta el 30 de septiembre de 2026, si
                sube el impuesto, baja el saldo a favor o bajan las pérdidas: sanción de
                corrección al 5%, más el impuesto y los intereses al 5% anual.
              </li>
              <li>
                Obligación formal incumplida hasta el 30 de septiembre de 2026: se cumple y se
                paga la sanción al 5%.
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              El artículo 145 permite pedir, hasta el 30 de junio de 2027, una facilidad de pago
              abreviada de hasta 12 meses. Hay que abonar al menos el 10% al solicitarla.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">UGPP y municipios</h2>
            <p className="mt-3 text-base text-slate-600">
              La reducción de sanciones también aplica a la UGPP, en aportes parafiscales de la
              protección social. Ahí se paga el 5% restante de los intereses de mora. Los
              intereses del Sistema General de Pensiones no entran: se pagan completos, o el
              cálculo actuarial cuando corresponda.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Departamentos y municipios pueden adoptar medidas parecidas para sus impuestos,
              si la asamblea o el concejo las aprueba. Eso no es automático.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Si se incumple el acuerdo</h2>
            <p className="mt-3 text-base text-slate-600">
              Si se incumple la facilidad del artículo 145, se pierden las reducciones de las
              obligaciones incumplidas. Vuelven a ser exigibles el capital pendiente, las
              sanciones sin la rebaja y los intereses a la tasa ordinaria de mora, descontando
              lo ya pagado.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El estado de la ley está en{' '}
              <a
                href="/reforma-tributaria-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                reforma tributaria 2026
              </a>
              . La sanción mínima en UVT se consulta en{' '}
              <a
                href="/herramientas/sancion-minima-uvt"
                className="font-medium text-brand-700 hover:underline"
              >
                sanción mínima UVT
              </a>
              .
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 145, 146, 147 y 165. No reemplaza el
          estado de cuenta de la DIAN ni un acuerdo de pago.
        </p>
      }
    />
  );
}
