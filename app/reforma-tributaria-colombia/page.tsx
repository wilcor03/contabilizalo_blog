import type { Metadata } from 'next';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/reforma-tributaria-colombia';
const PAGE_TITLE = 'Reforma tributaria 2026: qué aprobó el Congreso';
const PAGE_DESCRIPTION =
  'La reforma tributaria 2026, Ley de Rescate Económico, fue aprobada por el Congreso el 21 de diciembre. Al 22 de diciembre falta la sanción. Qué está aprobado y qué sigue vigente hoy.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'reforma tributaria 2026',
    'reforma tributaria 2026 que se aprobo',
    'ley de rescate economico',
    'reforma tributaria 2026 aprobada',
    'reforma tributaria 2026 colombia',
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
    q: '¿La reforma tributaria 2026 ya es ley?',
    a: 'No. Al 22 de diciembre de 2026 el Congreso aprobó el texto conciliado y el proyecto está en sanción presidencial. Falta la firma y la publicación en el Diario Oficial.',
  },
  {
    q: '¿Qué proyecto es?',
    a: 'Es el Proyecto de Ley 477 de 2026 Cámara y 328 de 2026 Senado, llamado Ley de Rescate Económico. Tiene 166 artículos en el texto que pasó a sanción.',
  },
  {
    q: '¿Ya cambió el tope de 1.400 UVT para declarar renta?',
    a: 'No. Mientras la ley no se sancione y publique, sigue vigente la regla actual. El texto aprobado bajaría el umbral de ingresos a 1.040 UVT, con otras condiciones, y eso todavía no rige.',
  },
  {
    q: '¿Shein y Temu ya cobran el IVA de la reforma?',
    a: 'La reforma todavía no es ley. Hoy el IVA de un envío depende de la regla vigente del artículo 428. Esa explicación está en la guía de IVA en compras internacionales.',
  },
];

export default function ReformaTributariaColombiaPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Reforma tributaria 2026"
      eyebrow="Estado · 22 de diciembre de 2026"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          Esta página separa lo que el Congreso aprobó de lo que ya obliga. Si la ley se
          sanciona, el texto del Diario Oficial reemplaza este estado. Revisión:{' '}
          {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            <strong>Todavía no es ley.</strong> El 21 de diciembre de 2026 Cámara y Senado
            aprobaron la conciliación de la Ley de Rescate Económico. Al 22 de diciembre falta
            la sanción del presidente y la publicación oficial.
          </p>
          <p>
            Hasta ese momento siguen vigentes las reglas actuales: por ejemplo, el tope de{' '}
            <strong>1.400 UVT</strong> para varios casos de declaración de renta de personas
            naturales.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">En qué va el trámite</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>El Congreso aprobó el informe de conciliación el 21 de diciembre de 2026.</li>
              <li>
                El proyecto, de más de 50 artículos, puede ser sancionado u objetado. El plazo
                constitucional de sanción para ese tamaño es de hasta 20 días.
              </li>
              <li>Si se sanciona, recibe número de ley y se publica en el Diario Oficial.</li>
              <li>Cada medida rige en la fecha que fije el texto sancionado, no antes.</li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué aprobó el Congreso y todavía no rige</h2>
            <p className="mt-3 text-base text-slate-600">
              Estos puntos salen del texto conciliado del 21 de diciembre y de los resúmenes
              que lo contrastan. Todos quedan sujetos al texto que se sancione.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Tema</th>
                    <th className="px-4 py-3">Hoy</th>
                    <th className="px-4 py-3">Texto aprobado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Declarar renta, ingresos</td>
                    <td className="px-4 py-2.5">1.400 UVT en la regla vigente</td>
                    <td className="px-4 py-2.5">
                      1.040 UVT, y además renta líquida de hasta 720 UVT y patrimonio de hasta
                      4.500 UVT para no declarar, si no se es responsable de IVA
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Retención laboral</td>
                    <td className="px-4 py-2.5">Tabla vigente del artículo 383</td>
                    <td className="px-4 py-2.5">El primer tramo gravado empezaría en 65 UVT al mes</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Exoneración de aportes</td>
                    <td className="px-4 py-2.5">Menos de 10 SMMLV, regla vigente</td>
                    <td className="px-4 py-2.5">Exoneración hasta 3 SMMLV desde el 1 de enero de 2027, si la ley rige</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">IVA de envíos hasta USD 200</td>
                    <td className="px-4 py-2.5">Exclusión solo si un tratado obliga a no cobrarlo</td>
                    <td className="px-4 py-2.5">Se derogaría el literal j) del artículo 428 desde el 1 de enero de 2027</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              El valor en pesos de un tope en UVT del año gravable 2027 depende de la UVT 2027.
              Esa UVT sigue en proyecto. No uses una conversión de prensa como cifra oficial.
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué puedes hacer mientras tanto</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Para la declaración que se presenta con la regla actual, usa{' '}
                <a
                  href="/quien-declara-renta-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  quién declara renta
                </a>
                .
              </li>
              <li>
                Para la tabla de retención vigente, usa la{' '}
                <a
                  href="/tabla-retencion-en-la-fuente-excel"
                  className="font-medium text-brand-700 hover:underline"
                >
                  tabla de retención en Excel
                </a>
                . La tabla 2027 espera la norma y la UVT definitiva.
              </li>
              <li>
                Para compras en Shein, Temu u otras tiendas, lee{' '}
                <a
                  href="/iva-compras-shein-temu-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  qué IVA se paga hoy
                </a>
                .
              </li>
              <li>
                El salario mínimo 2027 está anunciado y el decreto todavía no fija esa cifra
                como vigente. Ver{' '}
                <a href="/salario-minimo-2027" className="font-medium text-brand-700 hover:underline">
                  salario mínimo 2027
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que esta página no afirma</h2>
            <p className="mt-3 text-base text-slate-600">
              No convierte topes en pesos con la UVT 2027, porque esa resolución no está
              publicada. No trata la reforma como vigente. No reemplaza el texto del Diario
              Oficial cuando exista.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Estado revisado el {GUIA_REVIEWED_AT}. Proyecto de Ley 477 de 2026 Cámara y 328 de
          2026 Senado. Esta guía se actualiza cuando haya sanción o publicación.
        </p>
      }
    />
  );
}
