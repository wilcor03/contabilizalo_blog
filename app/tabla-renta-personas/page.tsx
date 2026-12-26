import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/tabla-renta-personas';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Tabla de renta 2027 personas naturales: 9% desde 720 UVT';
const PAGE_DESCRIPTION =
  'Tabla de renta 2027 de personas naturales: 9% entre 720 y 1.090 UVT. Se declara en 2028. En 2027 se declara 2026 con la tabla desde 1.090 UVT.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'tabla renta 2027',
    'tabla de renta personas naturales 2027',
    'tabla de renta personas naturales 2026',
    'tabla impuesto de renta personas naturales',
    '9% renta 720 uvt',
    'tabla renta 2027 excel',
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
    q: '¿Cuál es la tabla de renta de personas naturales 2026?',
    a: 'La del año gravable 2026 se declara en 2027. Hasta 1.090 UVT de renta líquida gravable la tarifa es cero. Después empieza el 19% sobre el exceso de 1.090 UVT. El 9% no entra en esa declaración.',
  },
  {
    q: '¿Cómo se calcula el impuesto de renta con esta tabla?',
    a: 'Se toma la renta líquida gravable en UVT, se ubica el tramo y el porcentaje se aplica al exceso sobre el piso de ese tramo. Si la tabla trae un valor fijo, se suma. Esta guía no pasa la tabla de 2027 a pesos.',
  },
  {
    q: '¿La declaración que presento en 2027 usa la tabla del 9%?',
    a: 'No. En 2027 se declara el año gravable 2026. Esa tabla empieza a cobrar por encima de 1.090 UVT. El 9% es del año gravable 2027, que se declara en 2028.',
  },
  {
    q: '¿Desde qué renta líquida aparece el 9%?',
    a: 'Por encima de 720 UVT y hasta 1.090 UVT. Hasta 720 UVT la tarifa de esa tabla es cero.',
  },
  {
    q: '¿La tabla ya está en pesos?',
    a: 'No. Esta guía deja la tabla en UVT. La UVT 2027 todavía no es oficial.',
  },
  {
    q: '¿Quién debe declarar es lo mismo que esta tabla?',
    a: 'No. Los topes para estar obligado a declarar están en la guía de quién declara renta. Esta página solo muestra la tarifa.',
  },
];

const NUEVA = [
  ['0 a 720', '0%'],
  ['Más de 720 hasta 1.090', '9%'],
  ['Más de 1.090 hasta 1.700', '19% + 33 UVT'],
  ['Más de 1.700 hasta 4.100', '28% + 149 UVT'],
  ['Más de 4.100 hasta 8.670', '33% + 821 UVT'],
  ['Más de 8.670 hasta 18.970', '35% + 2.329 UVT'],
  ['Más de 18.970 hasta 31.000', '37% + 5.934 UVT'],
  ['Más de 31.000', '39% + 10.385 UVT'],
];

