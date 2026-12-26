import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/mutuo-acuerdo-dian-2027';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Mutuo acuerdo DIAN 2027: cerrar el proceso pagando el 5%';
const PAGE_DESCRIPTION =
  'Mutuo acuerdo DIAN 2027: hasta el 30 de junio se cierra un proceso ya notificado. Se paga el impuesto y el 5% de la sanción. La facilidad pide abono del 10%.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'mutuo acuerdo dian 2027',
    'terminacion mutuo acuerdo dian',
    'facilidad de pago abreviada dian',
    'cerrar proceso dian 2027',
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
    q: '¿Esto es lo mismo que el alivio de sanciones?',
    a: 'No. El alivio es para una obligación en mora. El mutuo acuerdo es para un proceso ya notificado: requerimiento especial, liquidación oficial o resolución del recurso.',
  },
  {
    q: '¿Hasta cuándo se puede pedir?',
    a: 'Hasta el 30 de junio de 2027.',
  },
  {
    q: '¿Qué hay que pagar en el mutuo acuerdo?',
    a: 'El 100% del impuesto, el 5% de la sanción y su actualización, y los intereses al 5% anual. También hay que corregir la declaración cuando la norma lo pide.',
  },
  {
    q: '¿Cuál es el abono mínimo de la facilidad?',
    a: 'El 10% del total a pagar, con las reducciones, al presentar la solicitud. El plazo puede ser de hasta 12 meses.',
  },
];

export default function MutuoAcuerdoDian2027Page() {
  const downloads = resolveCatalogDownloads(['cierre-proceso-dian']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Mutuo acuerdo DIAN"
      eyebrow="DIAN · plazo 30 de junio de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Aquí ya hay un proceso abierto. Si solo hay una deuda en mora, la guía es otra.
        </p>
      }
      answer={
        <>
          <p>
            Hasta el <strong>30 de junio de 2027</strong> se puede terminar por mutuo acuerdo
            un proceso tributario, aduanero o cambiario notificado antes de la ley. Se paga
            el <strong>100% del impuesto</strong>, el <strong>5% de la sanción</strong> e
            intereses al <strong>5% anual</strong>.
          </p>
          <p>
            Si no se paga todo de una vez, la facilidad abreviada pide un abono mínimo del{' '}
            <strong>10%</strong>.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 148 de la Ley 2646 de 2026 dice:{' '}
              <em className="italic">
                «Facúltese a la Unidad Administrativa Especial Dirección de Impuestos y
                Aduanas Nacionales —DIAN— para terminar por mutuo acuerdo los procesos
                administrativos en materia tributaria, aduanera y cambiaria»
              </em>
              . Pueden pedirlo quienes, antes de la vigencia de la ley, recibieron
              requerimiento especial, liquidación oficial o resolución del recurso de
              reconsideración. El plazo para solicitarlo vence el 30 de junio de 2027.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La transacción cubre el 95% de las sanciones y su actualización. Hay que
              corregir la declaración privada cuando la norma lo pide, pagar el 100% del
              impuesto o del menor saldo a favor, el 5% restante de la sanción y los intereses
              al 5% anual. La obligación debe haber vencido hasta el 30 de septiembre de 2026,
              inclusive. Si solo hay sanción, sin impuesto en discusión, se paga el 5% de la
              sanción actualizada.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El acuerdo se puede pedir mientras el proceso siga en sede administrativa o,
              si ya terminó, mientras no haya vencido el plazo para demandar. Si ya hay
              demanda, esta no puede haber sido admitida y hay que acreditar su retiro. La
              DIAN tiene hasta el 31 de agosto de 2027 para resolver las solicitudes
              presentadas a tiempo. El acuerdo cumplido extingue la obligación discutida y
              presta mérito ejecutivo.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 145 permite pagar mediante facilidad abreviada: mora al 30 de
              septiembre de 2026, plazo de hasta 12 meses y abono mínimo del 10% al
              solicitarla. Los intereses de esa facilidad van al 5% anual si se cumple el
              acuerdo. El incumplimiento no reabre la discusión de lo aceptado. Una deuda en
              mora, sin ese acto de discusión, se revisa en el alivio del artículo 146.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo de una deuda en discusión</h2>
            <p className="mt-3 text-base text-slate-600">
              A la empresa de Paula le notificaron una liquidación antes de la ley. El
              impuesto discutido es 100, la sanción es 40 y hay intereses. Las cifras del
              ejemplo son unidades, para ver la proporción.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Para cerrar por mutuo acuerdo, Paula paga el impuesto completo, 100. De la
              sanción de 40 paga el 5%, es decir 2. Los intereses se liquidan al 5% anual, no
              a la tasa ordinaria. El 95% de la sanción se transa.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Jorge no le aplica este artículo si solo tiene una declaración en mora y
              ningún acto de discusión notificado. Ese caso se revisa en el alivio de
              sanciones.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué entra y qué no</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Situación</th>
                    <th className="px-4 py-3">Guía</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Proceso notificado antes de la ley</td>
                    <td className="px-4 py-2.5">Mutuo acuerdo, hasta el 30 de junio de 2027</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Deuda en mora, sin ese proceso</td>
                    <td className="px-4 py-2.5">Alivio de sanciones</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Obligación con plazo vencido después del 30 de septiembre de 2026</td>
                    <td className="px-4 py-2.5">No entra en el artículo 148</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Facilidad de pago</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Se pide hasta el 30 de junio de 2027.</li>
              <li>Cubre obligaciones en mora al 30 de septiembre de 2026.</li>
              <li>El plazo puede ser de hasta 12 meses.</li>
              <li>El abono mínimo es el 10% al presentar la solicitud.</li>
              <li>Los intereses de esa facilidad van al 5% anual, si se cumple el acuerdo.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Si se incumple</h2>
            <p className="mt-3 text-base text-slate-600">
              Si se incumple la facilidad, se pierden las reducciones de las obligaciones
              incumplidas. Vuelven el saldo, la sanción sin la rebaja y los intereses a la
              tasa ordinaria, descontando lo ya pagado.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El alivio de una deuda que no está en discusión está en{' '}
              <a
                href="/alivio-sanciones-dian-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                alivio de sanciones DIAN 2027
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Lista para cerrar el proceso</h2>
          <p className="mt-3 text-base text-slate-600">
            La lista dice qué pagar, hasta cuándo y qué documento guardar.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la lista de cierre"
            lead="No reemplaza el acuerdo escrito con la DIAN."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 145 y 148. No reemplaza el
          estado de cuenta de la DIAN. No es asesoría.
        </p>
      }
    />
  );
}
