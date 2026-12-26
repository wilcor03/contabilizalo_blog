import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { SMMLV_2027, formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/aportes-salud-trabajador';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Aportes a salud 2027: porcentaje del empleado del 4% al 6,5%';
const PAGE_DESCRIPTION =
  'Porcentaje de salud del empleado: 4% en 2026. Desde 2027 va del 4% al 6,5% según el salario. El independiente pasa del 12,5% al 14%.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'aportes a salud 2027',
    'porcentaje de salud empleado',
    'porcentaje salud trabajador 2027',
    'cotización salud independiente 2027',
    'salud 4% 6.5%',
    'descuento salud y pensión 2027',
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
    q: '¿Cuál es el porcentaje de salud del empleado?',
    a: 'En 2026 el trabajador dependiente aporta 4% de salud y 4% de pensión. Desde el 1 de enero de 2027 la salud del empleado va del 4% al 6,5%, según el salario en SMMLV. La pensión sigue en 4%.',
  },
  {
    q: '¿Cuánto se descuenta de salud y pensión en 2027?',
    a: 'La pensión del trabajador sigue en 4%. La salud es 4% hasta 3 SMMLV, 4,5% entre más de 3 y 4, 5,5% entre más de 4 y 10, 6% entre más de 10 y 20, y 6,5% entre más de 20 y 25.',
  },
  {
    q: '¿Cuánto aporta a salud un trabajador en 2027?',
    a: 'Desde el 1 de enero de 2027: 4% hasta 3 SMMLV, 4,5% entre más de 3 y 4, 5,5% entre más de 4 y 10, 6% entre más de 10 y 20, y 6,5% entre más de 20 y 25. El porcentaje del rango se aplica sobre la base de cotización.',
  },
  {
    q: '¿El que gana el mínimo paga más salud en 2027?',
    a: 'No por esta tabla. Hasta 3 SMMLV el trabajador sigue en 4%. El aumento empieza por encima de 3 salarios mínimos.',
  },
  {
    q: '¿Cuánto aporta un independiente?',
    a: 'Sobre su ingreso base de cotización: 12,5% hasta 3 SMMLV, 13% entre más de 3 y 4, 13,5% entre más de 4 y 10, y 14% entre más de 10 y 25.',
  },
  {
    q: '¿El empleador sigue aportando 8,5%?',
    a: 'La tarifa general del empleador sigue en 8,5%. Si el empleador tiene la exoneración del artículo 114-1, desde 2027 no paga salud por quien gana hasta 3 SMMLV y, por encima, paga 15% solo sobre el exceso.',
  },
];

function salud(base: number, rate: number): string {
  return formatPesos(Math.round(base * rate));
}

