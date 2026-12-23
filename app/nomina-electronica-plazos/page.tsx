import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/nomina-electronica-plazos';
const PAGE_TITLE = 'Plazos de nómina electrónica DIAN';
const PAGE_DESCRIPTION =
  'Plazo de nómina electrónica DIAN: diez primeros días del mes siguiente. La de diciembre 2026 se transmite hasta el 18 de enero de 2027. Un documento por trabajador y por mes.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'nomina electronica plazos',
    'nómina electrónica dian plazos',
    'plazo nomina electronica diciembre',
    'nomina electronica enero 2027',
    'documento soporte de pago de nómina',
  ],
  alternates: { canonical: `${getSiteUrl()}${PATH}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}${PATH}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

const FAQ = [
  {
    q: '¿Hasta cuándo se transmite la nómina electrónica de diciembre de 2026?',
    a: 'Contando los diez primeros días hábiles de enero de 2027, y descontando el 1 y el 11 de enero, el plazo llega al lunes 18 de enero de 2027.',
  },
  {
    q: '¿Los diez días son hábiles o calendario?',
    a: 'La resolución dice diez primeros días y no aclara si son hábiles. La DIAN, en el Oficio 901476 de 2022, indicó que se entienden hábiles. Quien quiera margen puede transmitir antes de esa fecha.',
  },
  {
    q: '¿Si pago quincenal debo transmitir dos veces?',
    a: 'No. El documento de cada trabajador es mensual. Se acumulan los pagos del mes en un solo documento por persona.',
  },
  {
    q: '¿El Excel de nómina transmite a la DIAN?',
    a: 'No. El formato de nómina de Contabilizalo ayuda a liquidar. La transmisión se hace con el software o proveedor habilitado, en ambiente de producción.',
  },
];

export default function NominaElectronicaPlazosPage() {
  const nomina = resolveCatalogDownloads(['nomina']);

  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Nómina electrónica"
      eyebrow="DIAN · plazo mensual"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          El documento soporte de pago de nómina electrónica se transmite cada mes. El plazo no
          depende del último dígito del NIT. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            La nómina de un mes se transmite dentro de los <strong>diez primeros días del mes
            siguiente</strong> al pago o abono en cuenta. La DIAN ha tratado esos días como
            hábiles.
          </p>
          <p>
            La nómina de <strong>diciembre de 2026</strong> vence el{' '}
            <strong>lunes 18 de enero de 2027</strong>, porque el 1 y el 11 de enero son festivos.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Plazo de la nómina de diciembre</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Nómina</th>
                    <th className="px-4 py-3">Se transmite en</th>
                    <th className="px-4 py-3">Décimo día hábil</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Diciembre 2026</td>
                    <td className="px-4 py-2.5">Enero 2027</td>
                    <td className="px-4 py-2.5 font-semibold">Lunes 18 de enero de 2027</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              Cuenta: viernes 1 de enero y lunes 11 de enero no suman. Los diez días hábiles
              quedan el 4, 5, 6, 7, 8, 12, 13, 14, 15 y 18 de enero. El 6 de enero de 2027 cae
              miércoles; el festivo de Reyes se traslada al lunes 11.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué dice la norma</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Resolución DIAN 000227 de 2025, artículo 1.5.3.4.1.1: transmisión dentro de los
                diez primeros días del mes siguiente al pago o abono.
              </li>
              <li>
                Oficio DIAN 901476 de 2022: como la norma no dice la calidad de los días, se
                entienden hábiles según el artículo 62 de la Ley 4 de 1913.
              </li>
              <li>
                Concepto DIAN 10193 de 2026: cuenta la transmisión en ambiente de producción. El
                ambiente de habilitación no reemplaza esa transmisión.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Un documento por trabajador y por mes</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Genera un documento por cada trabajador o pensionado a cargo.</li>
              <li>
                Aunque pagues por quincena o semana, acumula devengados, deducciones y neto del
                mes en un solo documento.
              </li>
              <li>Transmite en producción dentro del plazo.</li>
              <li>
                Si hay un error después, la nota de ajuste tiene su propio plazo: los diez
                primeros días del mes siguiente a aquel en que conoces el error, según el mismo
                oficio de 2022.
              </li>
            </ol>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Nómina en Excel y transmisión</h2>
            <p className="mt-3 text-base text-slate-600">
              El formato de nómina sirve para liquidar salario, aportes y provisiones. No genera
              el XML ni lo envía a la DIAN. La transmisión la hace el obligado con su software o
              proveedor tecnológico.
            </p>
            <CatalogDownloadCta
              items={nomina}
              heading="Formato de nómina en Excel"
              lead="Apoyo para liquidar. No transmite la nómina electrónica."
              className="mt-4"
            />
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">No confundir con el calendario de impuestos</h2>
            <p className="mt-3 text-base text-slate-600">
              La retención de diciembre y el IVA de noviembre-diciembre vencen en enero según el
              NIT. Ese calendario está en{' '}
              <a
                href="/vencimientos-dian-enero-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                vencimientos DIAN de enero 2027
              </a>
              . La nómina electrónica no usa esa tabla de dígitos.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. La fecha del 18 de enero sale de contar días hábiles con el criterio
          del Oficio 901476 de 2022. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
