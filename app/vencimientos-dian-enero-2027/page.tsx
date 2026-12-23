import type { Metadata } from 'next';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/vencimientos-dian-enero-2027';
const PAGE_TITLE = 'Vencimientos DIAN enero 2027 por NIT';
const PAGE_DESCRIPTION =
  'Vencimientos DIAN de enero 2027: retención de diciembre, IVA, INC y SIMPLE del 13 al 26 de enero según el último dígito del NIT. Tabla oficial y obligaciones del 18 de enero.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'vencimientos dian enero 2027',
    'vencimientos dian enero',
    'retención diciembre 2026 fecha',
    'iva noviembre diciembre 2026 vencimiento',
    'calendario dian enero 2027',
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

const DIGITOS = [
  ['1', '13 de enero'],
  ['2', '14 de enero'],
  ['3', '15 de enero'],
  ['4', '18 de enero'],
  ['5', '19 de enero'],
  ['6', '20 de enero'],
  ['7', '21 de enero'],
  ['8', '22 de enero'],
  ['9', '25 de enero'],
  ['0', '26 de enero'],
] as const;

const FIJAS = [
  'Presencia económica significativa (PES), formulario 115, bimestre noviembre-diciembre',
  'Impuesto nacional a la gasolina y al ACPM, diciembre 2026',
  'Impuesto nacional al carbono, bimestre noviembre-diciembre',
  'IVA de prestadores de servicios desde el exterior, bimestre noviembre-diciembre',
  'Bebidas azucaradas y alimentos ultraprocesados, bimestre noviembre-diciembre',
] as const;

const FAQ = [
  {
    q: '¿El último dígito del NIT incluye el dígito de verificación?',
    a: 'No. Se usa el último dígito del NIT sin el dígito de verificación. En 900.123.456-8, el dígito para el plazo es 6.',
  },
  {
    q: '¿Estas fechas ya son oficiales?',
    a: 'Sí para enero de 2027. La DIAN las publicó en su página de vencimientos de ese mes y el calendario tributario 2026 ya incluye el cierre de diciembre con vencimiento en enero de 2027.',
  },
  {
    q: '¿Ya salió el calendario tributario 2027 completo?',
    a: 'Al 22 de diciembre de 2026 la DIAN sigue ofreciendo el calendario 2026 y las páginas mensuales. Enero de 2027 sí tiene fechas publicadas. El resto del año 2027 se confirma cuando salga el calendario anual.',
  },
  {
    q: '¿El formulario 300 se presenta en estas fechas?',
    a: 'Sí. El IVA de noviembre-diciembre de 2026, o del cuatrimestre septiembre-diciembre, vence en enero de 2027 según el último dígito del NIT. El Excel sirve para liquidar; la declaración se presenta en la DIAN.',
  },
];

export default function VencimientosDianEnero2027Page() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Vencimientos enero 2027"
      eyebrow="DIAN · enero 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          En enero de 2027 se cierra diciembre de 2026. La fecha depende del último dígito del
          NIT, sin el dígito de verificación. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            Retención de diciembre, IVA, impuesto al consumo y anticipo SIMPLE vencen entre el{' '}
            <strong>13 y el 26 de enero de 2027</strong>. Si tu NIT termina en 1, el plazo es el
            13; si termina en 0, el 26.
          </p>
          <p>
            Otras obligaciones de enero, como gasolina, carbono o IVA de servicios del exterior,
            vencen el <strong>18 de enero de 2027</strong> para todos los NIT.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla por último dígito del NIT</h2>
            <p className="mt-3 text-base text-slate-600">
              Estas fechas aplican a la declaración y pago de retención en la fuente de diciembre
              de 2026, IVA bimestral noviembre-diciembre, IVA cuatrimestral septiembre-diciembre,
              impuesto nacional al consumo y anticipo bimestral del régimen SIMPLE (formulario
              2593).
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Último dígito</th>
                    <th className="px-4 py-3">Vence</th>
                  </tr>
                </thead>
                <tbody>
                  {DIGITOS.map(([digito, fecha]) => (
                    <tr key={digito} className="border-t border-slate-100">
                      <td className="px-4 py-2.5 font-medium">{digito}</td>
                      <td className="px-4 py-2.5">{fecha} de 2027</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Fuente: página DIAN de vencimientos de enero de 2027 y calendario tributario DIAN
              2026, que ya incluye el cierre de diciembre.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué se declara en esas fechas</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong className="text-slate-800">Retención en la fuente:</strong> agentes de
                retención y autorretenedores, periodo diciembre de 2026.
              </li>
              <li>
                <strong className="text-slate-800">IVA bimestral:</strong> responsables del
                bimestre noviembre-diciembre de 2026.
              </li>
              <li>
                <strong className="text-slate-800">IVA cuatrimestral:</strong> responsables con
                ingresos brutos a 31 de diciembre de 2025 inferiores a 92.000 UVT, cuatrimestre
                septiembre-diciembre.
              </li>
              <li>
                <strong className="text-slate-800">Impuesto nacional al consumo:</strong> mismas
                fechas del IVA bimestral, bimestre noviembre-diciembre.
              </li>
              <li>
                <strong className="text-slate-800">Régimen SIMPLE:</strong> anticipo del bimestre
                noviembre-diciembre en el formulario 2593.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Obligaciones que vencen el 18 de enero</h2>
            <p className="mt-3 text-base text-slate-600">
              Estas fechas no dependen del NIT. El plazo es el 18 de enero de 2027.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              {FIJAS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo usar la fecha</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Toma el NIT sin puntos y sin el dígito de verificación.</li>
              <li>Mira el último dígito y ubícalo en la tabla.</li>
              <li>Presenta y paga en los servicios de la DIAN. Un Excel de apoyo no reemplaza la declaración.</li>
              <li>
                Si quieres ver solo las obligaciones de tu RUT, usa el{' '}
                <a
                  href="/herramientas/calendario-tributario"
                  className="font-medium text-brand-700 hover:underline"
                >
                  calendario tributario por NIT
                </a>
                . Esa herramienta ya incluye el cierre de diciembre con vencimiento en enero de
                2027.
              </li>
            </ol>
            <p className="mt-4 text-base text-slate-600">
              Para liquidar el IVA, revisa la guía del{' '}
              <a
                href="/como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso"
                className="font-medium text-brand-700 hover:underline"
              >
                formulario 300
              </a>
              . Para la retención de diciembre, la del{' '}
              <a
                href="/como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian"
                className="font-medium text-brand-700 hover:underline"
              >
                formulario 350
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que esta tabla no cubre</h2>
            <p className="mt-3 text-base text-slate-600">
              No incluye ICA municipal, renta de personas naturales ni la nómina electrónica. La
              nómina de diciembre de 2026 tiene su propio plazo de transmisión:{' '}
              <a
                href="/nomina-electronica-plazos"
                className="font-medium text-brand-700 hover:underline"
              >
                plazos de nómina electrónica
              </a>
              .
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Confirma cualquier comunicado posterior en{' '}
          <a
            href="https://www.dian.gov.co/Paginas/Vencimientos-tributarios-enero-2027.aspx"
            className="font-medium text-brand-700 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            vencimientos DIAN de enero 2027
          </a>
          . Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