export default function AportesSaludTrabajadorPage() {
  const tres = SMMLV_2027 * 3;
  const cuatro = SMMLV_2027 * 4;

  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Aportes a salud"
      eyebrow="Nómina · desde el 1 de enero de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          En 2026 el empleado aporta 4% a salud. Desde 2027 el porcentaje depende del
          salario en salarios mínimos, y se aplica a la base de cotización.
        </p>
      }
      answer={
        <>
          <p>
            Desde el <strong>1 de enero de 2027</strong>, el trabajador dependiente aporta a
            salud entre el <strong>4% y el 6,5%</strong>, según su salario en SMMLV. Hasta 3
            salarios mínimos sigue en 4%.
          </p>
          <p>
            El independiente aporta entre el <strong>12,5% y el 14%</strong>, según su ingreso
            base de cotización. Hasta el 31 de diciembre de 2026 siguen las tarifas actuales.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 25 de la Ley 2646 de 2026 modifica el inciso 1 y el parágrafo 4 del
              artículo 204 de la Ley 100 de 1993. Desde el 1 de enero de 2027, la cotización a
              salud se calcula sobre el ingreso o salario base, que no puede ser inferior al
              salario mínimo.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 204 dice:{' '}
              <em className="italic">
                «La cotización a cargo del empleador será del 8.5%, y la cotización a cargo
                del empleado se determinará mediante la siguiente tabla»
              </em>
              . La exoneración del artículo 114-1 del Estatuto Tributario puede dejar esa
              cotización del empleador en cero o sobre el exceso. La del trabajador
              dependiente deja de ser 4% para todos: 4% hasta 3 SMMLV, 4,5% entre más de 3 y
              4, 5,5% entre más de 4 y 10, 6% entre más de 10 y 20, y 6,5% entre más de 20 y
              25.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El independiente cotiza 12,5% hasta 3 SMMLV de ingreso base, 13% entre más de 3
              y 4, 13,5% entre más de 4 y 10, y 14% entre más de 10 y 25. Hasta el 31 de
              diciembre de 2026 siguen las tarifas anteriores. Los regímenes especiales y de
              excepción tienen un incremento propio desde 2027. El sistema de salud de las
              Fuerzas Militares y de la Policía sigue la Ley 352 de 1997 y sus normas.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo 4 remite la exoneración del empleador al artículo 114-1: hasta 3
              SMMLV no cotiza salud por ese trabajador y, por encima, cotiza solo sobre el
              exceso a la tarifa marginal de 15%. El aumento de esta página es el descuento
              del trabajador. El costo del empleador está en la guía de parafiscales.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla del trabajador dependiente</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Salario</th>
                    <th className="px-4 py-3">Hoy</th>
                    <th className="px-4 py-3">Desde 2027</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['1 SMMLV', '4%', '4%'],
                    ['Más de 1 y hasta 3 SMMLV', '4%', '4%'],
                    ['Más de 3 y hasta 4 SMMLV', '4%', '4,5%'],
                    ['Más de 4 y hasta 10 SMMLV', '4%', '5,5%'],
                    ['Más de 10 y hasta 20 SMMLV', '4%', '6%'],
                    ['Más de 20 y hasta 25 SMMLV', '4%', '6,5%'],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium">{row[0]}</td>
                      <td className="px-4 py-2.5">{row[1]}</td>
                      <td className="px-4 py-2.5">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              Con el SMMLV 2027 de {formatPesos(SMMLV_2027)}, 3 salarios mínimos son{' '}
              {formatPesos(tres)}. Quien gana exactamente eso sigue en 4%:{' '}
              {salud(tres, 0.04)}. Quien gana 4 salarios mínimos, {formatPesos(cuatro)}, pasa a
              4,5%: {salud(cuatro, 0.045)}. El 4,5% se calcula sobre todo ese salario, no solo
              sobre el exceso.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla del independiente</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Ingreso base de cotización</th>
                    <th className="px-4 py-3">Hoy</th>
                    <th className="px-4 py-3">Desde 2027</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Hasta 3 SMMLV', '12,5%', '12,5%'],
                    ['Más de 3 y hasta 4 SMMLV', '12,5%', '13%'],
                    ['Más de 4 y hasta 10 SMMLV', '12,5%', '13,5%'],
                    ['Más de 10 y hasta 25 SMMLV', '12,5%', '14%'],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium">{row[0]}</td>
                      <td className="px-4 py-2.5">{row[1]}</td>
                      <td className="px-4 py-2.5">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              El ingreso base del independiente se calcula con las reglas vigentes. En el caso
              general, esa base es el 40% de los ingresos del contrato, con el piso y el techo
              de cotización.
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no cambia en esta tabla</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>La pensión del trabajador sigue en 4%.</li>
              <li>El tope de cotización sigue en 25 SMMLV.</li>
              <li>
                El sistema de salud de las Fuerzas Militares y de la Policía no recibe el
                aumento de los regímenes especiales.
              </li>
              <li>
                Desde el 1 de abril de 2027, algunos contratantes deberán retener y girar la
                seguridad social del contratista. Esa regla espera reglamentación.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Relación con la nómina del empleador</h2>
            <p className="mt-3 text-base text-slate-600">
              El aumento de esta página es el descuento del trabajador. El costo del empleador
              por salud, SENA e ICBF cambia aparte, con la exoneración de hasta 3 SMMLV. Esa
              cuenta está en{' '}
              <a
                href="/exoneracion-parafiscales"
                className="font-medium text-brand-700 hover:underline"
              >
                parafiscales 2027
              </a>
              . El neto del mínimo está en{' '}
              <a
                href="/salario-minimo-2027-neto"
                className="font-medium text-brand-700 hover:underline"
              >
                salario mínimo 2027 neto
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
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 25, que modifica el artículo 204
          de la Ley 100 de 1993. SMMLV 2027: Decreto 1985 de 2026.
        </p>
      }
    />
  );
}
