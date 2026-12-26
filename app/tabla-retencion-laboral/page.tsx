import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/tabla-retencion-laboral';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Tabla de retención en la fuente 2027: salarios desde 65 UVT';
const PAGE_DESCRIPTION =
  'Tabla de retención en la fuente 2027 para salarios: 0% hasta 65 UVT y 9% entre 65 y 95 UVT. La descarga está en Excel, con los rangos en UVT.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'tabla de retención en la fuente 2027',
    'retención en la fuente salarios 2027',
    'tabla de retención en la fuente 2026',
    'retención salarios 65 uvt',
    'tabla retención 383 2027',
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
    q: '¿Cómo quedó la tabla de retención en la fuente 2026?',
    a: 'Para los pagos de 2026 la tabla laboral empezaba a retener por encima de 95 UVT al mes. La tabla de los pagos de 2027 empieza en 65 UVT y se descarga en la tabla de retención en Excel.',
  },
  {
    q: '¿Cómo se calcula la retención en la fuente por salarios?',
    a: 'Se parte del pago laboral del mes, se depura la base, se pasa a UVT y se aplica la fila de la tabla. En 2027 esa fila se lee desde 65 UVT. Esta guía no pasa la tabla nueva a pesos porque la UVT 2027 sigue en proyecto.',
  },
  {
    q: '¿Desde cuántas UVT se retiene salario en 2027?',
    a: 'Desde más de 65 UVT de ingreso laboral gravable al mes. Hasta 65 UVT la tarifa es 0%. Entre más de 65 y 95 UVT la tarifa es 9%.',
  },
  {
    q: '¿Esta tabla ya aplica en diciembre de 2026?',
    a: 'No. Los pagos de diciembre de 2026 siguen con la tabla que empieza a retener por encima de 95 UVT. La tabla nueva aplica a los pagos de 2027.',
  },
  {
    q: '¿Cuánto es 65 UVT en pesos?',
    a: 'Todavía no hay cifra oficial. La UVT 2027 sigue en proyecto. Esta tabla se publica en UVT y no se convierte con la cifra proyectada.',
  },
  {
    q: '¿La Fuerza Pública usa la misma tabla?',
    a: 'No. El parágrafo 4 del artículo 383 deja a las Fuerzas Militares y a la Policía Nacional con la tabla que empieza en 95 UVT.',
  },
  {
    q: '¿Dónde descargo la tabla de retención en Excel?',
    a: 'La tabla de retención 2027 se descarga en Excel. El archivo trae los rangos en UVT, porque la UVT 2027 todavía no es oficial.',
  },
];

const ROWS = [
  ['0', '65', '0%', '0'],
  ['Más de 65', '95', '9%', '(Ingreso laboral gravable en UVT − 65) × 9%'],
  ['Más de 95', '150', '19%', '(Ingreso − 95 UVT) × 19% + 3 UVT'],
  ['Más de 150', '360', '28%', '(Ingreso − 150 UVT) × 28% + 13 UVT'],
  ['Más de 360', '640', '33%', '(Ingreso − 360 UVT) × 33% + 72 UVT'],
  ['Más de 640', '945', '35%', '(Ingreso − 640 UVT) × 35% + 164 UVT'],
  ['Más de 945', '2.300', '37%', '(Ingreso − 945 UVT) × 37% + 271 UVT'],
  ['Más de 2.300', 'En adelante', '39%', '(Ingreso − 2.300 UVT) × 39% + 772 UVT'],
] as const;

