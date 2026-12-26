import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import GuideFigure from '@/components/GuideFigure';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { UVT_2026, formatPesos } from '@/lib/laborIndicators';
import {
  reformaGuideImage,
  reformaGuideImageJsonLd,
  reformaGuideOgImages,
  reformaGuideTwitterImages,
} from '@/lib/reformaGuideImages';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/quien-declara-renta-colombia';

const PAGE_TITLE = 'Quién declara renta en 2027';
const PAGE_DESCRIPTION =
  'Quién declara renta en 2027: se declara el año gravable 2026. Basta un tope, como 1.400 UVT de ingresos. El de 1.040 UVT es de 2028.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'quién declara renta en 2027',
    'quién declara renta 2027',
    'quién declara renta en colombia 2027',
    'topes declaración renta colombia',
    'declarar renta 2027',
    'patrimonio bruto UVT',
    'empresas declaración renta',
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

type TopeRow = { concepto: string; uvt: string; pesos: string; nota?: string };

function topesAg2026(): TopeRow[] {
  const uvt = UVT_2026;
  const p1400 = 1400 * uvt;
  const p4500 = 4500 * uvt;
  return [
    {
      concepto: 'Patrimonio bruto al 31/12/2026',
      uvt: '> 4.500 UVT',
      pesos: formatPesos(p4500),
      nota: 'Se declara en 2027',
    },
    {
      concepto: 'Ingresos brutos del año 2026',
      uvt: '≥ 1.400 UVT',
      pesos: formatPesos(p1400),
    },
    {
      concepto: 'Tarjeta / compras / consignaciones',
      uvt: '> 1.400 UVT c/u',
      pesos: formatPesos(p1400),
    },
    {
      concepto: 'Responsable de IVA a 31/12/2026',
      uvt: 'Sin tope',
      pesos: 'Obliga a declarar',
    },
  ];
}

