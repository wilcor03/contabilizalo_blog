import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { SMMLV_2027, formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/exoneracion-parafiscales';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Exoneración de parafiscales 2027: hasta 3 salarios mínimos';
const PAGE_DESCRIPTION =
  'Desde el 1 de enero de 2027 la exoneración de salud del empleador, SENA e ICBF cubre hasta 3 SMMLV. Por encima, se aporta solo sobre el exceso.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'exoneración parafiscales 2027',
    'artículo 114-1 2027',
    'parafiscales 3 salarios mínimos',
    'aportes sena icbf 2027',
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
    q: '¿Desde cuándo la exoneración de parafiscales es hasta 3 salarios mínimos?',
    a: 'Desde el 1 de enero de 2027. Hasta el 31 de diciembre de 2026 sigue la regla de menos de 10 SMMLV.',
  },
  {
    q: '¿Si el trabajador gana más de 3 mínimos se paga el aporte completo?',
    a: 'No. El empleador beneficiario paga salud, SENA e ICBF solo sobre la parte de la base que pasa de 3 SMMLV. Las tarifas sobre ese exceso son 15%, 5% y 3%.',
  },
  {
    q: '¿La caja de compensación entra en la exoneración?',
    a: 'No. La caja del 4% se sigue pagando. La exoneración cubre SENA, ICBF y la salud a cargo del empleador.',
  },
  {
    q: '¿Toda empresa queda exonerada hasta 3 mínimos?',
    a: 'No. La regla cubre a sociedades y personas jurídicas declarantes de renta, y a personas naturales que empleen de 2 a 5 trabajadores. Una persona natural que emplea menos de 2 o más de 5 trabajadores no tiene esta exoneración.',
  },
];

