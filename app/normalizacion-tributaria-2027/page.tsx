import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/normalizacion-tributaria-2027';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Impuesto de normalización tributaria 2027: 15% hasta junio';
const PAGE_DESCRIPTION =
  'Qué es la normalización tributaria 2027: declarar un activo omitido hasta el 30 de junio. Tarifa 15%, o 5% en criptoactivos. No legaliza bienes ilícitos.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'impuesto de normalizacion tributaria',
    'normalizacion tributaria 2027',
    'que es la normalizacion tributaria',
    'impuesto normalizacion 15%',
    'normalizacion criptoactivos 5%',
    'activos omitidos dian 2027',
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
    q: '¿Qué es la normalización tributaria?',
    a: 'Es el impuesto complementario para declarar un activo omitido o un pasivo inexistente. En 2027 la tarifa general es 15%, o 5% si el bien omitido es un criptoactivo. Declarar no legaliza un bien de origen ilícito.',
  },
  {
    q: '¿Hasta cuándo se puede normalizar?',
    a: 'La declaración independiente se presenta a más tardar el 30 de junio de 2027. No hay presentación extemporánea ni corrección después de esa fecha para declarar.',
  },
  {
    q: '¿Cuál es la tarifa?',
    a: '15% en el régimen general. Los criptoactivos omitidos tienen un régimen preferente del 5%.',
  },
  {
    q: '¿Normalizar legaliza un bien de origen ilícito?',
    a: 'No. La normalización no legaliza activos de origen ilícito ni limita las acciones penales o de lavado de activos.',
  },
  {
    q: '¿Hay que entregar la clave de la billetera?',
    a: 'No. La DIAN no puede exigir claves privadas, frases de recuperación ni contraseñas.',
  },
];

export default function NormalizacionTributaria2027Page() {
  const downloads = resolveCatalogDownloads(['normalizacion-2027']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Normalización 2027"
      eyebrow="DIAN · plazo 30 de junio de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          La normalización tributaria es el impuesto para declarar un bien que se omitió.
          Sirve para esa omisión, no para borrar el origen del dinero.
        </p>
      }
      answer={
        <>
          <p>
            Hasta el <strong>30 de junio de 2027</strong> se puede declarar un activo omitido
            o un pasivo inexistente que existiera al <strong>1 de enero de 2027</strong>. La
            tarifa general es <strong>15%</strong>.
          </p>
          <p>
            Los criptoactivos omitidos tienen tarifa del <strong>5%</strong>. El beneficio no
            legaliza bienes de origen ilícito.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 91 de la Ley 2646 de 2026 crea el impuesto complementario de
              normalización tributaria por el año gravable 2027. Están a cargo los
              contribuyentes de renta, o de un régimen sustitutivo, que{' '}
              <em className="italic">
                «tengan activos omitidos o pasivos inexistentes a 1 de enero de 2027»
              </em>
              . Quien no los tenga no es sujeto pasivo, salvo que se acoja al saneamiento de
              activos declarados por debajo del valor de mercado.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Activo omitido es el que no se incluyó en las declaraciones nacionales, o el que
              se subvaloró. La base general es el costo fiscal al 1 de enero de 2027, o el
              autoavalúo comercial con soporte técnico, que no puede ser inferior a ese costo
              fiscal. La tarifa es 15%. El impuesto no se deduce en renta.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 92 crea, por una sola vez, el régimen de criptoactivos omitidos. La
              base es el valor de mercado al 1 de enero de 2027 y la tarifa es 5%. Si al
              declarar el valor de mercado es menor, se puede tomar ese valor menor, y ese
              valor queda como costo fiscal. La declaración no puede exigir claves privadas,
              frases de recuperación ni contraseñas.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La declaración es independiente y vence el 30 de junio de 2027. No hay
              presentación extemporánea ni corrección después de esa fecha para declarar.
              Presentar sin pagar, o sin la información exigida, no produce la normalización.
              Cumplidos los requisitos, no hay comparación patrimonial ni renta por esa
              omisión. La normalización no legaliza activos de origen ilícito.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo en UVT</h2>
            <p className="mt-3 text-base text-slate-600">
              Carolina no declaró un activo cuyo costo fiscal al 1 de enero de 2027 es 200
              UVT. Si se acoge al régimen general, el impuesto es el 15% de 200 UVT:{' '}
              <strong>30 UVT</strong>.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Si el valor de mercado de un criptoactivo omitido es 200 UVT y ella usa el
              régimen preferente, la tarifa es 5%: <strong>10 UVT</strong>. La base de los
              criptoactivos es ese valor de mercado al 1 de enero de 2027.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Ricardo, que declaró todos sus bienes, no le nace este impuesto por el solo
              hecho de la ventana. Él no tiene un activo omitido que normalizar.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué se paga y qué no se borra</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Tema</th>
                    <th className="px-4 py-3">Efecto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Activo omitido</td>
                    <td className="px-4 py-2.5">Se declara y se paga la tarifa</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Comparación patrimonial por esa omisión</td>
                    <td className="px-4 py-2.5">No se aplica, si se cumplen los requisitos</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Rentas posteriores del bien</td>
                    <td className="px-4 py-2.5">Siguen gravadas</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Origen ilícito</td>
                    <td className="px-4 py-2.5">No queda legalizado</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Plazo y formulario</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>La declaración es independiente de la declaración de renta.</li>
              <li>El plazo vence el 30 de junio de 2027.</li>
              <li>Presentar sin pagar, o sin la información exigida, no produce la normalización.</li>
              <li>La DIAN diseña el formulario de criptoactivos.</li>
              <li>El impuesto de normalización no se deduce en renta.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no es esta guía</h2>
            <p className="mt-3 text-base text-slate-600">
              No dice qué bien dejar por fuera. No calcula un ahorro por omitir. No reemplaza
              la declaración ni la revisión de un contador. El estado de la ley está en{' '}
              <a
                href="/reforma-tributaria-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                reforma tributaria 2026
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Lista de documentos</h2>
          <p className="mt-3 text-base text-slate-600">
            La lista dice qué reunir y qué no cubre el beneficio. No calcula el impuesto.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la lista de normalización"
            lead="Con la fecha límite. Sin cálculo de omisión."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 91 y 92. La UVT 2027 todavía
          no es oficial. No es asesoría.
        </p>
      }
    />
  );
}