function TopesTable({ rows }: { rows: TopeRow[] }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Concepto</th>
            <th className="px-4 py-3">Tope UVT</th>
            <th className="px-4 py-3">En pesos</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.concepto} className="border-t border-slate-100">
              <td className="px-4 py-2.5">
                <span className="font-medium text-slate-900">{r.concepto}</span>
                {r.nota ? (
                  <p className="mt-0.5 text-xs text-slate-500">{r.nota}</p>
                ) : null}
              </td>
              <td className="px-4 py-2.5 whitespace-nowrap">{r.uvt}</td>
              <td className="px-4 py-2.5 font-semibold">{r.pesos}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function QuienDeclaraRentaPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const taxDownloads = resolveCatalogDownloads([
    'tabla-retencion-fuente',
    'certificado-retencion',
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${base}${PATH}`,
    inLanguage: 'es-CO',
    dateModified: '2026-12-26',
    author: { '@type': 'Organization', name: 'Contabilizalo.com' },
    publisher: {
      '@type': 'Organization',
      name: 'Contabilizalo.com',
      url: base,
    },
    image: reformaGuideImageJsonLd(PATH, base),
  };
  const guideImage = reformaGuideImage(PATH);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-blog py-8">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-brand-600">
                Inicio
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/guias/contabilidad-excel-tributaria" className="hover:text-brand-600">
                Contabilidad, Excel y Tributaria
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Quién declara renta</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Información útil</p>
          <h1 className="page-title mt-4">Quién declara renta en 2027</h1>
          <p className="page-lead">
            En 2027 se declarará el año gravable <strong>2026</strong>. Una persona natural
            declarará si cumple al menos un tope de ese año. Los topes se miden con la UVT
            2026, no con la UVT del año en que se presenta la declaración.
          </p>
          {guideImage ? <GuideFigure image={guideImage} /> : null}
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-lg font-bold text-slate-900">Regla rápida</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong>En 2027</strong> se declarará el año gravable <strong>2026</strong> (UVT
                2026 = {formatPesos(UVT_2026)}).
              </li>
              <li>
                Basta con cumplir <strong>una</strong> de las condiciones para quedar obligado.
              </li>
              <li>
                El tope de 1.040 UVT es del año gravable 2027. Esa declaración se presentará en
                2028.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El artículo 591 del Estatuto Tributario obliga a declarar a todo contribuyente
              de renta, salvo quien esté en el artículo 592. Hoy, el numeral 1 de ese
              artículo deja por fuera a quien cumpla esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.400 UVT y que el
                patrimonio bruto en el último día del año o período gravable no exceda de
                4.500 UVT»
              </em>
              . El artículo 594-3 agrega tres topes más: tarjeta de crédito, compras y
              consignaciones, cada uno hasta 1.400 UVT. Pasar uno de esos límites obliga a
              declarar.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El artículo 54 de la Ley 2646 de 2026 reemplaza el numeral 1 del artículo 592.
              El numeral nuevo deja por fuera a quien cumpla esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.040 UVT, cuya renta
                líquida gravable sometida a la tabla del artículo 241 de este Estatuto no
                exceda de 720 UVT y que el patrimonio bruto en el último día del año o período
                gravable no exceda de 4.500 UVT»
              </em>
              . El artículo 54 no modifica el artículo 594-3. Los topes de tarjeta, compras y
              consignaciones se siguen leyendo en ese artículo.
            </p>
            <p className="mt-3 text-base text-slate-600">
              La renta es un impuesto de periodo. El artículo 338 de la Constitución deja el
              cambio para el periodo que empieza después de la vigencia de la ley, promulgada
              el 24 de diciembre de 2026. Por eso el numeral nuevo es del año gravable 2027,
              que se declara en 2028. La declaración que se presenta en 2027 es del año
              gravable 2026 y sigue los topes de hoy, con 1.400 UVT en varios casos. Los
              topes nuevos se dejan en UVT mientras la UVT 2027 no sea oficial.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Topes para declarar renta en 2027</h2>
            <p className="mt-3 text-base text-slate-600">
              Declarará renta en 2027 la persona natural que en 2026 haya cumplido al menos uno
              de estos topes. Las cifras usan la UVT 2026 ({formatPesos(UVT_2026)}, Resolución
              DIAN 000238 de 2025). El calendario de vencimientos lo publica la DIAN.
            </p>
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50/90 p-4 text-sm leading-relaxed text-amber-950">
              Estos topes son los de la declaración que se presenta en 2027, del año gravable
              2026. La Ley 2646 de 2026 ya está sancionada, pero el umbral de 1.040 UVT aplica
              al año gravable 2027, que se declara en 2028. Esa regla está más abajo, en{' '}
              <a href="#ano-gravable-2027" className="font-medium underline">
                año gravable 2027
              </a>
              . Estado de la ley:{' '}
              <a href="/reforma-tributaria-colombia" className="font-medium underline">
                reforma tributaria 2026
              </a>
              . El calendario de 2027 está en{' '}
              <a href="/reforma-tributaria-2027" className="font-medium underline">
                reforma tributaria 2027
              </a>
              .
            </p>
            <TopesTable rows={topesAg2026()} />
            <p className="mt-3 text-sm text-slate-500">
              Quien supera un tope de 2026 y nunca había declarado entra en{' '}
              <a
                href="/nuevos-obligados-declarar-renta"
                className="font-medium text-brand-700 hover:underline"
              >
                nuevos obligados a declarar renta
              </a>
              . La UVT 2027 todavía no es oficial. No cambia los topes de la declaración de 2027,
              porque esa declaración es del año gravable 2026. Ver{' '}
              <a href="/valor-uvt-colombia" className="font-medium text-brand-700 hover:underline">
                valor UVT
              </a>
              .
            </p>
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/quien-declara-renta-colombia"
            lead="Comparte esta consulta"
          />

          <section className="mt-10 scroll-mt-24" id="ano-gravable-2027">
            <h2 className="section-title--ruled">Año gravable 2027: se declara en 2028</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              La pregunta «quién declara renta en 2027» se responde con el año gravable 2026
              y los topes de arriba. El artículo 54 de la Ley 2646 cambia el numeral 1 del
              artículo 592 para los ingresos de 2027. Esa declaración se presentará en 2028.
              Los topes nuevos se dejan en UVT: la UVT 2027 todavía no es oficial.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Cuándo se presenta</th>
                    <th className="px-4 py-3">Año de los ingresos</th>
                    <th className="px-4 py-3">Regla de persona natural</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">2027</td>
                    <td className="px-4 py-2.5">Año gravable 2026</td>
                    <td className="px-4 py-2.5">Topes actuales, con 1.400 UVT en varios casos</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">2028</td>
                    <td className="px-4 py-2.5">Año gravable 2027</td>
                    <td className="px-4 py-2.5">
                      Numeral nuevo del artículo 592: 1.040, 720 y 4.500 UVT
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base text-slate-600">
              No están obligadas, por ese numeral, las personas naturales y sucesiones ilíquidas
              que cumplan todas estas condiciones:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>No ser responsable de IVA.</li>
              <li>Ingresos brutos inferiores a 1.040 UVT en el año gravable.</li>
              <li>
                Renta líquida gravable sometida a la tabla del artículo 241 que no exceda de 720
                UVT.
              </li>
              <li>Patrimonio bruto al último día del año que no exceda de 4.500 UVT.</li>
            </ul>
            <p className="mt-3 text-base text-slate-600">
              Si falla una de esas condiciones, ese numeral ya no te deja por fuera. La ley no
              reescribe el artículo 594-3: consumos, compras y consignaciones siguen aparte. Un
              ingreso bajo 1.040 UVT no cierra solo la pregunta. La retención de salarios de
              2027 puede empezar en 65 UVT al mes; eso no cambia el año que declaras en 2027.
              Estar obligado a declarar tampoco es lo mismo que tener impuesto a cargo: la tabla
              nueva del año gravable 2027 grava desde 720 UVT de renta líquida.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Condición</th>
                    <th className="px-4 py-3">Año gravable 2026</th>
                    <th className="px-4 py-3">Año gravable 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Ingresos brutos</td>
                    <td className="px-4 py-2.5">Desde 1.400 UVT, en la regla vigente</td>
                    <td className="px-4 py-2.5">Inferiores a 1.040 UVT, si se cumplen las demás</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Renta líquida</td>
                    <td className="px-4 py-2.5">No es el filtro del numeral vigente</td>
                    <td className="px-4 py-2.5">Hasta 720 UVT</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Patrimonio bruto</td>
                    <td className="px-4 py-2.5">Hasta 4.500 UVT</td>
                    <td className="px-4 py-2.5">Hasta 4.500 UVT</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Tabla de tarifa</td>
                    <td className="px-4 py-2.5">Empieza a gravar por encima de 1.090 UVT</td>
                    <td className="px-4 py-2.5">Tramo del 9% entre 720 y 1.090 UVT</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Empresas y otras personas jurídicas</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Las sociedades y demás contribuyentes del impuesto sobre la renta (régimen
              ordinario u otros regímenes especiales según su calificación) tienen obligación
              de declarar según el Estatuto Tributario y su calendario DIAN,{' '}
              <strong>sin aplicar los mismos topes de persona natural</strong> de los arts. 592
              y 594-3.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Si tu empresa está obligada a llevar contabilidad y es contribuyente de renta,
                la declaración del año gravable 2026 se presentará en 2027.
              </li>
              <li>
                Revisa régimen tributario (ordinario, SIMPLE, etc.): cambia formularios y
                plazos, no la idea de “estar al día con la DIAN”.
              </li>
              <li>
                Los vencimientos corporativos van por NIT; consulta siempre el calendario oficial
                del año.
              </li>
            </ul>
          </section>

          {slotMid ? <AdSenseInArticle adSlot={slotMid} /> : null}

          <p className="mt-8">
            <a href="/herramientas/topes-renta-uvt" className="btn-primary">
              Probar calculadora de topes UVT
            </a>
          </p>

          <section className="mt-10">
            <h2 className="section-title--ruled">Errores frecuentes</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Medir los topes del año gravable 2026 con una UVT distinta de $52.374.
              </li>
              <li>
                Confundir patrimonio bruto con patrimonio líquido (deudas no se restan para el
                tope de patrimonio bruto).
              </li>
              <li>
                Olvidar que ser responsable de IVA al cierre del año gravable obliga a declarar
                aunque no superes ingresos.
              </li>
              <li>
                Usar el tope de 1.040 UVT en la declaración de 2027. Esa declaración es del año
                gravable 2026 y sigue en 1.400 UVT.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Plantillas relacionadas</h2>
            <p className="mt-3 text-base text-slate-600">
              Descarga aquí mismo (sin ir a la sección de descargas). También puedes consultar{' '}
              <a href="/salario-minimo-colombia" className="font-medium text-brand-700 hover:underline">
                salario mínimo y aportes
              </a>{' '}
              o el{' '}
              <a href="/salario-minimo-2027" className="font-medium text-brand-700 hover:underline">
                salario mínimo 2027
              </a>
              .
            </p>
            <CatalogDownloadCta
              items={taxDownloads}
              heading="Descargar formatos tributarios"
              lead="Tabla de retención y certificado. Elige la versión en el modal."
              className="mt-4"
            />
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Quién declara renta en 2027?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              La persona natural que en 2026 haya superado al menos un tope: ingresos desde
              1.400 UVT, patrimonio bruto por encima de 4.500 UVT, o consumos, compras o
              consignaciones por encima de 1.400 UVT. También declarará quien haya sido
              responsable de IVA al 31 de diciembre de 2026.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Si gano exactamente 1.400 UVT declararé renta?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              En ingresos brutos la norma habla de iguales o superiores a 1.400 UVT. En
              patrimonio y varios topes del 594-3 la redacción es{' '}
              <em className="italic">«superior»</em>. Revisa el artículo exacto o confirma con
              tu contador.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿El tope de 1.040 UVT ya aplica en la declaración de 2027?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Ese tope es del año gravable 2027. La declaración de 2027 es del año gravable
              2026 y sigue con 1.400 UVT en varios casos. Todavía no hay cifra oficial en pesos:
              la UVT 2027 sigue en proyecto.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Si mis ingresos de 2027 quedan bajo 1.040 UVT ya no declaro?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No siempre. El numeral nuevo pide, a la vez, no ser responsable de IVA, ingresos
              brutos inferiores a 1.040 UVT, renta líquida de la tabla del artículo 241 que no
              pase de 720 UVT y patrimonio bruto que no pase de 4.500 UVT. El artículo 594-3
              sigue aparte.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Esta página reemplaza a la DIAN?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Es una guía de consulta. La obligación y los plazos los fija la DIAN y el
              Estatuto Tributario.
            </p>
          </section>

          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Información educativa. Verifica UVT, calendario y tu situación en la DIAN o con un
            profesional. Cifras redondeadas con UVT oficial de cada año gravable.
          </p>

          {slotBottom ? <AdSenseBanner adSlot={slotBottom} /> : null}

          <PocketRelatedTools currentHref="/quien-declara-renta-colombia" />
        </div>
      </div>
    </>
  );
}
