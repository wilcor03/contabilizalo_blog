import type { Metadata } from 'next';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/reforma-tributaria-2027';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = 'Reforma tributaria 2027: calendario de la Ley 2646';
const PAGE_DESCRIPTION =
  'Calendario reforma tributaria 2027: salud e IVA en enero, contratistas en abril, cerveza en mayo y cigarrillos en julio. La renta de 2027 se declara en 2028.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'reforma tributaria 2027',
    'reforma tributaria 2027 colombia',
    'ley 2646 2027',
    'cambios tributarios 2027',
    'calendario reforma tributaria 2027',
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
    q: '¿La reforma tributaria 2027 es otra ley?',
    a: 'No. Es la misma Ley 2646 del 24 de diciembre de 2026. En 2027 se ven la mayoría de sus fechas. El texto de la ley y lo que ya rige están en la guía de la reforma tributaria 2026.',
  },
  {
    q: '¿En 2027 ya declaro renta con las reglas nuevas?',
    a: 'No. En 2027 se declara el año gravable 2026. Los topes nuevos, la tabla del 9% y los dividendos al 10% son del año gravable 2027, que se declara en 2028.',
  },
  {
    q: '¿El IVA de los licores pasa al 19% el 1 de enero?',
    a: 'No. Queda en 5% desde la promulgación y durante los cuatro meses siguientes. Después aplica el 19%. La cerveza no entra en esa regla de IVA.',
  },
  {
    q: '¿Qué queda para 2028?',
    a: 'El IVA del 5% de la nube, el hosting y ciertas licencias de software empieza el 1 de enero de 2028. Ese mismo día cambian las tarifas de las bebidas azucaradas. Varias partidas de vehículos del IVA también quedan para 2028.',
  },
];

