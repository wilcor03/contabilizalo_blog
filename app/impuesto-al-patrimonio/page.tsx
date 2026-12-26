import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';
import { reformaGuideOgImages, reformaGuideTwitterImages } from '@/lib/reformaGuideImages';

const PATH = '/impuesto-al-patrimonio';
const REVIEWED_AT = '2026-12-26';
const PAGE_TITLE = '¿Se elimina el impuesto al patrimonio? Desde 2027, sí';
const PAGE_DESCRIPTION =
  '¿Se elimina el impuesto al patrimonio? Desde el 1 de enero de 2027, sí. En 2026 la persona natural paga desde 72.000 UVT. Lo causado se sigue debiendo.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'se elimina el impuesto al patrimonio',
    'impuesto al patrimonio 2027',
    'impuesto al patrimonio 2026 personas naturales',
    'tabla impuesto al patrimonio 2026',
    '72.000 UVT patrimonio',
    'derogatoria impuesto al patrimonio',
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
    q: '¿Se elimina el impuesto al patrimonio?',
    a: 'Sí. La Ley 2646 de 2026 lo deroga desde el 1 de enero de 2027. El corte de 2027 ya no causa un impuesto nuevo.',
  },
  {
    q: '¿Está vigente el impuesto al patrimonio en Colombia?',
    a: 'En 2026 sí, para la persona natural con patrimonio líquido igual o superior a 72.000 UVT al 1 de enero. Desde el 1 de enero de 2027 deja de causarse. Lo causado antes se sigue debiendo.',
  },
  {
    q: '¿Quiénes deben declarar el impuesto al patrimonio en 2026?',
    a: 'La persona natural o la sucesión ilíquida con patrimonio líquido igual o superior a 72.000 UVT al 1 de enero de 2026. Con la UVT 2026 de $52.374, eso es $3.770.928.000.',
  },
  {
    q: '¿Cuál es la tabla del impuesto al patrimonio en 2026?',
    a: 'Hasta 72.000 UVT, 0%. Más de 72.000 y hasta 122.000 UVT, 0,5% sobre el exceso. Más de 122.000 y hasta 239.000 UVT, 1% más 250 UVT. Más de 239.000 UVT, 1,5% más 1.420 UVT. Esa tabla es del artículo 296-3 y aplica a 2026.',
  },
  {
    q: '¿Cuál es el umbral de la persona natural en 2026?',
    a: 'Patrimonio líquido igual o superior a 72.000 UVT al 1 de enero de 2026. Con la UVT 2026 de $52.374, eso es $3.770.928.000.',
  },
  {
    q: '¿Sigue vigente el umbral de 40.000 UVT?',
    a: 'No. Ese umbral venía del Decreto 1474 de 2025. La Corte Constitucional lo declaró inexequible. La DIAN no puede cobrar con esa cifra.',
  },
  {
    q: '¿Si ya pagué el impuesto de 2026, queda borrado en 2027?',
    a: 'No. La derogatoria no afecta las obligaciones causadas antes del 1 de enero de 2027. Lo causado se sigue debiendo.',
  },
  {
    q: '¿El 1 de enero de 2027 genera un impuesto nuevo?',
    a: 'No. Desde esa fecha el impuesto al patrimonio se deroga. El corte de 2027 ya no crea la obligación nueva.',
  },
];