export default function TablaRentaPersonasPage() {
  const downloads = resolveCatalogDownloads(['tabla-renta-2027']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Tabla de renta"
      eyebrow="Renta · año gravable 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          La tabla de renta 2027 cobra 9% entre 720 y 1.090 UVT, y esa declaración se
          presenta en 2028. La tabla que se usa al declarar en 2027 es la del año gravable
          2026.
        </p>
      }
      answer={
        <>
          <p>
            Para el <strong>año gravable 2027</strong>, la tabla cobra <strong>9%</strong>{' '}
            entre <strong>720 y 1.090 UVT</strong> de renta líquida gravable. Esa declaración
            se presenta en <strong>2028</strong>.
          </p>
          <p>
            La declaración que se presenta en <strong>2027</strong> es del año gravable 2026.
            Esa tabla sigue empezando por encima de <strong>1.090 UVT</strong>.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              La Ley 2646 del 24 de diciembre de 2026, publicada en el Diario Oficial 53.733,
              es la Ley de Rescate Económico. Su artículo 48 reemplaza el artículo 241 del
              Estatuto Tributario. El artículo 241 dice:{' '}
              <em className="italic">
                «El impuesto sobre la renta de las personas naturales residentes en el país, de
                las sucesiones de causantes residentes en el país, y de los bienes destinados a
                fines especiales, en virtud de donaciones o asignaciones modales, se
                determinará de acuerdo con la siguiente tabla»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 50 de la misma ley ajusta el artículo 331: se suman las rentas
              líquidas de trabajo, capital, no laborales y pensiones, y a esa renta líquida
              gravable se aplica el artículo 241. La cédula de dividendos queda por fuera de
              esa suma y se liquida con el artículo 242.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 166 dice:{' '}
              <em className="italic">
                «Salvo disposiciones particulares, la presente Ley rige a partir de su
                promulgación»
              </em>
              . La renta es un impuesto de periodo. El artículo 338 de la Constitución dice:{' '}
              <em className="italic">
                «Las leyes, ordenanzas o acuerdos que regulen contribuciones en las que la base
                sea el resultado de hechos ocurridos durante un período determinado, no pueden
                aplicarse sino a partir del período que comience después de iniciar la vigencia
                de la respectiva ley, ordenanza o acuerdo»
              </em>
              . Por eso la tabla nueva es del año gravable 2027, que se declara en 2028. La
              declaración que se presenta en 2027 sigue el artículo 241 anterior.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo del artículo 241 nuevo deja a los miembros de la Fuerza Pública con
              la tabla que empieza a cobrar por encima de 1.090 UVT. Los topes de renta exenta
              y de deducciones están en los artículos 47, 51 y 52. Esta página se queda en la
              tarifa.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla del año gravable 2027</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Renta líquida gravable</th>
                    <th className="px-4 py-3">Impuesto</th>
                  </tr>
                </thead>
                <tbody>
                  {NUEVA.map(([rango, impuesto]) => (
                    <tr key={rango} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium">{rango} UVT</td>
                      <td className="px-4 py-2.5">{impuesto}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              En cada tramo, el porcentaje se aplica solo al exceso sobre el piso de ese
              tramo, y se suma el valor fijo cuando la tabla lo trae.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo de Laura</h2>
            <p className="mt-3 text-base text-slate-600">
              Laura tiene renta líquida gravable de 900 UVT. Si esa cifra es del año gravable
              2026, la declaración de 2027 da impuesto cero en esta tabla, porque 900 no pasa
              de 1.090 UVT.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Si los mismos 900 UVT son del año gravable 2027, el impuesto es (900 − 720) ×
              9% = <strong>16,2 UVT</strong>. No lo pasamos a pesos.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Diego, con 600 UVT de renta líquida en 2027, esta tabla le da cero. El 9% no
              le aplica.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla de renta personas naturales 2026</h2>
            <p className="mt-3 text-base text-slate-600">
              Esta es la tabla del año gravable 2026, que se declara en 2027. Hasta 1.090 UVT,
              tarifa cero. Después: 19% sobre el exceso de 1.090; 28% + 116
              UVT sobre el exceso de 1.700; 33% + 788 sobre el exceso de 4.100; 35% + 2.296
              sobre el exceso de 8.670; 37% + 5.901 sobre el exceso de 18.970; 39% + 10.352
              sobre el exceso de 31.000.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Los miembros de la Fuerza Pública conservan esa tabla anterior, que empieza a
              cobrar por encima de 1.090 UVT.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no resuelve esta tabla</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>No dice quién está obligado a declarar.</li>
              <li>No incluye la retención del salario.</li>
              <li>Los dividendos del año gravable 2027 tienen su propia tarifa.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Los topes para declarar están en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              . La tarifa de dividendos está en{' '}
              <a
                href="/dividendos-personas-naturales"
                className="font-medium text-brand-700 hover:underline"
              >
                dividendos de personas naturales
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Tabla en Excel</h2>
          <p className="mt-3 text-base text-slate-600">
            El archivo trae la tabla nueva, la tabla que se declara en 2027, un ejemplo y la
            hoja de dividendos. Todo en UVT.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la tabla de renta en Excel"
            lead="Práctica en UVT. No es el formulario 210."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 48. La UVT 2027 todavía no es
          oficial. No es asesoría.
        </p>
      }
    />
  );
}