export default function ReformaTributaria2027Page() {
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Reforma tributaria 2027"
      eyebrow="Ley 2646 · calendario de 2027"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          La pregunta de 2027 es qué cambia este año y qué sigue igual. La ley ya existe.
          Cada medida tiene su fecha.
        </p>
      }
      answer={
        <>
          <p>
            La reforma tributaria de 2027 es la <strong>Ley 2646 de 2026</strong>. No hay una
            ley nueva con ese nombre. En 2027 empiezan la salud, los parafiscales, varios IVA
            y, más adelante, la cerveza, los cigarrillos y el alojamiento por plataformas.
          </p>
          <p>
            La declaración que se presenta <strong>en 2027</strong> es del año gravable{' '}
            <strong>2026</strong>. Esa declaración usa las reglas actuales. Las UVT nuevas de
            renta se dejan en UVT: la UVT 2027 todavía no es oficial.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              No hay una ley distinta llamada reforma tributaria 2027. Las fechas de este año
              salen de la Ley 2646 del 24 de diciembre de 2026, Diario Oficial 53.733. El
              artículo 166 dice:{' '}
              <em className="italic">
                «Salvo disposiciones particulares, la presente Ley rige a partir de su
                promulgación»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              Desde el 1 de enero de 2027 rigen el artículo 23, que modifica el artículo 114-1
              del Estatuto Tributario, y el artículo 25, que modifica el artículo 204 de la Ley
              100 de 1993. Ese mismo día el artículo 166 deroga los numerales 5 y 6 del
              artículo 424, sobre celulares y computadores, y el impuesto al patrimonio. El
              parágrafo transitorio dice:{' '}
              <em className="italic">
                «La derogatoria del impuesto al patrimonio no afectará las obligaciones
                tributarias causadas con anterioridad al 1 de enero de 2027»
              </em>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              El 1 de abril de 2027 empieza el artículo 161, retención de seguridad social de
              contratistas. El 1 de mayo cambian los artículos 32 y 33, que modifican la base
              y la tarifa del impuesto al consumo de cerveza de la Ley 223 de 1995. El 1 de
              julio el artículo 31 ajusta los cigarrillos, el artículo 66 crea el impuesto
              nacional al consumo del alojamiento por plataformas, y el artículo 67 causa la
              contribución de energía. Los alivios de los artículos 145, 146 y 148 vencen el
              30 de junio de 2027.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La renta es impuesto de periodo. El artículo 338 de la Constitución deja la
              tabla del artículo 241, los dividendos del artículo 242 y la retención del
              artículo 383 para el año gravable 2027. Esa declaración se presenta en 2028. La
              que se presenta en 2027 es del año gravable 2026.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Calendario de 2027</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Fecha</th>
                    <th className="px-4 py-3">Qué empieza o qué vence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Ya rige al empezar 2027</td>
                    <td className="px-4 py-2.5">
                      IVA de licores al 5%. 4x1000 exento entre cuentas del mismo titular.
                      Alivios DIAN abiertos hasta el 30 de junio.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de enero de 2027</td>
                    <td className="px-4 py-2.5">
                      Salud, parafiscales, IVA de celulares y computadores, fin del impuesto
                      al patrimonio nuevo, bebidas azucaradas y cambios del SIMPLE.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Pagos de 2027</td>
                    <td className="px-4 py-2.5">
                      La retención laboral empieza a cobrar por encima de 65 UVT al mes.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de abril de 2027</td>
                    <td className="px-4 py-2.5">
                      El contratante retiene y gira la seguridad social del contratista.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Al cumplirse cuatro meses de la ley</td>
                    <td className="px-4 py-2.5">
                      El IVA de licores pasa del 5% al 19%. La ley se promulgó el 24 de
                      diciembre de 2026.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de mayo de 2027</td>
                    <td className="px-4 py-2.5">
                      Cerveza y sifones: impuesto al consumo del 48% más $40 por grado de
                      alcohol en 330 ml.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">30 de junio de 2027</td>
                    <td className="px-4 py-2.5">
                      Vencen el alivio de sanciones, la normalización y el mutuo acuerdo.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de julio de 2027</td>
                    <td className="px-4 py-2.5">
                      Cigarrillos a $9.500 por cajetilla de 20. Alojamiento por plataforma,
                      16%, si el anfitrión no es responsable de IVA. Contribución de energía.
                    </td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Año gravable 2027</td>
                    <td className="px-4 py-2.5">
                      Renta de personas, dividendos y sobretasa de empresas. Se declara en
                      2028.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tres personas, tres fechas</h2>
            <p className="mt-3 text-base text-slate-600">
              Camila compra en enero de 2027 un celular que hoy sale sin IVA. Desde el 1 de
              enero ese equipo paga 19%. El detalle está en{' '}
              <a
                href="/iva-celulares-computadores"
                className="font-medium text-brand-700 hover:underline"
              >
                IVA de celulares y computadores
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              Laura presenta renta en 2027. Esa declaración es del año gravable 2026. El tope
              de 1.040 UVT y la tabla del 9% no se usan en esa declaración. Están en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              . Si nunca había declarado y en 2026 superó un tope, el caso está en{' '}
              <a
                href="/nuevos-obligados-declarar-renta"
                className="font-medium text-brand-700 hover:underline"
              >
                nuevos obligados a declarar renta
              </a>
              . La tabla está en la{' '}
              <a
                href="/tabla-renta-personas"
                className="font-medium text-brand-700 hover:underline"
              >
                tabla de renta de personas
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              A Marcela le pagan honorarios en marzo de 2027. La retención de seguridad social
              del contratante todavía no aplica. Desde el 1 de abril sí aplica, también en un
              contrato que ya estaba vigente. Eso está en{' '}
              <a
                href="/seguridad-social-contratistas"
                className="font-medium text-brand-700 hover:underline"
              >
                seguridad social de contratistas
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">1 de enero: nómina, compras y patrimonio</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Salud del trabajador: del 4% al 6,5%, según el salario en mínimos.{' '}
                <a href="/aportes-salud-trabajador" className="font-medium text-brand-700 hover:underline">
                  Aportes a salud 2027
                </a>
                .
              </li>
              <li>
                Parafiscales: la exoneración cubre hasta 3 salarios mínimos. Por encima, se
                aporta sobre el exceso.{' '}
                <a href="/exoneracion-parafiscales" className="font-medium text-brand-700 hover:underline">
                  Exoneración de parafiscales
                </a>
                .
              </li>
              <li>
                Compras en el exterior de hasta USD 200: se deroga la exclusión que todavía
                queda.{' '}
                <a
                  href="/iva-compras-shein-temu-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  IVA de Shein y Temu
                </a>
                .
              </li>
              <li>
                Impuesto al patrimonio: el 1 de enero de 2027 ya no causa uno nuevo. Lo de
                2026 se sigue debiendo.{' '}
                <a href="/impuesto-al-patrimonio" className="font-medium text-brand-700 hover:underline">
                  Impuesto al patrimonio
                </a>
                .
              </li>
              <li>
                Bebidas azucaradas, durante 2027: $0 si tienen menos de 5 gramos de azúcar
                añadida por 100 ml; $43 entre 5 y menos de 9 gramos; $72 desde 9 gramos.
                Concentrados, polvos y jarabes: $4 por cada 100 ml de bebida preparada.
              </li>
              <li>
                Turismo de residentes en el exterior, solo en 2027 y 2028: IVA del 5% en
                paquetes y hoteles de operadores inscritos en el Registro Nacional de Turismo.
              </li>
              <li>
                Impuesto al consumo de algunos vehículos, desde el 1 de enero de 2027: 10% si
                el valor FOB es inferior a USD 30.000 y 18% si es igual o superior. Las
                motos de más de 200 c.c. quedan en 10%.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">De abril a julio</h2>
            <p className="mt-3 text-base text-slate-600">
              El IVA de licores ya está al 5%. La cuenta de una botella está en{' '}
              <a href="/iva-licores" className="font-medium text-brand-700 hover:underline">
                IVA de licores
              </a>
              . El paso al 19% no tiene una fecha de calendario escrita: se cuenta a los
              cuatro meses de la entrada en vigencia.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El 1 de mayo de 2027 la cerveza y los sifones pasan al 48% de impuesto al
              consumo, más $40 por cada grado alcoholimétrico en unidad de 330 ml. Mezclas y
              refajos quedan en 20%, con el mismo componente de $40.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El 30 de junio de 2027 cierran tres ventanas distintas:{' '}
              <a
                href="/alivio-sanciones-dian-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                alivio de sanciones
              </a>
              ,{' '}
              <a
                href="/normalizacion-tributaria-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                normalización
              </a>{' '}
              y{' '}
              <a
                href="/mutuo-acuerdo-dian-2027"
                className="font-medium text-brand-700 hover:underline"
              >
                mutuo acuerdo
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              El 1 de julio de 2027 el componente específico de los cigarrillos queda en
              $9.500 por cajetilla de 20. Los líquidos de vapeo quedan en $2.000 por
              mililitro. Ese mismo día empieza el impuesto al consumo del 16% sobre el
              alojamiento turístico intermediado por plataformas, cuando el prestador es
              persona natural no responsable de IVA y sus ingresos gravados son inferiores a
              3.500 UVT.
            </p>
            <p className="mt-3 text-base text-slate-600">
              También el 1 de julio de 2027 se causa la contribución de energía sobre
              generadores, transmisores, distribuidores y comercializadores. La ley permite
              reconocerla en la tarifa. El cobro en la factura del usuario depende de esa
              regulación.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que en 2027 todavía no se declara</h2>
            <p className="mt-3 text-base text-slate-600">
              El año gravable 2027 sí cambia la renta, pero esa cuenta se presenta en 2028.
              La tabla cobra 9% entre 720 y 1.090 UVT. Los dividendos no gravados pagan 10%
              sobre lo que pase de 300 UVT. La renta exenta del 25% queda en 630 UVT al año.
              El límite global baja a 1.180 UVT.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Las empresas liquidan el año gravable 2027 con tarifa general del 35%. Desde
              38.000 UVT de renta líquida hay 5 puntos más, entre 2027 y 2030.{' '}
              <a
                href="/sobretasa-renta-empresas"
                className="font-medium text-brand-700 hover:underline"
              >
                Sobretasa de renta de empresas
              </a>
              . Los dividendos están en{' '}
              <a
                href="/dividendos-personas-naturales"
                className="font-medium text-brand-700 hover:underline"
              >
                dividendos de personas naturales
              </a>
              .
            </p>
            <p className="mt-3 text-base text-slate-600">
              Los pagos de salario de 2027 sí usan la retención nueva.{' '}
              <a href="/tabla-retencion-laboral" className="font-medium text-brand-700 hover:underline">
                Tabla de retención laboral
              </a>
              . Esa retención es un anticipo. La declaración de esos salarios se presenta en
              2028.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Lo que espera a 2028</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                IVA del 5% a páginas web, hosting, computación en la nube y ciertas licencias
                de software: 1 de enero de 2028.
              </li>
              <li>
                Bebidas azucaradas: desde el 1 de enero de 2028 el tramo en cero baja a menos
                de 4,5 gramos, y las tarifas pasan a $45, $76 y $4,2.
              </li>
              <li>
                Varias partidas de vehículos, motores y baterías del artículo 468-1 dejan el
                tratamiento actual el 1 de enero de 2028.
              </li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              El texto de la ley, artículo por artículo, está en{' '}
              <a
                href="/reforma-tributaria-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                reforma tributaria 2026
              </a>
              . Esta página se queda en el calendario de 2027.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuente: Ley 2646 del 24 de diciembre de 2026, artículos 23, 25,
          30 a 33, 41, 42, 47 a 49, 53, 54, 61 a 67, 91, 145, 148, 161 y 166. Diario
          Oficial 53.733. La UVT 2027 todavía no es oficial. No es asesoría.
        </p>
      }
    />
  );
}

