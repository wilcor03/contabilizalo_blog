import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/sobretasa-renta-empresas';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Sobretasa de renta de empresas 2027: 5 puntos extra';
const PAGE_DESCRIPTION =
  'Sobretasa de renta 2027: la tarifa general sigue en 35% y suma 5 puntos desde 38.000 UVT, entre 2027 y 2030. Financieras: 120.000 UVT.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'sobretasa renta empresas 2027',
    'tarifa renta 35%',
    'sobretasa 38000 uvt',
    'deduccion ica 100%',
    'descuento 4x1000 empresas',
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
    q: '¿La tarifa de renta de las empresas sube a 40% para todas?',
    a: 'No. La tarifa general se queda en 35%. Los 5 puntos adicionales aplican cuando la renta líquida gravable llega a 38.000 UVT, en los años 2027 a 2030.',
  },
  {
    q: '¿Cuál es el umbral del sector financiero?',
      a: '120.000 UVT de renta gravable para la regla propia del sector, con tarifa total de 40%. Desde 38.000 UVT también puede aplicar la sobretasa general de 5 puntos. Los puntos no se suman.',
  },
  {
    q: '¿El ICA pagado se puede deducir?',
    a: 'Sí. El artículo 69 permite deducir el 100% de los impuestos pagados que tengan relación con la actividad, salvo el impuesto de renta. El mismo artículo permite un descuento tributario del 50% del ICA y del 50% del 4x1000, con sus condiciones.',
  },
  {
    q: '¿La sobretasa ya está en pesos?',
    a: 'El umbral está en UVT. Esta guía no lo pasa a pesos con la UVT 2027 proyectada.',
  },
];

export default function SobretasaRentaEmpresasPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Sobretasa de empresas"
      eyebrow="Renta de empresas · 2027 a 2030"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          La pyme mira primero si su renta líquida llega al umbral. Si no llega, la tarifa
          general no cambia.
        </p>
      }
      answer={
        <>
          <p>
            La tarifa general del impuesto de renta de las sociedades se queda en{' '}
            <strong>35%</strong>. Entre <strong>2027 y 2030</strong> se suman{' '}
            <strong>5 puntos</strong> cuando la renta líquida gravable es de{' '}
            <strong>38.000 UVT</strong> o más.
          </p>
          <p>
            El sector financiero tiene además una regla propia desde{' '}
            <strong>120.000 UVT</strong>, con tarifa total de 40%. Esos puntos no se suman a los
            5 puntos generales.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              La tarifa del impuesto de renta de las sociedades está en el artículo 240 del
              Estatuto Tributario. El artículo 70 de la Ley 2646 de 2026 modifica los
              parágrafos 2 y 6 de ese artículo y adiciona el parágrafo 8. La renta es impuesto
              de periodo: el artículo 338 de la Constitución deja el cambio para el periodo
              que empieza después de la promulgación.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo 8 suma 5 puntos a la tarifa que le corresponda al contribuyente,
              en los años gravables 2027, 2028, 2029 y 2030. Esos puntos solo aplican a quien{' '}
              <em className="italic">
                «en el año gravable correspondiente, tengan una renta líquida gravable igual o
                superior a treinta y ocho mil (38.000) UVT»
              </em>
              . La sobretasa tiene un anticipo del 100%, calculado sobre la base del año
              anterior, y se paga en dos cuotas.
            </p>
            <p className="mt-3 text-base text-slate-600">
              En 2029 y 2030 esos puntos bajan si el crecimiento real del PIB del año anterior
              pasa de 3,5%. Por encima de 4,5%, los puntos no se cobran ese año y no hay
              anticipo. Se usa solo la primera cifra que publique el DANE.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo 2 pone 5 puntos, para una tarifa total de 40%, a las entidades
              financieras y asimiladas cuya renta gravable sea igual o superior a 120.000 UVT.
              Si también llega a 38.000 UVT, los puntos del parágrafo 8 y los del parágrafo 2
              no se suman: se toma el mayor. Lo mismo ocurre con los puntos del parágrafo 3.
              El anticipo del parágrafo 2 desplaza al del parágrafo 8 cuando ambos podrían
              aplicar.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 69 reemplaza el artículo 115 del Estatuto. Permite deducir el 100%
              de los impuestos, tasas y contribuciones pagados en el año, con relación de
              causalidad, salvo el impuesto de renta. También permite descontar el 50% del ICA
              y el 50% del 4x1000, si están pagados y no se llevan como costo o gasto. Las
              entidades financieras no toman esos descuentos: deducen el ICA y solo el 50% del
              4x1000 pagado.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Dos empresas, en UVT</h2>
            <p className="mt-3 text-base text-slate-600">
              La empresa Norte tiene renta líquida gravable de 37.999 UVT. No llega a 38.000.
              Liquida al 35%. La sobretasa no le aplica.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La empresa Sur tiene 38.000 UVT. Sí llega al umbral. En 2027 suma 5 puntos y
              liquida al 40% sobre esa renta. El ejemplo se queda en UVT.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambia y qué no</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Caso</th>
                    <th className="px-4 py-3">Tarifa</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Empresa bajo 38.000 UVT</td>
                    <td className="px-4 py-2.5">35%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Empresa desde 38.000 UVT, 2027 a 2030</td>
                    <td className="px-4 py-2.5">40%, con el ajuste de PIB en 2029 y 2030</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Entidad financiera desde 38.000 UVT</td>
                    <td className="px-4 py-2.5">Al menos 5 puntos. Desde 120.000 UVT, la regla propia también da 40%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              En 2029 y 2030 los puntos adicionales se bajan si el PIB real del año anterior
              crece más de 3,5%. Por encima de 4,5%, esos puntos no se cobran ese año. Se usa
              la primera cifra que publique el DANE.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La sobretasa tiene un anticipo del 100%, calculado sobre la base del año
              anterior, y se paga en dos cuotas. Los puntos del sector financiero y los de
              esta sobretasa no se suman entre sí.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">ICA y 4x1000, en lenguaje de pyme</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 69 deja deducir el 100% de los impuestos, tasas y contribuciones
              pagados en el año, si tienen relación con la actividad. El impuesto de renta no
              se deduce.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Además, la empresa puede tomar como descuento tributario el 50% del ICA y el
              50% del 4x1000 pagados. Para ese descuento, esos impuestos tienen que estar
              pagados y no se pueden llevar como costo o gasto.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Ejemplo: una pyme pagó ICA y 4x1000 durante el año. Puede deducir el ICA al
              100%, si cumple la relación con la actividad. Si toma el descuento del 50%, ese
              descuento baja el impuesto de renta, y esos valores no se tratan otra vez como
              gasto.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Las entidades financieras no toman esos descuentos. Pueden deducir el ICA y
              solo el 50% del 4x1000 pagado.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no cubre esta guía</h2>
            <p className="mt-3 text-base text-slate-600">
              No liquida la declaración de renta de la sociedad. No pasa 38.000 UVT a pesos.
              El panorama de la ley está en{' '}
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
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 69 y 70. La UVT 2027 todavía
          no es oficial. No es asesoría.
        </p>
      }
    />
  );
}
