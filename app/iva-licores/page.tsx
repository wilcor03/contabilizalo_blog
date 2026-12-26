import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/iva-licores';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'IVA de licores y vinos 2027: 5% ahora y 19% después';
const PAGE_DESCRIPTION =
  'IVA de licores y vinos 2027: 5% durante los cuatro meses siguientes a la ley y después 19%. La cerveza no entra. Ejemplo de una botella.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'iva licores 2027',
    'iva vinos 2027',
    'iva licores colombia',
    'iva vino 19%',
    'licores iva 5%',
    'reforma tributaria licores',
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
    q: '¿Los licores ya pagan IVA?',
    a: 'Sí. Desde la promulgación de la Ley 2646 de 2026, el IVA de licores, vinos, aperitivos y similares es 5% durante los cuatro meses siguientes. Después pasa a la tarifa general del 19%.',
  },
  {
    q: '¿La cerveza entra en este IVA?',
    a: 'No. Esta regla es para los bienes del impuesto al consumo de licores, vinos, aperitivos y similares. La cerveza tiene su propio impuesto al consumo.',
  },
  {
    q: '¿El impuesto al consumo desaparece?',
    a: 'No. El IVA se suma a esa operación. El impuesto al consumo se explica en su propia guía.',
  },
  {
    q: '¿Todas las botellas pasan al 19%?',
    a: 'Las bebidas alcohólicas artesanales que defina el Ministerio de Salud se quedan en 5%. Esa definición tiene un plazo de seis meses.',
  },
];

export default function IvaLicoresPage() {
  const downloads = resolveCatalogDownloads(['iva-licores']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="IVA de licores"
      eyebrow="IVA · ya rige"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Si vende o compra una botella de licor, el precio ya puede traer IVA. La cerveza se
          revisa aparte.
        </p>
      }
      answer={
        <>
          <p>
            Los licores, vinos, aperitivos y similares quedan gravados con IVA al{' '}
            <strong>5%</strong> desde la entrada en vigencia de la ley y durante los{' '}
            <strong>cuatro meses siguientes</strong>. Después aplica el <strong>19%</strong>.
          </p>
          <p>
            La ley se promulgó el 24 de diciembre de 2026. El paso al 19% se cuenta a los
            cuatro meses de la entrada en vigencia.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 30 de la Ley 2646 de 2026 grava con IVA los bienes sujetos al
              impuesto al consumo de licores, vinos, aperitivos y similares del artículo 202 de
              la Ley 223 de 1995, y los bienes sujetos a la participación del monopolio de
              licores destilados. El IVA es un impuesto que se causa en la operación. Por eso
              esta regla rige desde la promulgación, el 24 de diciembre de 2026, y no espera
              al año gravable siguiente.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El numeral 1 del artículo 30 fija la tarifa así:{' '}
              <em className="italic">
                «Cinco por ciento (5%), desde la entrada en vigencia de la presente ley y
                durante los cuatro (4) meses siguientes»
              </em>
              . Cumplido ese plazo, se aplica la tarifa general del artículo 468 del Estatuto
              Tributario, que es 19%. El parágrafo transitorio repite esa misma secuencia. La
              ley no fija el cambio en una fecha de calendario distinta de esos cuatro meses.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Quedan en 5% las bebidas artesanales o tradicionales de trapiches paneleros de
              la Ley 2005 de 2019, y las bebidas fermentadas y destiladas de producción
              nacional artesanal que reglamente el Ministerio de Salud en seis meses. El
              parágrafo 1 remite al Decreto 719 de 2018, compilado en el Decreto 1625 de 2016,
              en lo que no contradiga este artículo.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El impuesto al consumo no se deroga. El recaudo de este IVA se cede a los
              departamentos: 75% para el aseguramiento en salud, girado a la ADRES, y 25% para
              las direcciones territoriales de salud. El reparto no cambia el IVA que aparece
              en la factura del comprador.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo de una botella</h2>
            <p className="mt-3 text-base text-slate-600">
              Andrés vende una botella a $40.000 antes de IVA. Ese es un precio que él ya tiene
              en la tienda. El impuesto al consumo no está en este cálculo.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Concepto</th>
                    <th className="px-4 py-3">IVA 5%</th>
                    <th className="px-4 py-3">IVA 19%</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Precio sin IVA</td>
                    <td className="px-4 py-2.5">$40.000</td>
                    <td className="px-4 py-2.5">$40.000</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">IVA</td>
                    <td className="px-4 py-2.5">$2.000</td>
                    <td className="px-4 py-2.5">$7.600</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Total con IVA</td>
                    <td className="px-4 py-2.5">$42.000</td>
                    <td className="px-4 py-2.5">$47.600</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              La diferencia en esa factura es $5.600. Si la botella también tiene impuesto al
              consumo, ese valor se suma aparte.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">A quién le aplica y a quién no</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Le aplica a Laura, que compra un vino en enero de 2027. En esa fecha todavía
                corre el 5%, si no han pasado los cuatro meses.
              </li>
              <li>
                No le aplica esta guía a Pedro, que compra cerveza. La cerveza no es licor del
                artículo 202 de la Ley 223 de 1995.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no cambia</h2>
            <p className="mt-3 text-base text-slate-600">
              El impuesto al consumo de licores sigue existiendo. La explicación de ese
              impuesto está en{' '}
              <a
                href="/impuesto-nacional-al-consumo"
                className="font-medium text-brand-700 hover:underline"
              >
                impuesto nacional al consumo
              </a>
              . Esta página no rehace esa guía.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Las bebidas artesanales o tradicionales de trapiches paneleros, y las bebidas
              artesanales que reglamente el Ministerio de Salud, quedan en 5%. El ministerio
              tiene seis meses para definir el alcance.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué hace el comerciante</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Separe licores y vinos de la cerveza.</li>
              <li>Cobre 5% mientras dure ese periodo.</li>
              <li>Cuando pasen los cuatro meses, cobre 19%, salvo la bebida artesanal que siga en 5%.</li>
              <li>Deje el impuesto al consumo en su propia línea o en su propio cálculo.</li>
            </ol>
            <p className="mt-3 text-base text-slate-600">
              El recaudo de este IVA se cede a los departamentos, con las reglas de reparto de
              la ley. Eso no cambia lo que paga el comprador en la factura.
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Cálculo de la factura</h2>
          <p className="mt-3 text-base text-slate-600">
            La hoja pide el precio y muestra la factura al 5% y al 19%. Es de práctica. No
            emite la factura electrónica.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar el cálculo de IVA de licores"
            lead="Escriba el precio y compare las dos tarifas."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 30. No es asesoría.
        </p>
      }
    />
  );
}
