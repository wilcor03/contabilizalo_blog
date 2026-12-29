import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/reforma-tributaria-colombia';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Reforma tributaria 2026: Ley 2646, qué cambia y desde cuándo';
const PAGE_DESCRIPTION =
  'La Ley 2646 del 24 de diciembre de 2026 ya rige. Qué cambia en renta, retención, salud, parafiscales, IVA y alivios DIAN, y desde qué fecha.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'reforma tributaria 2026',
    'ley 2646 de 2026',
    'ley de rescate economico',
    'reforma tributaria 2026 colombia',
    'ley 2646 que cambia',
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
    q: '¿La reforma tributaria 2026 ya es ley?',
    a: 'Sí. Es la Ley 2646 del 24 de diciembre de 2026, Ley de Rescate Económico. El Congreso aprobó la conciliación el 21 de diciembre y el presidente la sancionó el 24. Tiene 166 artículos. Rige desde la promulgación, salvo las medidas con fecha propia.',
  },
  {
    q: '¿En 2027 ya declaro con el tope de 1.040 UVT?',
    a: 'No. En 2027 se declara el año gravable 2026, con la regla de 1.400 UVT y la tabla que empieza a gravar por encima de 1.090 UVT. El tope de 1.040 UVT es para los ingresos del año gravable 2027, que se declaran en 2028.',
  },
  {
    q: '¿Desde cuándo la retención laboral empieza en 65 UVT?',
    a: 'La tabla nueva del artículo 383 empieza a retener por encima de 65 UVT al mes. Aplica a los pagos de 2027. Los pagos de diciembre de 2026 siguen con la tabla que empieza en 95 UVT. Con la UVT 2027 de $55.673, 65 UVT quedan en $3.619.000.',
  },
  {
    q: '¿Shein y Temu ya cobran el IVA de la reforma?',
    a: 'Hasta el 31 de diciembre de 2026 sigue la regla vigente del artículo 428. Desde el 1 de enero de 2027 se deroga esa exclusión. La retención del IVA por las plataformas se vuelve exigible 12 meses después de la resolución de la DIAN. Mientras tanto, el IVA se causa en la importación.',
  },
];

