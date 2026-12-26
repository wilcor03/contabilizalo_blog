import type { Metadata } from 'next';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/formulario-220-certificado-ingresos-retenciones';
const PAGE_TITLE = 'Formulario 220: certificado de ingresos y retenciones';
const PAGE_DESCRIPTION =
  'Formulario 220 DIAN: certificado de ingresos y retenciones por rentas de trabajo. Quién lo entrega, plazo del 31 de marzo de 2027 para el año gravable 2026 y diferencia con el certificado del artículo 381.';

const PDF_220 =
  'https://www.dian.gov.co/atencionciudadano/formulariosinstructivos/Formularios/2026/Formulario_220_2026.pdf';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'formulario 220',
    'formulario 220 dian 2026',
    'formulario 220 certificado de ingresos y retenciones',
    'certificado de ingresos y retenciones',
    'formulario 220 dian',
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
    q: '¿Quién entrega el formulario 220?',
    a: 'El empleador o quien paga salarios o pensiones. Es el certificado de ingresos y retenciones por rentas de trabajo y de pensiones.',
  },
  {
    q: '¿Hasta cuándo se entrega el formulario 220 del año gravable 2026?',
    a: 'A más tardar el último día hábil de marzo del año siguiente. Para el año gravable 2026, ese día es el miércoles 31 de marzo de 2027.',
  },
  {
    q: '¿Puedo usar un Excel en lugar del formulario 220?',
    a: 'El empleador puede expedirlo por computador si conserva el diseño y el contenido del formulario prescrito. Un Excel genérico de certificado de retención no reemplaza el formulario 220.',
  },
  {
    q: '¿El formulario 220 es lo mismo que el certificado de retención a proveedores?',
    a: 'No. El 220 es para rentas de trabajo y pensiones, artículo 378. Los pagos distintos a la relación laboral, como honorarios, usan el certificado del artículo 381.',
  },
];

export default function Formulario220Page() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Formulario 220"
      eyebrow="Certificado laboral · año gravable 2026"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          El trabajador lo pide para revisar lo que le pagaron y lo que le retuvieron. El
          empleador lo expide cada año. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            El <strong>formulario 220</strong> es el certificado de ingresos y retenciones por
            rentas de trabajo y de pensiones. Lo entrega el agente retenedor a más tardar el{' '}
            <strong>último día hábil de marzo</strong> del año siguiente.
          </p>
          <p>
            Para el año gravable <strong>2026</strong>, ese plazo es el{' '}
            <strong>31 de marzo de 2027</strong>. El diseño vigente es el de la Resolución DIAN
            000022 de 2024, para los años gravables 2023 y siguientes.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Para qué sirve</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>Muestra los pagos laborales o pensionales del año y la retención practicada.</li>
              <li>
                El trabajador lo usa al preparar su declaración de renta, si está obligado a
                declarar.
              </li>
              <li>
                En los casos que permite la norma, el certificado puede sustituir la declaración
                del trabajador. Esa sustitución tiene condiciones; no aplica a todo el mundo.
              </li>
            </ul>
            <p className="mt-4">
              <a
                href={PDF_220}
                className="btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir el formulario 220 en la DIAN
              </a>
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Plazo y norma</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Dato</th>
                    <th className="px-4 py-3">Regla</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Quién lo expide</td>
                    <td className="px-4 py-2.5">Empleador o pagador de la pensión</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Plazo</td>
                    <td className="px-4 py-2.5">Último día hábil de marzo del año siguiente</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Año gravable 2026</td>
                    <td className="px-4 py-2.5">31 de marzo de 2027</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Norma</td>
                    <td className="px-4 py-2.5">
                      Artículo 378 del Estatuto Tributario y artículo 1.6.1.13.2.40 del Decreto
                      1625 de 2016
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué revisar en el certificado</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Año gravable, datos del retenedor y del trabajador.</li>
              <li>Periodo certificado y fecha de expedición.</li>
              <li>Pagos por salarios y demás ingresos laborales que el formulario pide discriminar.</li>
              <li>Retención en la fuente practicada durante el año.</li>
              <li>Que el diseño corresponda al formulario prescrito, si se expide por computador.</li>
            </ol>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Diferencia con el certificado del artículo 381</h2>
            <p className="mt-3 text-base text-slate-600">
              Si te retuvieron por honorarios, servicios, compras o arrendamientos, el
              certificado es el del artículo 381, no el formulario 220. Contabilizalo tiene un
              formato de apoyo para ese certificado. Ese Excel no es el formulario 220.
            </p>
            <p className="mt-3 text-base text-slate-600">
              <a
                href="/formato-certificado-retencion-en-la-fuente-excel"
                className="font-medium text-brand-700 hover:underline"
              >
                Formato de certificado de retención en Excel
              </a>
              {' · '}
              <a
                href="/que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato"
                className="font-medium text-brand-700 hover:underline"
              >
                Qué es un certificado de retención
              </a>
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Relación con la declaración de renta</h2>
            <p className="mt-3 text-base text-slate-600">
              Tener formulario 220 no significa, por sí solo, que debas declarar. La obligación
              depende de los topes del año gravable. Hoy la regla vigente sigue en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              . En 2027 se declara el año gravable 2026. El umbral nuevo de la Ley 2646 es para
              el año gravable 2027. El estado está en{' '}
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
          Guía de consulta. El PDF oficial está en el sitio de la DIAN. Revisión:{' '}
          {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
