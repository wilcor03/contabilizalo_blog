import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/iva-celulares-computadores';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = '¿Los celulares pagan IVA en Colombia? Desde 2027, 19%';
const PAGE_DESCRIPTION =
  '¿Los celulares pagan IVA en Colombia? En 2026, no si cuestan hasta 22 UVT. Desde el 1 de enero de 2027 celulares, tabletas y computadores pagan 19%.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'los celulares pagan iva en colombia',
    'los computadores pagan iva en colombia',
    'iva celulares 2027',
    'iva computadores 2027',
    'celulares sin iva',
    'computadores 50 uvt',
    'tabletas iva colombia',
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
    q: '¿Los celulares pagan IVA en Colombia?',
    a: 'Hasta el 31 de diciembre de 2026, el celular o la tableta de hasta 22 UVT está excluido. Desde el 1 de enero de 2027 ese equipo paga IVA del 19%. El que ya pasaba el tope ya pagaba 19%.',
  },
  {
    q: '¿Los computadores pagan IVA en Colombia?',
    a: 'Hasta el 31 de diciembre de 2026, el computador personal de hasta 50 UVT está excluido. Desde el 1 de enero de 2027 paga IVA del 19%, aunque el precio siga bajo ese tope.',
  },
  {
    q: '¿Desde cuándo los celulares pagan IVA?',
    a: 'Desde el 1 de enero de 2027. Hasta el 31 de diciembre de 2026 siguen excluidos los celulares y tabletas de hasta 22 UVT y los computadores de hasta 50 UVT.',
  },
  {
    q: '¿Un celular caro ya pagaba IVA?',
    a: 'Sí. Si el precio pasaba el tope, el IVA del 19% ya se cobraba sobre todo el precio, no solo sobre el exceso. El cambio de 2027 es para el equipo que hoy sale sin IVA.',
  },
  {
    q: '¿Las bicicletas también pagan IVA en 2027?',
    a: 'Las bicicletas y los vehículos eléctricos de hasta 500 UVT siguen excluidos. Esa exclusión no quedó derogada.',
  },
  {
    q: '¿El tope de 2027 ya está en pesos?',
    a: 'No hace falta pasarlo a pesos para entender el cambio. Desde 2027 esos equipos pagan 19% aunque estén por debajo del tope viejo. La UVT 2027 todavía no es oficial.',
  },
];

export default function IvaCelularesComputadoresPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="IVA de celulares"
      eyebrow="IVA · desde el 1 de enero de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          En 2026, el celular de hasta 22 UVT y el computador de hasta 50 UVT pueden salir
          sin IVA. Desde el 1 de enero de 2027 esos equipos pagan 19%.
        </p>
      }
      answer={
        <>
          <p>
            Desde el <strong>1 de enero de 2027</strong> dejan de estar excluidos los
            computadores personales de hasta <strong>50 UVT</strong> y los celulares y tabletas
            de hasta <strong>22 UVT</strong>. Pasan a la tarifa general del <strong>19%</strong>.
          </p>
          <p>
            Hasta el 31 de diciembre de 2026 esas exclusiones siguen vigentes. Un equipo que
            ya costaba más del tope ya pagaba IVA.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 424 del Estatuto Tributario lista bienes que no causan IVA. Los
              numerales 5 y 6 decían:{' '}
              <em className="italic">
                «Los computadores personales de escritorio o portátiles, cuyo valor no exceda
                de cincuenta (50) UVT»
              </em>{' '}
              y{' '}
              <em className="italic">
                «Los dispositivos móviles inteligentes (tabletas y celulares) cuyo valor no
                exceda de veintidós (22) UVT»
              </em>
              . El tope se mide sobre el precio de venta al público sin IVA. Si el precio
              pasaba el tope, el equipo ya pagaba la tarifa general sobre todo el valor.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El numeral 4 del artículo 166 de la Ley 2646 de 2026 deroga esos numerales 5 y 6
              a partir del 1 de enero de 2027. Desde esa fecha el equipo queda gravado con la
              tarifa general del artículo 468, que es 19%. Hasta el 31 de diciembre de 2026 la
              exclusión sigue vigente.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 37 de la misma ley modifica otros numerales del artículo 424. El
              numeral 17 deja excluidas{' '}
              <em className="italic">
                «Las bicicletas, patines, monopatines y patinetas, así como los siguientes
                vehículos eléctricos: bicicletas eléctricas, motocicletas eléctricas,
                ciclomotores eléctricos, monopatines eléctricos, patinetas eléctricas y demás
                vehículos eléctricos, cuyo valor no supere quinientas (500) UVT»
              </em>
              . Esa exclusión no entra en la derogatoria del 1 de enero de 2027. Un computador
              barato y una bicicleta siguen reglas distintas.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué cambia y qué no</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Equipo</th>
                    <th className="px-4 py-3">Hasta 2026</th>
                    <th className="px-4 py-3">Desde 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Celular o tableta de hasta 22 UVT</td>
                    <td className="px-4 py-2.5">Excluido</td>
                    <td className="px-4 py-2.5">IVA 19%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Computador de hasta 50 UVT</td>
                    <td className="px-4 py-2.5">Excluido</td>
                    <td className="px-4 py-2.5">IVA 19%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Equipo que ya pasaba el tope</td>
                    <td className="px-4 py-2.5">Ya pagaba 19%</td>
                    <td className="px-4 py-2.5">Sigue en 19%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Bicicleta o vehículo eléctrico de hasta 500 UVT</td>
                    <td className="px-4 py-2.5">Excluido</td>
                    <td className="px-4 py-2.5">Sigue excluido</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Ejemplo de Camila</h2>
            <p className="mt-3 text-base text-slate-600">
              Camila quiere un celular de $900.000 antes de IVA. En 2026, si ese precio no
              pasaba de 22 UVT, el celular salía sin IVA y ella pagaba $900.000.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Si compra el mismo equipo en enero de 2027, el IVA es el 19% de $900.000:{' '}
              <strong>$171.000</strong>. Ella paga <strong>$1.071.000</strong>. El ejemplo usa
              un precio que ella ya tiene. No convierte el tope de 22 UVT a pesos de 2027.
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Julián no le cambia la cuenta si en 2026 compró un celular que ya costaba más
              del tope. Ese equipo ya pagaba el 19% sobre todo el precio.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué se mira para saber si hoy está excluido</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>El tope se compara con el precio de venta al público, sin IVA.</li>
              <li>Si el precio pasa el tope, el IVA de 2026 ya era 19% sobre todo el valor.</li>
              <li>Un monitor suelto, una impresora o un reloj inteligente no entraban en esa exclusión.</li>
              <li>Desde 2027 el vendedor responsable cobra 19% también en el equipo barato.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Bicicletas y vehículos eléctricos</h2>
            <p className="mt-3 text-base text-slate-600">
              La misma ley subió a 500 UVT la exclusión de bicicletas, patines y ciertos
              vehículos eléctricos. Esa exclusión no se derogó el 1 de enero de 2027. Un
              computador barato y una bicicleta no tienen la misma regla.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El estado general de la reforma está en{' '}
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
          Guía de consulta. Fuente: Ley 2646 de 2026, artículos 37 y 166, y artículo 424 del
          Estatuto Tributario, numerales 5 y 6. La UVT 2027 todavía no es oficial. No es
          asesoría.
        </p>
      }
    />
  );
}
