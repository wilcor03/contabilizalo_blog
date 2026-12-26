import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/4x1000-cuentas-propias';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = '4x1000 entre cuentas propias: exento entre bancos';
const PAGE_DESCRIPTION =
  'Pasar plata entre cuentas del mismo titular no paga 4x1000, también si están en bancos distintos. Pagarle a otra persona sigue las reglas de siempre.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    '4x1000 cuentas propias',
    '4x1000 entre bancos',
    '4x1000 mismo titular',
    'traslado entre bancos 4x1000',
    'exencion 4x1000 cuentas propias',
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
    q: '¿Pasar plata de un banco a otro paga 4x1000?',
    a: 'No, si las dos cuentas son del mismo y único titular. La Ley 2646 de 2026 deja exento ese traslado, aunque las cuentas estén en entidades distintas.',
  },
  {
    q: '¿Pagarle a otra persona también queda exento?',
    a: 'No por esta regla. Si el dinero sale hacia la cuenta de otra persona, ya no es un traslado entre cuentas propias.',
  },
  {
    q: '¿La cuenta tiene que estar marcada como exenta?',
    a: 'Esta exención es del traslado, no de la marca de 350 UVT. Si el banco cobró un traslado propio después de la ley, pida el reintegro y revise el extracto.',
  },
  {
    q: '¿Dónde calculo el 4x1000 de un pago?',
    a: 'En la calculadora del 4x1000. Esta guía solo separa el traslado propio del pago a un tercero.',
  },
];

export default function CuatroPorMilCuentasPropiasPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="4x1000 cuentas propias"
      eyebrow="4x1000 · ya rige"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Mover plata entre sus propias cuentas no es lo mismo que pagarle a alguien.
        </p>
      }
      answer={
        <>
          <p>
            El traslado entre cuentas del <strong>mismo y único titular</strong> queda exento
            del 4x1000. La exención vale aunque las cuentas estén en{' '}
            <strong>bancos distintos</strong>.
          </p>
          <p>
            Antes, esa lectura se quedaba en cuentas de la misma entidad. El pago a otra
            persona sigue las reglas de siempre.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El gravamen a los movimientos financieros está en el Estatuto Tributario. El
              artículo 879 lista las operaciones exentas. El artículo 137 de la Ley 2646 de
              2026 reemplaza el numeral 14 de ese artículo.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El numeral 14 exime los traslados{' '}
              <em className="italic">
                «abiertos a nombre de un mismo y único titular»
              </em>
              , entre cuentas corrientes, de ahorros, depósitos electrónicos, depósitos de
              bajo monto y los demás productos de depósito que nombra la norma. El mismo
              numeral añade que la exención aplica{' '}
              <em className="italic">
                «independientemente de que estén abiertas en la misma o en diferentes
                entidades vigiladas por la Superintendencia Financiera de Colombia o de
                Economía Solidaria según sea el caso»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              La misma exención cubre los traslados entre inversiones o portafolios de un
              mismo y único titular o beneficiario, cuando los maneja una comisionista de
              bolsa, una fiduciaria o una administradora de inversiones vigilada.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 166 hace regir la ley desde la promulgación, el 24 de diciembre de
              2026, salvo la norma con fecha propia. Este numeral no trae una fecha posterior.
              La exención de 350 UVT de la cuenta marcada es otro numeral del mismo artículo
              879 y no se amplía por este cambio. El pago a otra persona no es un traslado
              entre cuentas del mismo titular.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">El caso de Ana</h2>
            <p className="mt-3 text-base text-slate-600">
              Ana tiene una cuenta de ahorros en un banco y una cuenta corriente en otro. Las
              dos están solo a su nombre. Pasa $2.000.000 de ahorros a la corriente.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Ese movimiento es un traslado propio. El 4x1000 de ese traslado debe ser cero.
              No importa que los bancos sean distintos.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El mismo día, Ana le paga $2.000.000 a Juan. Esa salida ya no es un traslado
              entre sus cuentas. Si el movimiento está gravado, el 4x1000 de $2.000.000 es
              $8.000. La cuenta de ese pago está en la calculadora.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué sí es traslado propio</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Movimiento</th>
                    <th className="px-4 py-3">¿Entra en esta exención?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      De su ahorro a su cuenta corriente, mismo banco
                    </td>
                    <td className="px-4 py-2.5">Sí</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">
                      De su ahorro en un banco a su ahorro en otro
                    </td>
                    <td className="px-4 py-2.5">Sí, si el único titular es usted</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Pago a un proveedor o a un familiar</td>
                    <td className="px-4 py-2.5">No</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Cuenta con dos titulares</td>
                    <td className="px-4 py-2.5">La ley pide un mismo y único titular</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no cambia</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>La tarifa sigue en 4 por mil sobre el monto gravado.</li>
              <li>La exención de 350 UVT de la persona natural es otra regla.</li>
              <li>La cuenta corriente no gana esa exención de 350 UVT por este artículo.</li>
              <li>Un traslado cobrado por error se reclama con el extracto.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Para calcular un pago gravado use la{' '}
              <a
                href="/herramientas/calculadora-4x1000"
                className="font-medium text-brand-700 hover:underline"
              >
                calculadora del 4x1000
              </a>
              . Esta página no repite esa cuenta.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 de 2026, artículo 137, que modifica el numeral 14
          del artículo 879 del Estatuto Tributario. No es asesoría.
        </p>
      }
    />
  );
}