export default function TablaRetencionLaboralPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Retención laboral"
      eyebrow="Retención laboral · pagos de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          La tabla de retención en la fuente 2027 para salarios empieza en 65 UVT. Se lee
          sobre el ingreso laboral gravable del mes, no sobre el salario bruto. Los pagos de
          2026 siguen la tabla que empieza en 95 UVT.
        </p>
      }
      answer={
        <>
          <p>
            En los pagos de 2027, la retención de salarios y pensiones empieza cuando el
            ingreso laboral gravable pasa de <strong>65 UVT</strong> al mes. Entre 65 y 95 UVT
            la tarifa es <strong>9%</strong>.
          </p>
          <p>
            La tabla de 2027 empieza en 65 UVT. Esta página explica el cambio de la Ley 2646
            y deja los rangos en UVT, porque la UVT 2027 todavía no es oficial. La descarga
            de esa tabla está en la{' '}
            <a
              href="/tabla-retencion-en-la-fuente-excel"
              className="font-medium text-brand-700 hover:underline"
            >
              tabla de retención en Excel
            </a>
            .
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 53 de la Ley 2646 de 2026 reemplaza el artículo 383 del Estatuto
              Tributario. Esa tabla retiene sobre pagos laborales, o legales y reglamentarios,
              y sobre pensiones de jubilación, invalidez, vejez, sobrevivientes y riesgos
              laborales. El parágrafo 3 dice:{' '}
              <em className="italic">
                «La retención en la fuente de que trata el presente artículo no será aplicable
                a los pagos recibidos por concepto de pensiones de jubilación, invalidez,
                vejez, de sobrevivientes y sobre riesgos laborales que correspondan a rentas
                exentas, en los términos del artículo 206 de este Estatuto»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              La base es el ingreso laboral gravable del mes, expresado en UVT, después de
              depurar lo que la norma permite. Hasta 65 UVT la tarifa es 0%. Entre más de 65 y
              95 UVT es 9%. El parágrafo 4 deja a las Fuerzas Militares y a la Policía Nacional
              con la tabla que empieza a retener por encima de 95 UVT.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo 1 aplica esta misma tabla a las rentas de trabajo sin relación
              laboral, si la persona no toma costos y gastos. Si los toma, la retención es la
              de honorarios, servicios y comisiones del artículo 392.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La retención es un anticipo del impuesto de renta. El artículo 338 de la
              Constitución deja el cambio del impuesto de periodo para el periodo que empieza
              después de la vigencia de la ley. Por eso la tabla nueva se lee sobre los pagos
              de 2027. Los pagos de 2026 siguen la tabla que empieza en 95 UVT. La UVT de 2027
              todavía no es oficial, así que esta guía no pasa los rangos a pesos.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla del artículo 383 para 2027</h2>
            <p className="mt-3 text-base text-slate-600">
              Artículo 53 de la Ley 2646 de 2026. Rangos en UVT del ingreso laboral gravable
              mensual.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Desde</th>
                    <th className="px-4 py-3">Hasta</th>
                    <th className="px-4 py-3">Tarifa</th>
                    <th className="px-4 py-3">Retención</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row[0]} className="border-t border-slate-100">
                      <td className="px-4 py-2.5">{row[0]}</td>
                      <td className="px-4 py-2.5">{row[1]}</td>
                      <td className="px-4 py-2.5 font-medium">{row[2]}</td>
                      <td className="px-4 py-2.5">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambia frente a la tabla actual</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Tramo</th>
                    <th className="px-4 py-3">Pagos de 2026</th>
                    <th className="px-4 py-3">Pagos de 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Hasta 65 UVT</td>
                    <td className="px-4 py-2.5">0%</td>
                    <td className="px-4 py-2.5">0%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de 65 y hasta 95 UVT</td>
                    <td className="px-4 py-2.5">0%</td>
                    <td className="px-4 py-2.5">9%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Tramos altos</td>
                    <td className="px-4 py-2.5">Mismos rangos</td>
                    <td className="px-4 py-2.5">Mismos rangos, con sumas fijas un poco más altas</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              La tabla de retención 2027, con estos rangos, está en la{' '}
              <a
                href="/tabla-retencion-en-la-fuente-excel"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de retención en Excel
              </a>
              . Los rangos van en UVT hasta que la DIAN publique la UVT 2027.
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo se ubica el pago en la tabla</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Parte del pago laboral gravable del mes.</li>
              <li>Resta los aportes obligatorios y lo que la norma permita depurar.</li>
              <li>Pasa esa base a UVT con la UVT del año del pago.</li>
              <li>Busca el rango y aplica la fórmula de esa fila.</li>
            </ol>
            <p className="mt-3 text-base text-slate-600">
              En 2027 también cambian topes de la depuración: la renta exenta del 25% queda en
              630 UVT al año y el límite global en 1.180 UVT. Esos topes se ven en la
              declaración del año gravable 2027, no en la que se presenta en 2027.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Rentas de trabajo sin contrato laboral</h2>
            <p className="mt-3 text-base text-slate-600">
              Si el pago es renta de trabajo y la persona no toma costos y gastos, se usa esta
              misma tabla, por pagos mensualizados. Si toma costos y gastos, la retención es la
              de honorarios, servicios y comisiones del artículo 392.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El procedimiento actual está en{' '}
              <a
                href="/retencion-en-la-fuente-a-trabajadores"
                className="font-medium text-brand-700 hover:underline"
              >
                retención a trabajadores
              </a>
              . El estado de la ley está en{' '}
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
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 53, que modifica el artículo 383
          del Estatuto Tributario. Cuando la DIAN publique la UVT 2027, esta tabla se podrá
          pasar a pesos.
        </p>
      }
    />
  );
}