export default function ExoneracionParafiscalesPage() {
  const tres = SMMLV_2027 * 3;
  const cinco = SMMLV_2027 * 5;
  const exceso = cinco - tres;
  const salud = Math.round(exceso * 0.15);
  const icbf = Math.round(exceso * 0.05);
  const sena = Math.round(exceso * 0.03);
  const caja = Math.round(cinco * 0.04);

  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Exoneración de parafiscales"
      eyebrow="Nómina · desde el 1 de enero de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          El cambio no es solo bajar el tope. Por encima de 3 salarios mínimos, el aporte del
          empleador se calcula sobre el exceso y con tarifas distintas.
        </p>
      }
      answer={
        <>
          <p>
            Desde el <strong>1 de enero de 2027</strong>, el empleador beneficiario no paga
            salud a su cargo, SENA ni ICBF por trabajadores que ganen hasta{' '}
            <strong>3 SMMLV</strong>.
          </p>
          <p>
            Si el trabajador gana más, esos tres aportes se calculan{' '}
            <strong>solo sobre lo que pase de 3 SMMLV</strong>: salud 15%, ICBF 5% y SENA 3%.
            La caja del 4% se paga sobre la base completa.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 23 de la Ley 2646 de 2026 reemplaza el artículo 114-1 del Estatuto
              Tributario. Desde el 1 de enero de 2027, el artículo dice que quedan exoneradas
              las sociedades y personas jurídicas declarantes de renta,{' '}
              <em className="italic">
                «correspondientes a los trabajadores que devenguen, individualmente
                considerados, hasta tres (3) salarios mínimos legales mensuales vigentes»
              </em>
              . La exoneración cubre SENA, ICBF y la cotización a salud a cargo del empleador.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Si el trabajador gana más de 3 SMMLV, esos tres aportes se liquidan solo sobre
              el exceso, con tarifas marginales: salud 15%, ICBF 5% y SENA 3%. Esas tarifas
              reemplazan, para estos empleadores, las del artículo 204 de la Ley 100 de 1993 y
              las normas de parafiscales que cita el mismo artículo. La base de cada aporte
              sigue las reglas propias de ese aporte, incluidos sus topes.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La persona natural empleadora tiene la exoneración si emplea de 2 a 5
              trabajadores. Si emplea menos de 2 o más de 5, no la tiene. Las cooperativas del
              artículo 19-4 conservan el beneficio. Las entidades del régimen tributario
              especial que deban calificarse siguen obligadas a los aportes.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El aporte a caja de compensación no entra en esta exoneración: el artículo 114-1
              nombra salud, SENA e ICBF. Hasta el 31 de diciembre de 2026 sigue la
              exoneración anterior. El artículo 25 de la misma ley ajusta el parágrafo 4 del
              artículo 204 de la Ley 100 para que la salud del empleador coincida con esta
              regla.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Antes y después</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Caso</th>
                    <th className="px-4 py-3">Hasta 2026</th>
                    <th className="px-4 py-3">Desde 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Tope de la exoneración</td>
                    <td className="px-4 py-2.5">Menos de 10 SMMLV</td>
                    <td className="px-4 py-2.5">Hasta 3 SMMLV</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Salario mínimo</td>
                    <td className="px-4 py-2.5">Exonerado, si el empleador cumple</td>
                    <td className="px-4 py-2.5">Sigue exonerado: está bajo 3 SMMLV</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más del tope</td>
                    <td className="px-4 py-2.5">Desde 10 SMMLV, tarifas plenas sobre toda la base</td>
                    <td className="px-4 py-2.5">Sobre el exceso de 3 SMMLV, tarifas marginales</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Caja de compensación</td>
                    <td className="px-4 py-2.5">4%</td>
                    <td className="px-4 py-2.5">4%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tarifas sobre el exceso</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Salud del empleador: 15% del exceso sobre 3 SMMLV.</li>
              <li>ICBF: 5% del exceso.</li>
              <li>SENA: 3% del exceso.</li>
              <li>Suma de esas tres tarifas marginales: 23% del exceso.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Esas tarifas reemplazan, para el empleador beneficiario, las tarifas plenas de
              salud 8,5%, ICBF 3% y SENA 2%. No se aplican sobre todo el salario.
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo con 5 salarios mínimos</h2>
            <p className="mt-3 text-base text-slate-600">
              SMMLV 2027: {formatPesos(SMMLV_2027)}. Tres mínimos: {formatPesos(tres)}. Un
              trabajador con base de 5 mínimos, {formatPesos(cinco)}, deja un exceso de{' '}
              {formatPesos(exceso)}.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Salud del empleador: {formatPesos(salud)}.</li>
              <li>ICBF: {formatPesos(icbf)}.</li>
              <li>SENA: {formatPesos(sena)}.</li>
              <li>Caja, sobre los 5 mínimos: {formatPesos(caja)}.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Hoy, si ese salario está bajo 10 mínimos y el empleador cumple el artículo 114-1,
              salud del empleador, SENA e ICBF pueden estar en cero. Desde 2027 ese mismo
              salario ya genera aporte sobre el exceso.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quién tiene la exoneración</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Sociedades y personas jurídicas declarantes de renta.</li>
              <li>Personas naturales que empleen de 2 a 5 trabajadores.</li>
              <li>
                Las cooperativas del artículo 19-4 conservan la exoneración. Las entidades del
                régimen tributario especial que deban calificarse no la tienen.
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              El aporte del trabajador a salud es otra cuenta:{' '}
              <a href="/aportes-salud-trabajador" className="font-medium text-brand-700 hover:underline">
                aportes a salud 2027
              </a>
              . La explicación general de caja, SENA e ICBF sigue en{' '}
              <a
                href="/quienes-deben-pagar-los-aportes-parafiscales"
                className="font-medium text-brand-700 hover:underline"
              >
                aportes parafiscales
              </a>
              . El costo de un empleado al mínimo está en{' '}
              <a
                href="/costo-empleado-salario-minimo-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                costo empleado 2027
              </a>
              .
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 23, que modifica el artículo
          114-1 del Estatuto Tributario, y artículo 25. SMMLV 2027: Decreto 1985 de 2026.
        </p>
      }
    />
  );
}
