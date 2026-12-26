import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { UVT_2026, formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/nuevos-obligados-declarar-renta';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Nuevos obligados a declarar renta en 2027';
const PAGE_DESCRIPTION =
  'Nuevos obligados a declarar renta en 2027: quién superó por primera vez un tope de 2026. La reforma suma otro grupo, que declara en 2028.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'nuevos obligados a declarar renta 2027',
    'nuevos obligados a declarar renta',
    'declarar renta por primera vez 2027',
    'declarar renta por primera vez',
    'obligados a declarar renta 2027',
    'reforma tributaria nuevos declarantes',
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
    q: '¿Quiénes son los nuevos obligados a declarar renta en 2027?',
    a: 'Las personas naturales que en 2026 superaron por primera vez un tope vigente: ingresos desde 1.400 UVT, patrimonio bruto por encima de 4.500 UVT, o tarjeta, compras o consignaciones por encima de 1.400 UVT. También quien fue responsable de IVA al 31 de diciembre de 2026 y no lo era antes.',
  },
  {
    q: '¿La reforma hace que más personas declaren en 2027?',
    a: 'No. En 2027 se declara el año gravable 2026, con los topes de hoy. El grupo nuevo de la Ley 2646 se mide con los ingresos de 2027 y presenta esa declaración en 2028.',
  },
  {
    q: '¿Declarar por primera vez significa pagar impuesto?',
    a: 'No. Estar obligado a declarar y tener impuesto a cargo son dos preguntas distintas. En la declaración de 2027, del año gravable 2026, la tabla empieza a cobrar por encima de 1.090 UVT de renta líquida gravable.',
  },
  {
    q: '¿El tope de 1.040 UVT ya aplica en 2027?',
    a: 'No para la declaración que se presenta en 2027. Ese tope es del año gravable 2027. Esos valores se dejan en UVT mientras la UVT 2027 no sea oficial.',
  },
  {
    q: '¿Qué se necesita para declarar renta por primera vez?',
    a: 'Confirmar que en 2026 se superó un tope, tener el RUT al día, usuario en la DIAN y firma electrónica, y reunir certificados de ingresos, retenciones y bancos. El residente usa el formulario 210. El calendario lo publica la DIAN.',
  },
  {
    q: '¿La retención del salario en 2027 obliga a declarar?',
    a: 'No por sí sola. La retención de pagos laborales de 2027 puede empezar en 65 UVT al mes. Eso no cambia quién declara en 2027: esa declaración mira el año gravable 2026.',
  },
];

const p1400 = formatPesos(1400 * UVT_2026);
const p4500 = formatPesos(4500 * UVT_2026);

export default function NuevosObligadosDeclararRentaPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Nuevos obligados a declarar"
      eyebrow="Renta · primera declaración"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          En 2027 declara por primera vez quien en 2026 superó un tope y antes no estaba
          obligado. La reforma tributaria suma otro grupo de personas, y ese grupo declara
          en 2028.
        </p>
      }
      answer={
        <>
          <p>
            Los <strong>nuevos obligados a declarar renta en 2027</strong> son quienes en
            2026 cruzaron por primera vez un tope vigente. Basta una condición: ingresos
            desde <strong>{p1400}</strong> (1.400 UVT), patrimonio bruto por encima de{' '}
            <strong>{p4500}</strong> (4.500 UVT), o tarjeta, compras o consignaciones por
            encima de 1.400 UVT. También declara quien fue responsable de IVA al 31 de
            diciembre de 2026.
          </p>
          <p>
            La Ley 2646 de 2026 no crea declarantes nuevos para esa temporada. El umbral de
            1.040 UVT es del año gravable 2027, y esa declaración se presenta en 2028.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 591 del Estatuto Tributario obliga a declarar a los contribuyentes
              de renta, salvo quien quede en el artículo 592. Hoy, el numeral 1 deja por
              fuera a quien cumple esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.400 UVT y que el
                patrimonio bruto en el último día del año o período gravable no exceda de
                4.500 UVT»
              </em>
              . El artículo 594-3 suma tarjeta de crédito, compras y consignaciones, cada
              uno hasta 1.400 UVT.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 54 de la Ley 2646 de 2026, publicada en el Diario Oficial 53.733,
              reemplaza ese numeral. El texto nuevo deja por fuera a quien cumple esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.040 UVT, cuya renta
                líquida gravable sometida a la tabla del artículo 241 de este Estatuto no
                exceda de 720 UVT y que el patrimonio bruto en el último día del año o
                período gravable no exceda de 4.500 UVT»
              </em>
              . El artículo 594-3 no fue reescrito.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La renta es un impuesto de periodo. El artículo 338 de la Constitución dice:{' '}
              <em className="italic">
                «Las leyes, ordenanzas o acuerdos que regulen contribuciones en las que la
                base sea el resultado de hechos ocurridos durante un período determinado, no
                pueden aplicarse sino a partir del período que comience después de iniciar
                la vigencia de la respectiva ley, ordenanza o acuerdo»
              </em>
              . La Ley 2646 se promulgó el 24 de diciembre de 2026. Por eso el numeral nuevo
              rige para el año gravable 2027, que se declara en 2028.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quién declara por primera vez en 2027</h2>
            <p className="mt-3 text-base text-slate-600">
              La declaración de 2027 es del año gravable 2026. Los topes se pasan a pesos
              con la UVT 2026, {formatPesos(UVT_2026)}. Una persona entra por primera vez si
              en 2025 no superó ningún tope y en 2026 sí superó al menos uno.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Qué mirar en 2026</th>
                    <th className="px-4 py-3">Tope</th>
                    <th className="px-4 py-3">En pesos</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Ingresos brutos</td>
                    <td className="px-4 py-2.5">Desde 1.400 UVT</td>
                    <td className="px-4 py-2.5">{p1400}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Patrimonio bruto al 31/12/2026</td>
                    <td className="px-4 py-2.5">Más de 4.500 UVT</td>
                    <td className="px-4 py-2.5">{p4500}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Tarjeta, compras o consignaciones</td>
                    <td className="px-4 py-2.5">Más de 1.400 UVT cada uno</td>
                    <td className="px-4 py-2.5">{p1400}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Responsable de IVA al cierre</td>
                    <td className="px-4 py-2.5">Sin tope</td>
                    <td className="px-4 py-2.5">Declara</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              El patrimonio bruto se mira sin restar deudas. Las consignaciones suman lo
              que entró a las cuentas en el año. Los topes completos, con la norma de cada
              caso, están en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta en 2027
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              Un ejemplo. Si en 2026 los ingresos brutos llegaron a {p1400} y en 2025 no
              hubo ningún tope, esa persona declara en 2027 aunque nunca lo haya hecho.
              Si los ingresos de 2026 quedaron por debajo y tampoco se cruzó patrimonio,
              tarjeta, compras, consignaciones ni IVA, sigue sin estar obligada en esa
              declaración.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quién entra con la reforma, y declara en 2028</h2>
            <p className="mt-3 text-base text-slate-600">
              El grupo nuevo de la reforma se mide con lo que pase en 2027. Para no quedar
              obligada por el numeral nuevo, la persona natural tiene que cumplir todas
              estas condiciones a la vez:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>No ser responsable de IVA.</li>
              <li>Ingresos brutos inferiores a 1.040 UVT.</li>
              <li>Renta líquida gravable de la tabla del artículo 241 que no pase de 720 UVT.</li>
              <li>Patrimonio bruto que no pase de 4.500 UVT.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Si falla una, ese numeral ya no la deja por fuera. El caso más visible es el
              de ingresos entre 1.040 y 1.400 UVT: hoy esos ingresos, solos, no obligan;
              en el año gravable 2027 sí pueden obligar. También puede entrar quien tenga
              ingresos bajo 1.040 UVT y una renta líquida gravable por encima de 720 UVT.
              Tarjeta, compras y consignaciones siguen en el artículo 594-3.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Esos topes se quedan en UVT. La UVT 2027 todavía no es oficial, así que esta
              guía no los pasa a pesos. La comparación con la regla de 2026 está en{' '}
              <a
                href="/quien-declara-renta-colombia#ano-gravable-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                año gravable 2027
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Declarar no es lo mismo que pagar</h2>
            <p className="mt-3 text-base text-slate-600">
              Una persona puede quedar obligada a presentar la declaración y terminar con
              impuesto en cero. En la declaración de 2027, del año gravable 2026, la tabla
              empieza a cobrar por encima de 1.090 UVT de renta líquida gravable. La tabla
              del 9%, que empieza en 720 UVT, es del año gravable 2027 y se usa en 2028.
              Está en{' '}
              <a
                href="/tabla-renta-personas"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de renta de personas
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              La retención que le hayan practicado en el año se resta en la declaración.
              Que en 2027 el salario pueda tener retención desde 65 UVT al mes no convierte
              a esa persona en declarante de la temporada de 2027.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué preparar si declara por primera vez</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Confirmar los topes del año gravable 2026 con ingresos, patrimonio, consumos y consignaciones.</li>
              <li>Revisar el RUT. Si no existe, hay que inscribirse antes de presentar.</li>
              <li>Entrar al usuario de la DIAN y habilitar la firma electrónica.</li>
              <li>
                Reunir el certificado de ingresos y retenciones, los certificados bancarios
                y los soportes de patrimonio y deudas.
              </li>
              <li>Contrastar esas cifras con la información exógena cuando la DIAN la publique.</li>
              <li>El residente presenta el formulario 210, en la fecha que fije el calendario de la DIAN.</li>
            </ol>
            <p className="mt-3 text-base text-slate-600">
              Quien tributa en el régimen SIMPLE no presenta esta declaración del régimen
              ordinario. La persona no residente sigue otra regla: declara los ingresos de
              fuente colombiana a los que no se les practicó la retención que corresponde.
              Esta guía habla de la persona natural residente.
            </p>
            <p className="mt-4">
              <a href="/herramientas/topes-renta-uvt" className="btn-primary">
                Comparar los topes en UVT
              </a>
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuentes: Estatuto Tributario, artículos 591, 592 y 594-3; Ley
          2646 de 2026, artículo 54; Constitución, artículo 338. La UVT 2027 todavía no es
          oficial. No es asesoría.
        </p>
      }
    />
  );
}