export default function ImpuestoAlPatrimonioPage() {
  const downloads = resolveCatalogDownloads(['patrimonio-2026']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Impuesto al patrimonio"
      eyebrow="Patrimonio · 2026 se paga, 2027 se deroga"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      reviewedAt={REVIEWED_AT}
      lead={
        <p>
          Sí se elimina: desde el 1 de enero de 2027 el impuesto al patrimonio deja de
          causarse. En 2026 todavía puede nacer, y lo ya causado se sigue debiendo.
        </p>
      }
      answer={
        <>
          <p>
            En 2026, la persona natural revisa si su patrimonio líquido al{' '}
            <strong>1 de enero</strong> llegó a <strong>72.000 UVT</strong>. La UVT de ese año
            es <strong>$52.374</strong>, así que el umbral es{' '}
            <strong>$3.770.928.000</strong>.
          </p>
          <p>
            Desde el <strong>1 de enero de 2027</strong> el impuesto se deroga. Lo causado
            antes de esa fecha se sigue debiendo.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-3 text-base text-slate-600">
              El impuesto al patrimonio de la persona natural está en los artículos 292-3,
              294-3 y 296-3 del Estatuto Tributario. En 2026, el sujeto es quien al 1 de enero
              tenga patrimonio líquido igual o superior a 72.000 UVT. Con la UVT 2026 de
              $52.374, ese umbral es $3.770.928.000. En la base de la persona natural se
              excluyen las primeras 12.000 UVT de la casa o el apartamento de habitación.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El Decreto 1474 de 2025 había bajado ese umbral a 40.000 UVT. La Sentencia C-079
              de 2026 lo declaró inexequible. Esa cifra no se usa para liquidar ni para cobrar.
            </p>
            <p className="mt-3 text-base text-slate-600">
              El numeral 9 del artículo 166 de la Ley 2646 de 2026 deroga los artículos 292-3,
              294-3, 295-3, 296-3, 297-3 y 298-8 del Estatuto Tributario. El parágrafo
              transitorio dice:{' '}
              <em className="italic">
                «La derogatoria del impuesto al patrimonio no afectará las obligaciones
                tributarias causadas con anterioridad al 1 de enero de 2027»
              </em>
              . Sobre esas obligaciones siguen vigentes las normas sustanciales, de
              procedimiento y sancionatorias del momento de la causación, y las facultades de
              fiscalización y cobro de la DIAN.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Por eso el corte del 1 de enero de 2026 puede haber causado el impuesto, y el
              corte del 1 de enero de 2027 ya no causa uno nuevo. Pagar o deber el de 2026 es
              una obligación que la derogatoria deja viva.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Tabla del impuesto al patrimonio 2026</h2>
            <p className="mt-3 text-base text-slate-600">
              Artículo 296-3 del Estatuto Tributario. La tarifa es marginal sobre el
              patrimonio líquido gravable, en UVT de 2026.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Patrimonio líquido</th>
                    <th className="px-4 py-3">Tarifa</th>
                    <th className="px-4 py-3">Impuesto</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Hasta 72.000 UVT</td>
                    <td className="px-4 py-2.5">0%</td>
                    <td className="px-4 py-2.5">0</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de 72.000 y hasta 122.000 UVT</td>
                    <td className="px-4 py-2.5">0,5%</td>
                    <td className="px-4 py-2.5">(Base − 72.000 UVT) × 0,5%</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de 122.000 y hasta 239.000 UVT</td>
                    <td className="px-4 py-2.5">1%</td>
                    <td className="px-4 py-2.5">(Base − 122.000 UVT) × 1% + 250 UVT</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Más de 239.000 UVT</td>
                    <td className="px-4 py-2.5">1,5%</td>
                    <td className="px-4 py-2.5">(Base − 239.000 UVT) × 1,5% + 1.420 UVT</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-base text-slate-600">
              Con la UVT 2026 de $52.374, 122.000 UVT son $6.389.628.000 y 239.000 UVT son
              $12.517.386.000. La tabla que el artículo 296-3 preveía para 2027 ya no se
              aplica: la Ley 2646 deroga el impuesto desde el 1 de enero de 2027.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Antes y después</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Corte</th>
                    <th className="px-4 py-3">Persona natural</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de enero de 2026</td>
                    <td className="px-4 py-2.5">Umbral de 72.000 UVT de patrimonio líquido</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">Durante 2026</td>
                    <td className="px-4 py-2.5">Si se causó, la obligación sigue viva</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium">1 de enero de 2027</td>
                    <td className="px-4 py-2.5">El impuesto se deroga. No nace uno nuevo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Dos personas, dos respuestas</h2>
            <p className="mt-3 text-base text-slate-600">
              Elena tenía patrimonio líquido de más de 72.000 UVT el 1 de enero de 2026 y
              presentó el impuesto de ese año. En 2027 no queda libre de esa deuda si todavía
              debe un saldo. Lo que pagó no se convierte en un anticipo del año siguiente,
              porque en 2027 ese impuesto ya no se causa.
            </p>
            <p className="mt-3 text-base text-slate-600">
              Mateo tenía patrimonio líquido por debajo de 72.000 UVT el 1 de enero de 2026.
              Ese corte no le generó el impuesto de persona natural. El 1 de enero de 2027
              tampoco le genera uno nuevo, aunque su patrimonio haya subido.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no hay que mezclar</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                El Decreto 1474 de 2025 bajaba el umbral a 40.000 UVT. La Corte lo declaró
                inexequible. No se usa esa cifra.
              </li>
              <li>
                En 2026 hubo un régimen temporal para ciertas personas jurídicas, con umbral
                de 200.000 UVT al 1 de marzo. Esa regla es distinta de la persona natural.
              </li>
              <li>
                La ley deroga los artículos 292-3, 294-3, 295-3, 296-3, 297-3 y 298-8. La
                derogatoria no borra lo causado antes del 1 de enero de 2027.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Qué revisar si el impuesto de 2026 le aplica</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Patrimonio líquido al 1 de enero de 2026.</li>
              <li>Declaración presentada y pagos hechos.</li>
              <li>Saldo, intereses o requerimiento de la DIAN.</li>
              <li>Soportes de deudas y de bienes, por si hay fiscalización.</li>
            </ol>
            <p className="mt-3 text-base text-slate-600">
              El patrimonio bruto que se mira para declarar renta es otra cuenta. Esa está en{' '}
              <a
                href="/quien-declara-renta-colombia"
                className="font-medium text-brand-700 hover:underline"
              >
                quién declara renta
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <section className="mt-10">
          <h2 className="section-title--ruled">Lista de revisión</h2>
          <p className="mt-3 text-base text-slate-600">
            La lista dice qué revisar y qué obligación sigue en 2027. No liquida el formulario
            420.
          </p>
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar la lista del impuesto al patrimonio"
            lead="Marque cada punto. El archivo no calcula el impuesto."
            className="mt-4"
          />
        </section>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. Fuentes: Estatuto Tributario, artículos 292-3, 294-3, 295-3 y
          296-3; UVT 2026 de $52.374; Sentencia C-079 de 2026; Ley 2646 de 2026, artículo 166.
          No es asesoría.
        </p>
      }
    />
  );
}