export default function ReformaTributariaColombiaPage() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Reforma tributaria 2026"
      eyebrow="Ley 2646 de 2026"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Esta página separa lo que ya es ley de la fecha en que cada medida empieza. Las cifras
          de renta nueva se pueden leer en UVT. La UVT 2027 es $55.673.
        </p>
      }
      answer={
        <>
          <p>
            <strong>Ya es ley.</strong> La reforma es la Ley 2646 del 24 de diciembre de 2026,
            publicada en el Diario Oficial 53.733 de esa fecha. Tiene 166 artículos.
          </p>
          <p>
            La declaración que presentas <strong>en 2027</strong> es del año gravable{' '}
            <strong>2026</strong> y usa las reglas actuales. Los cambios de renta de personas
            aplican al año gravable 2027, que se declara en 2028. La retención de salarios, la
            salud y los parafiscales empiezan en fechas de 2027. El calendario de esas fechas
            está en{' '}
            <a href="/reforma-tributaria-2027" className="font-medium underline">
              reforma tributaria 2027
            </a>
            .
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              La Ley 2646 de 2026 se titula Ley de Rescate Económico. El Congreso la aprobó y
              el presidente la sancionó el 24 de diciembre de 2026. Quedó publicada en el
              Diario Oficial 53.733 de esa fecha. Tiene 166 artículos. El artículo 1 fija el
              objeto: gasto público, ingresos, crecimiento y control de la evasión y el
              contrabando.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Varias normas tributarias no nacen sueltas. Modifican el Estatuto Tributario, la
              Ley 100 de 1993 o la Ley 223 de 1995. La tabla de renta de personas es el
              artículo 241. Los dividendos, el 242. La retención laboral, el 383. La
              exoneración de parafiscales, el 114-1. El 4x1000 de cuentas propias, el numeral
              14 del artículo 879. El IVA de licores es una regla nueva del artículo 30, sobre
              los bienes del artículo 202 de la Ley 223 de 1995.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 166 dice:{' '}
              <em className="italic">
                «Salvo disposiciones particulares, la presente Ley rige a partir de su
                promulgación»
              </em>
              . El IVA, el 4x1000 y los alivios se causan o se piden con esa regla o con la
              fecha que el artículo señala. La renta es impuesto de periodo. El artículo 338
              de la Constitución dice que esas leyes{' '}
              <em className="italic">
                «no pueden aplicarse sino a partir del período que comience después de iniciar
                la vigencia de la respectiva ley, ordenanza o acuerdo»
              </em>
              . Por eso el cambio de renta es del año gravable 2027. La declaración que se
              presenta en 2027 sigue siendo la del año gravable 2026.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Lo que todavía depende de un reglamento no se da por publicado. El mecanismo de
              contratistas espera el reglamento del artículo 161, antes del 1 de abril de 2027.
              Cada guía de abajo cita el artículo que le corresponde.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué rige ya y qué tiene fecha propia</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 166 dice que la ley rige desde la promulgación, salvo las disposiciones
              con fecha propia. La renta es un impuesto de periodo: el cambio del año gravable
              se ve en la declaración del año siguiente.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Tema</th>
                    <th className="px-4 py-3">Desde cuándo</th>
                    <th className="px-4 py-3">Qué queda</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Alivio DIAN y UGPP</td>
                    <td className="px-4 py-2.5">Desde la promulgación, hasta el 30 de junio de 2027</td>
                    <td className="px-4 py-2.5">
                      DIAN: sanción al 5% e intereses al 5% anual. UGPP: sanción al 5% y se paga
                      el 5% de los intereses, salvo los de pensión. Mora al 30 de septiembre de
                      2026
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">4x1000 entre cuentas propias</td>
                    <td className="px-4 py-2.5">Desde la promulgación</td>
                    <td className="px-4 py-2.5">
                      El traslado del mismo y único titular queda exento, también entre entidades
                      distintas
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Salud y parafiscales</td>
                    <td className="px-4 py-2.5">1 de enero de 2027</td>
                    <td className="px-4 py-2.5">
                      Salud del trabajador del 4% al 6,5%. Exoneración hasta 3 SMMLV; por encima,
                      aporte sobre el exceso
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">IVA de envíos hasta USD 200</td>
                    <td className="px-4 py-2.5">1 de enero de 2027</td>
                    <td className="px-4 py-2.5">Se deroga el literal j) del artículo 428</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Retención laboral</td>
                    <td className="px-4 py-2.5">Pagos de 2027</td>
                    <td className="px-4 py-2.5">El primer tramo gravado empieza en 65 UVT al mes</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Declarar renta, año gravable 2027</td>
                    <td className="px-4 py-2.5">Se declara en 2028</td>
                    <td className="px-4 py-2.5">
                      Ingresos bajo 1.040 UVT, renta líquida hasta 720 UVT y patrimonio hasta
                      4.500 UVT, si no se es responsable de IVA
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Seguridad social de contratistas</td>
                    <td className="px-4 py-2.5">1 de abril de 2027</td>
                    <td className="px-4 py-2.5">
                      El contratante retiene y gira. El Gobierno debe reglamentar antes de esa fecha
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              La UVT 2027 es $55.673. Con esa UVT, 65 UVT quedan en $3.619.000, 720 UVT en $40.085.000 y 1.040 UVT en $57.900.000, con la aproximación del artículo 868.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Renta de personas, año gravable 2027</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Tabla: tramo nuevo del 9% entre 720 y 1.090 UVT. Los tramos altos se mantienen.
                La Fuerza Pública conserva la tabla anterior.
              </li>
              <li>Renta exenta del 25%: tope anual de 630 UVT. Límite global: 1.180 UVT.</li>
              <li>Dependientes: 40 UVT cada uno, hasta cuatro, además del límite global.</li>
              <li>Dividendos de residentes: 10% sobre lo que pase de 300 UVT.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              La declaración de 2027, del año gravable 2026, sigue en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              . El año gravable 2027, que se declara en 2028, está en la misma guía:{' '}
              <a
                href="/quien-declara-renta-colombia#ano-gravable-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                tope de 1.040 UVT
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Guías de la reforma</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <a href="/reforma-tributaria-2027" className="font-medium text-brand-700 hover:underline">
                  Reforma tributaria 2027
                </a>
                : calendario de la Ley 2646, de enero a julio.
              </li>
              <li>
                <a href="/tabla-retencion-laboral" className="font-medium text-brand-700 hover:underline">
                  Retención en la fuente a trabajadores 2027
                </a>
                , en UVT.
              </li>
              <li>
                <a href="/alivio-sanciones-dian-2027" className="font-medium text-brand-700 hover:underline">
                  Alivio de sanciones DIAN 2027
                </a>
                : 5% de la sanción, hasta el 30 de junio de 2027.
              </li>
              <li>
                <a href="/aportes-salud-trabajador" className="font-medium text-brand-700 hover:underline">
                  Aportes a salud 2027
                </a>
                : tabla del trabajador y del independiente.
              </li>
              <li>
                <a
                  href="/exoneracion-parafiscales"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Exoneración de parafiscales 2027
                </a>
                : de 10 a 3 salarios mínimos, y el cálculo sobre el exceso.
              </li>
              <li>
                <a
                  href="/iva-compras-shein-temu-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  IVA de Shein, Temu y compras del exterior
                </a>
                .
              </li>
              <li>
                <a
                  href="/herramientas/calculadora-4x1000"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Calculadora del 4x1000
                </a>
                , con la exención nueva de traslados propios.
              </li>
              <li>
                <a href="/iva-licores" className="font-medium text-brand-700 hover:underline">
                  IVA de licores y vinos 2027
                </a>
                : 5% y después 19%. La cerveza no entra.
              </li>
              <li>
                <a
                  href="/iva-celulares-computadores"
                  className="font-medium text-brand-700 hover:underline"
                >
                  IVA de celulares y computadores 2027
                </a>
                : pasan al 19% desde el 1 de enero.
              </li>
              <li>
                <a href="/impuesto-al-patrimonio" className="font-medium text-brand-700 hover:underline">
                  Impuesto al patrimonio 2027
                </a>
                : se elimina en enero. En 2026 se revisan 72.000 UVT.
              </li>
              <li>
                <a href="/4x1000-cuentas-propias" className="font-medium text-brand-700 hover:underline">
                  4x1000 entre cuentas propias
                </a>
                : exento también entre bancos.
              </li>
              <li>
                <a href="/tabla-renta-personas" className="font-medium text-brand-700 hover:underline">
                  Tabla de renta personas naturales 2027
                </a>
                : 9% entre 720 y 1.090 UVT. Se declara en 2028.
              </li>
              <li>
                <a
                  href="/nuevos-obligados-declarar-renta"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Nuevos obligados a declarar renta
                </a>
                : quién declara por primera vez en 2027, y quién entra con la reforma en 2028.
              </li>
              <li>
                <a
                  href="/dividendos-personas-naturales"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Impuesto a los dividendos 2027
                </a>
                : 0% hasta 300 UVT y 10% sobre el exceso.
              </li>
              <li>
                <a href="/sobretasa-renta-empresas" className="font-medium text-brand-700 hover:underline">
                  Sobretasa de renta de empresas 2027
                </a>
                : 5 puntos extra desde 38.000 UVT.
              </li>
              <li>
                <a
                  href="/seguridad-social-contratistas"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Seguridad social de contratistas 2027
                </a>
                : el contratante retiene desde abril.
              </li>
              <li>
                <a
                  href="/normalizacion-tributaria-2027"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Normalización tributaria 2027
                </a>
                : 15% hasta el 30 de junio.
              </li>
              <li>
                <a href="/mutuo-acuerdo-dian-2027" className="font-medium text-brand-700 hover:underline">
                  Mutuo acuerdo DIAN 2027
                </a>
                : cerrar un proceso pagando el 5% de la sanción.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Empresas, en una línea</h2>
            <p className="mt-3 text-base text-slate-600">
              La tarifa general se queda en 35%. Desde el año gravable 2027 y hasta 2030, la
              sobretasa general es de 5 puntos cuando la renta líquida gravable llega a 38.000
              UVT. En 2029 y 2030 esa sobretasa se ajusta según el crecimiento del PIB. El
              sector financiero tiene una regla propia, con umbral de 120.000 UVT. El impuesto
              al patrimonio se deroga desde el 1 de enero de 2027; lo causado antes se sigue
              debiendo.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que esta página no afirma</h2>
            <p className="mt-3 text-base text-slate-600">
              Los topes de 2027 se pueden pasar a pesos con la UVT de $55.673. No reemplaza el Diario
              Oficial ni la reglamentación que todavía falta, en especial la de contratistas y
              la de plataformas. No es asesoría.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Fuente: Ley 2646 del 24 de diciembre de 2026, artículos 23, 25, 47, 48, 51 a 54, 122,
          137, 146, 147, 161 y 166. Diario Oficial 53.733 del 24 de diciembre de 2026.
        </p>
      }
    />
  );
}
