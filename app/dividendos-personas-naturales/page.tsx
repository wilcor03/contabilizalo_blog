import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/dividendos-personas-naturales';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Impuesto a los dividendos 2027: 0% hasta 300 UVT';
const PAGE_DESCRIPTION =
  'Impuesto a los dividendos 2027: 0% hasta 300 UVT y 10% sobre el exceso. 400 UVT de dividendos no gravados pagan 10 UVT.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'impuesto a los dividendos 2027',
    'dividendos personas naturales 2027',
    'impuesto dividendos 10%',
    'dividendos 300 uvt',
    'retencion dividendos 2027',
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
    q: '¿Cuánto pagan 300 UVT de dividendos?',
    a: 'Cero, si son dividendos no gravados del año gravable 2027 de una persona natural residente.',
  },
  {
    q: '¿Cuánto pagan 400 UVT?',
    a: 'El 10% de las 100 UVT que pasan de 300. El impuesto de esos dividendos es 10 UVT.',
  },
  {
    q: '¿La retención es el impuesto final?',
    a: 'No. La retención es un anticipo. Se descuenta en la declaración. El impuesto final depende de esa declaración.',
  },
  {
    q: '¿Los dividendos de 2026 ya pagan esta tarifa?',
    a: 'No. El año gravable 2026, que se declara en 2027, sigue la regla anterior.',
  },
];

export default function DividendosPersonasNaturalesPage() {
  const downloads = resolveCatalogDownloads(['tabla-renta-2027']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Dividendos"
      eyebrow="Renta · año gravable 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          El año en que recibe el dividendo cambia la tarifa.
        </p>
      }
      answer={
        <>
          <p>
            Desde el <strong>año gravable 2027</strong>, los dividendos no gravados de una
            persona natural residente pagan <strong>10%</strong> sobre lo que pase de{' '}
            <strong>300 UVT</strong>.
          </p>
          <p>
            Hasta 300 UVT el impuesto de esos dividendos es cero. La retención que le hagan
            es un anticipo, no el cierre de toda la declaración.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 49 de la Ley 2646 de 2026 reemplaza el artículo 242 del Estatuto
              Tributario. La tarifa aplica a dividendos y participaciones de personas naturales
              residentes, y de sucesiones de causantes que al morir eran residentes, cuando la
              utilidad distribuida fue ingreso no constitutivo de renta ni ganancia ocasional
              según el numeral 3 del artículo 49 del Estatuto.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Hasta 300 UVT la tarifa es cero. Sobre lo que pase de 300 UVT, el impuesto es el
              exceso multiplicado por 10%. El artículo 50 deja esa cédula fuera de la tabla
              general del artículo 241. El parágrafo del artículo 331 dice:{' '}
              <em className="italic">
                «A la renta líquida cedular obtenida en la cédula de dividendos y
                participaciones le será aplicable la tarifa establecida en el artículo 242 de
                este Estatuto»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              Si la utilidad ya estuvo gravada en la sociedad, primero se aplica la tarifa del
              artículo 240 y después el impuesto del artículo 242, sobre lo que queda. La misma
              regla cubre los dividendos de sociedades del exterior.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo del artículo 242 dice:{' '}
              <em className="italic">
                «El impuesto sobre la renta de que trata este artículo será retenido en la
                fuente sobre el valor bruto de los pagos o abonos en cuenta por concepto de
                dividendos o participaciones»
              </em>
              . La retención del artículo 242-1 se descuenta. El numeral 12 del artículo 166
              deroga el descuento del artículo 254-1 a partir del año gravable 2027. La renta
              es impuesto de periodo: el artículo 338 de la Constitución deja el cambio para
              el periodo que empieza después de la promulgación. Los dividendos del año
              gravable 2026 siguen la regla anterior.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo en UVT</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Dividendos del año</th>
                    <th className="px-4 py-3">Impuesto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">300 UVT</td>
                    <td className="px-4 py-2.5">0</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">400 UVT</td>
                    <td className="px-4 py-2.5">10 UVT</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              Sofía recibe 400 UVT de dividendos no gravados en 2027. El impuesto de esos
              dividendos es (400 − 300) × 10% = 10 UVT. No lo pasamos a pesos.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Tomás, con 200 UVT de esos dividendos en 2027, esta tarifa le da cero.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que sigue en la declaración de 2027</h2>
            <p className="mt-3 text-base text-slate-600">
              Los dividendos no gravados del año gravable 2026 se suman a la base y se
              liquidan con la tabla del artículo 241 de ese año. La retención de ese periodo
              es 0% hasta 1.090 UVT y 15% sobre el exceso. Esa retención se imputa en la
              declaración.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Desde el año gravable 2027 esos dividendos tienen tarifa propia. También se
              deroga, desde ese año, el descuento del artículo 254-1.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Dividendos que ya venían gravados</h2>
            <p className="mt-3 text-base text-slate-600">
              Si la utilidad ya pagó impuesto en la sociedad, primero se aplica la tarifa de
              sociedades. El 10% se calcula después, sobre lo que queda. Los dividendos de
              sociedades del exterior siguen esa misma regla de la ley.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Retención y declaración</h2>
            <p className="mt-3 text-base text-slate-600">
              El impuesto de esta tarifa se retiene sobre el valor bruto del pago o abono. Si
              también le practicaron la retención del artículo 242-1, esa retención se
              descuenta. Por eso el valor retenido no es, por sí solo, el impuesto final de
              toda la declaración.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La tabla general de la persona está en{' '}
              <a
                href="/tabla-renta-personas"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de renta de personas
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Hoja de dividendos</h2>
          <p className="mt-3 text-base text-slate-600">
            El mismo Excel de la tabla de renta trae la hoja de dividendos en UVT.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la tabla y la hoja de dividendos"
            lead="Práctica en UVT. No es la declaración."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 49 y 166. La regla de 2026
          sigue en el artículo 242 anterior. La UVT 2027 todavía no es oficial. No es
          asesoría.
        </p>
      }
    />
  );
}
