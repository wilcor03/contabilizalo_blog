import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/seguridad-social-contratistas';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Seguridad social de contratistas 2027: desde abril';
const PAGE_DESCRIPTION =
  'Seguridad social de contratistas 2027: desde el 1 de abril el contratante retiene y gira los aportes. Aplica a contratos vigentes.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'seguridad social contratistas 2027',
    'contratante retiene aportes',
    'pila contratistas abril 2027',
    'prestacion de servicios seguridad social',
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
    q: '¿Desde cuándo la empresa retiene la seguridad social del contratista?',
    a: 'Desde el 1 de abril de 2027. El Gobierno debe reglamentar el mecanismo antes de esa fecha.',
  },
  {
    q: '¿Aplica a un contrato firmado antes?',
    a: 'Sí. Aplica a los contratos de prestación de servicios vigentes el 1 de abril de 2027, sobre los pagos que se hagan desde esa fecha. No hace falta modificar el contrato.',
  },
  {
    q: '¿Eso convierte el contrato en laboral?',
    a: 'No. La retención y el giro no crean relación laboral ni cambian la naturaleza del contrato de prestación de servicios.',
  },
  {
    q: '¿Ya se puede liquidar la PILA con esta guía?',
    a: 'No. El procedimiento de la PILA, los plazos y los ajustes de los operadores esperan el reglamento.',
  },
];

export default function SeguridadSocialContratistasPage() {
  const downloads = resolveCatalogDownloads(['contratistas-seguridad']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Contratistas"
      eyebrow="Laboral · desde el 1 de abril de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Hasta marzo de 2027 el contratista sigue pagando su planilla. Desde abril, la
          empresa retiene y gira.
        </p>
      }
      answer={
        <>
          <p>
            Desde el <strong>1 de abril de 2027</strong>, el contratante retiene de los
            honorarios los aportes a cargo del contratista y los gira por la PILA. También
            paga el porcentaje que le corresponda.
          </p>
          <p>
            La regla aplica a contratos vigentes. El instructivo operativo de la PILA todavía
            no está publicado.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 161 de la Ley 2646 de 2026 desarrolla el artículo 21 de la Ley 2381
              de 2024, en lo relativo a los contratistas de prestación de servicios. Desde el
              1 de abril de 2027, el contratante responde por las cotizaciones del contratista
              persona natural a salud, al sistema de vejez, invalidez y muerte, incluido el
              Fondo de Solidaridad Pensional cuando haya lugar, y a riesgos laborales.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La obligación recae en contratantes públicos, privados o mixtos que sean
              personas jurídicas, en patrimonios autónomos, consorcios, uniones temporales y
              en personas naturales obligadas a llevar contabilidad. La persona natural no
              obligada a llevar contabilidad puede aplicar el mecanismo si el contratista lo
              pide.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Antes de cada pago, el contratista entrega el borrador o la planilla del
              periodo. El contratante verifica la base y las tarifas, descuenta lo que está a
              cargo del contratista y lo gira por la PILA a nombre de él. Responde por la
              cotización completa aunque no haya descontado. Si los riesgos laborales están a
              su cargo, los paga y no los descuenta.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El parágrafo 3 aplica la regla a los contratos firmados antes del 1 de abril de
              2027 que sigan vigentes, sobre los pagos desde esa fecha, sin modificar el
              contrato. El numeral 7 dice:{' '}
              <em className="italic">
                «La retención y el giro previstos en este artículo no configuran relación
                laboral ni modifican la naturaleza del contrato de prestación de servicios»
              </em>
              . El parágrafo 5 ordena al Gobierno reglamentar el mecanismo dentro de los tres
              meses siguientes a la promulgación y, en todo caso, antes del 1 de abril de
              2027. La UGPP fiscaliza a los contratantes.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo de un mes</h2>
            <p className="mt-3 text-base text-slate-600">
              Marcela cobra $4.000.000 de honorarios en abril de 2027. Antes del pago, ella
              entrega el borrador de la planilla del periodo. La empresa revisa la base y las
              tarifas.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La empresa descuenta los aportes que le corresponden a Marcela y gira la
              planilla a nombre de ella. Marcela recibe los $4.000.000 menos ese descuento y
              menos la retención en la fuente, si la hay.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El valor exacto del descuento sale de la planilla de ese mes. Esta guía no lo
              liquida, porque el reglamento de la PILA todavía tiene que fijar el
              procedimiento.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A una empresa que paga honorarios en marzo de 2027 todavía no le aplica esta
              retención. Ese pago sigue la regla anterior.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Antes y después</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Momento</th>
                    <th className="px-4 py-3">Quién gira la planilla</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Hasta el 31 de marzo de 2027</td>
                    <td className="px-4 py-2.5">El contratista, con la regla actual</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Desde el 1 de abril de 2027</td>
                    <td className="px-4 py-2.5">El contratante retiene y gira</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Quién queda obligado</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Contratantes públicos, privados o mixtos que sean personas jurídicas.</li>
              <li>Patrimonios autónomos, consorcios y uniones temporales.</li>
              <li>Personas naturales obligadas a llevar contabilidad.</li>
              <li>
                La persona natural que no está obligada a llevar contabilidad puede aplicar
                el mecanismo si el contratista lo pide.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no cambia</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>El contrato sigue siendo de prestación de servicios.</li>
              <li>Si hay varios contratos, cada contratante retiene sobre la base de su contrato.</li>
              <li>Si los riesgos laborales están a cargo del contratante, él los paga y no los descuenta.</li>
              <li>La empresa responde por lo que debió retener, aunque no lo haya descontado.</li>
              <li>Desde esa fecha no puede exigir el pago previo de la planilla como condición para pagar.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Las tarifas de salud de 2027 están en{' '}
              <a
                href="/aportes-salud-trabajador"
                className="font-medium text-brand-700 hover:underline"
              >
                aportes a salud
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Lista antes de cada pago</h2>
          <p className="mt-3 text-base text-slate-600">
            La lista dice qué pedir y qué girar. Está marcada como provisional hasta el
            reglamento de la PILA. No liquida la planilla.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la lista del contratante"
            lead="Provisional. No reemplaza la PILA."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 161. El reglamento de la PILA
          está pendiente. No es asesoría.
        </p>
      }
    />
  );
}
