import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { UVT_2026, UVT_2027_PROYECTADA, formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const UVT_2025 = 49_799;

const PAGE_TITLE = 'Quién declara renta en Colombia 2026 y 2027';
const PAGE_DESCRIPTION =
  'Topes para declarar renta: año gravable 2025 (se declara en 2026) y proyección 2026/2027 con UVT. Personas naturales, IVA y sociedades. Guía práctica Contabilizalo.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'quién declara renta 2026',
    'topes declaración renta colombia',
    'declarar renta 2027',
    'patrimonio bruto UVT',
    'empresas declaración renta',
  ],
  alternates: { canonical: `${getSiteUrl()}/quien-declara-renta-colombia` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}/quien-declara-renta-colombia`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

type TopeRow = { concepto: string; uvt: string; pesos: string; nota?: string };

function topesAg2025(): TopeRow[] {
  const uvt = UVT_2025;
  const p1400 = 1400 * uvt;
  const p4500 = 4500 * uvt;
  return [
    {
      concepto: 'Patrimonio bruto al 31/12/2025',
      uvt: '> 4.500 UVT',
      pesos: formatPesos(p4500),
      nota: 'Art. 592 ET',
    },
    {
      concepto: 'Ingresos brutos del año 2025',
      uvt: '≥ 1.400 UVT',
      pesos: formatPesos(p1400),
      nota: 'Art. 592 ET',
    },
    {
      concepto: 'Consumos con tarjeta de crédito',
      uvt: '> 1.400 UVT',
      pesos: formatPesos(p1400),
      nota: 'Art. 594-3 ET',
    },
    {
      concepto: 'Compras y consumos totales',
      uvt: '> 1.400 UVT',
      pesos: formatPesos(p1400),
      nota: 'Art. 594-3 ET',
    },
    {
      concepto: 'Consignaciones, depósitos o inversiones',
      uvt: '> 1.400 UVT',
      pesos: formatPesos(p1400),
      nota: 'Art. 594-3 ET',
    },
    {
      concepto: 'Responsable de IVA a 31/12/2025',
      uvt: 'Sin tope',
      pesos: 'Obliga a declarar',
      nota: 'Art. 592 ET',
    },
  ];
}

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
    url: `${base}/quien-declara-renta-colombia`,
    inLanguage: 'es-CO',
    dateModified: '2026-12-09',
    author: { '@type': 'Organization', name: 'Contabilizalo.com' },
    publisher: {
      '@type': 'Organization',
      name: 'Contabilizalo.com',
      url: base,
    },
  };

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
              <a href="/consultas" className="hover:text-brand-600">
                Consultas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Quién declara renta</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Información útil</p>
          <h1 className="page-title mt-4">Quién declara renta en 2026 y 2027</h1>
          <p className="page-lead">
            La declaración que presentas en un año corresponde al <strong>año gravable
            anterior</strong>. Los topes se miden con la UVT de ese año gravable, no con la UVT
            del año en que presentas.
          </p>
        </header>

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <div className="mx-auto max-w-3xl">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-lg font-bold text-slate-900">Regla rápida</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                <strong>En 2026</strong> declaras el año gravable <strong>2025</strong> (UVT 2025 ={' '}
                {formatPesos(UVT_2025)}).
              </li>
              <li>
                <strong>En 2027</strong> declararás el año gravable <strong>2026</strong> (UVT 2026 ={' '}
                {formatPesos(UVT_2026)}).
              </li>
              <li>
                Basta con cumplir <strong>una</strong> de las condiciones (no todas) para estar
                obligado.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">
              Personas naturales — declaras en 2026 (AG 2025)
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Fuente: DIAN (abecé renta AG 2025) y arts. 592 / 594-3 del Estatuto Tributario.
              Cifras con UVT {formatPesos(UVT_2025)}.
            </p>
            <TopesTable rows={topesAg2025()} />
          </section>

          <ShareBar
            title={PAGE_TITLE}
            url="/quien-declara-renta-colombia"
            lead="Comparte esta consulta"
          />

          <section className="mt-10">
            <h2 className="section-title--ruled">
              Personas naturales — declararás en 2027 (AG 2026)
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Mismos topes en UVT, convertidos con UVT 2026 ({formatPesos(UVT_2026)}, Res. DIAN
              000238/2025). El calendario exacto de vencimientos lo publica la DIAN cada año.
            </p>
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50/90 p-4 text-sm leading-relaxed text-amber-950">
              Estos topes siguen vigentes. El 21 de diciembre de 2026 el Congreso aprobó la Ley
              de Rescate Económico, que bajaría el umbral de ingresos a 1.040 UVT y añadiría
              otras condiciones. Al 22 de diciembre esa ley no está sancionada ni publicada, así
              que 1.400 UVT sigue siendo la regla. Detalle:{' '}
              <a href="/reforma-tributaria-colombia" className="font-medium underline">
                reforma tributaria 2026
              </a>
              .
            </p>
            <TopesTable rows={topesAg2026()} />
            <p className="mt-3 text-sm text-slate-500">
              UVT 2027 sigue en <strong>proyecto</strong> ({formatPesos(UVT_2027_PROYECTADA)};
              DIAN 25-nov-2026, sin resolución definitiva al 15-dic-2026). Solo afectará topes del
              año gravable 2027 (declaración en 2028) cuando salga la resolución. Ver{' '}
              <a href="/valor-uvt-colombia" className="font-medium text-brand-700 hover:underline">
                valor UVT
              </a>
              .
            </p>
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
                planifica la declaración del AG 2025 en 2026 y la del AG 2026 en 2027.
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
                Medir topes del AG 2025 con la UVT 2026 (infla el límite y puedes creer que no
                declaras).
              </li>
              <li>
                Confundir patrimonio bruto con patrimonio líquido (deudas no se restan para el
                tope de patrimonio bruto).
              </li>
              <li>
                Olvidar que ser responsable de IVA al cierre del año gravable obliga a declarar
                aunque no superes ingresos.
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
                SMMLV 2027 anunciado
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
              ¿Si gano exactamente 1.400 UVT debo declarar?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              En ingresos brutos la norma habla de iguales o superiores a 1.400 UVT. En
              patrimonio y varios topes del 594-3 la redacción es “superior”. Revisa el artículo
              exacto o confirma con tu contador.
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
