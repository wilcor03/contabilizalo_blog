import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import RetencionAsientosApp from '@/components/RetencionAsientosApp';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Contabilización de la retención en la fuente con IVA';
const PAGE_DESCRIPTION =
  'Contabiliza una compra o una venta con IVA y retención en la fuente. El ejemplo muestra débitos, créditos y el neto a pagar. Incluye reteIVA.';

const BASE = 1_000_000;
const IVA = 190_000;
const RETE = 25_000;
const NETO = BASE + IVA - RETE;

const FAQ = [
  {
    q: '¿Cómo se contabiliza la retención en la fuente en una compra?',
    a: `El comprador que practica la retención debita la base y el IVA descontable. Acredita la retención en la cuenta 2365 y el neto al proveedor. En el ejemplo de ${formatPesos(BASE)} más IVA del 19% y retefuente del 2,5%, la retención es ${formatPesos(RETE)} y el neto a pagar es ${formatPesos(NETO)}.`,
  },
  {
    q: '¿Cómo se contabiliza la retención en la fuente en una venta?',
    a: `El vendedor acredita el ingreso y el IVA generado. Debita el neto que le van a pagar y la retención que le practicaron, en la cuenta 135515. Esa retención queda a su favor para cruzarla en la declaración de renta.`,
  },
  {
    q: '¿La retención en la fuente se calcula sobre el IVA?',
    a: 'La retención de renta se calcula sobre la base, sin el IVA, cuando el impuesto está discriminado en la factura. La reteIVA es otra retención: se calcula sobre el IVA, y la tarifa general es el 15% de ese impuesto.',
  },
  {
    q: '¿Cómo se contabiliza el IVA en una compra?',
    a: 'Si el comprador es responsable de IVA, el impuesto de la compra gravada va al débito de la cuenta 135530, IVA descontable. El valor antes de IVA va al gasto, al costo o al inventario.',
  },
  {
    q: '¿Cómo se contabiliza el pago de la retención a la DIAN?',
    a: 'Cuando el agente retenedor paga, debita la cuenta 2365, retención en la fuente por pagar, y acredita bancos. Ese asiento es posterior al de la compra. La herramienta arma el asiento de la compra o de la venta.',
  },
  {
    q: '¿El ICA se contabiliza igual en todo el país?',
    a: 'El ICA es un impuesto territorial. En la herramienta, el bloque de ICA y reteICA es opcional y está pensado para Bogotá. La tarifa depende de la actividad y se consulta en la Secretaría Distrital de Hacienda.',
  },
  {
    q: '¿Puedo usar estos porcentajes en mi declaración?',
    a: 'Los porcentajes de la herramienta son editables y sirven para aprender el asiento. La tarifa, la base mínima y la calidad de agente retenedor se confirman en la norma y en el RUT de cada parte.',
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'contabilización retención en la fuente',
    'asiento contable retención en la fuente',
    'cómo contabilizar la retención en la fuente',
    'contabilización de una compra con IVA y retención en la fuente',
    'contabilización de una venta con IVA y retención en la fuente',
    'asiento contable IVA',
    'contabilización reteIVA',
    'asiento retefuente',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/retencion-fuente-asientos` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/retencion-fuente-asientos`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
  },
};

function JournalTable({
  rows,
}: {
  rows: readonly { cuenta: string; nombre: string; debito: number; credito: number }[];
}) {
  const debito = rows.reduce((sum, row) => sum + row.debito, 0);
  const credito = rows.reduce((sum, row) => sum + row.credito, 0);
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500 sm:text-xs">
          <tr>
            <th className="px-2 py-2 sm:px-4 sm:py-3">Cuenta</th>
            <th className="px-2 py-2 sm:px-4 sm:py-3">Nombre</th>
            <th className="px-2 py-2 text-right sm:px-4 sm:py-3">Débito</th>
            <th className="px-2 py-2 text-right sm:px-4 sm:py-3">Crédito</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.cuenta} className="border-t border-slate-100">
              <td className="px-2 py-2 font-medium text-slate-900 sm:px-4 sm:py-2.5">{row.cuenta}</td>
              <td className="px-2 py-2 text-slate-600 sm:px-4 sm:py-2.5">{row.nombre}</td>
              <td className="whitespace-nowrap px-2 py-2 text-right sm:px-4 sm:py-2.5">
                {row.debito ? formatPesos(row.debito) : '—'}
              </td>
              <td className="whitespace-nowrap px-2 py-2 text-right sm:px-4 sm:py-2.5">
                {row.credito ? formatPesos(row.credito) : '—'}
              </td>
            </tr>
          ))}
          <tr className="border-t border-slate-200 bg-slate-50 font-semibold">
            <td className="px-2 py-2 sm:px-4 sm:py-2.5" colSpan={2}>
              Totales
            </td>
            <td className="whitespace-nowrap px-2 py-2 text-right sm:px-4 sm:py-2.5">
              {formatPesos(debito)}
            </td>
            <td className="whitespace-nowrap px-2 py-2 text-right sm:px-4 sm:py-2.5">
              {formatPesos(credito)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function RetencionFuenteAsientosPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const excelDownloads = resolveCatalogDownloads(['tabla-retencion-fuente']);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: [
        'Contabilización retención en la fuente',
        'Asiento contable retención en la fuente',
        'Asiento de IVA y retefuente',
      ],
      url: `${base}/herramientas/retencion-fuente-asientos`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
      isAccessibleForFree: true,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Herramientas', item: `${base}/herramientas` },
        {
          '@type': 'ListItem',
          position: 3,
          name: PAGE_TITLE,
          item: `${base}/herramientas/retencion-fuente-asientos`,
        },
      ],
    },
  ];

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
              <a href="/herramientas" className="hover:text-brand-600">
                Herramientas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Retención en la fuente</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · para aprender el asiento</p>
          <h1 className="page-title mt-4">Contabilización de la retención en la fuente con IVA</h1>
          <p className="page-lead">
            En una compra de {formatPesos(BASE)} más IVA del 19%, con retención del 2,5%, el
            comprador registra {formatPesos(RETE)} de retención y paga {formatPesos(NETO)} al
            proveedor. La herramienta arma ese asiento, el de la venta, y deja ver reteIVA y
            reteICA cuando aplican.
          </p>
        </header>

        <div className="mx-auto max-w-4xl">
          <RetencionAsientosApp />

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="Tabla de retención en la fuente (Excel)"
              lead="La tarifa del asiento sale del concepto. La tabla trae las bases y los porcentajes para contrastar el 2,5% del ejemplo."
              className="mt-8"
            />
          ) : null}

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Qué se registra en el asiento</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La retención en la fuente es un anticipo del impuesto. Quien compra y actúa como
              agente retenedor descuenta ese valor al pagar y lo declara. Quien vende recibe
              menos plata y deja la retención como un saldo a favor.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El asiento separa tres cifras: la base, el IVA y la retención. La base es el
              valor antes de IVA. Sobre esa base se calcula la retefuente. El IVA tiene su
              propia cuenta, y la reteIVA, cuando procede, se calcula sobre el IVA.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">
              Ejemplo: compra con IVA y retención en la fuente
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Compra de {formatPesos(BASE)}, IVA del 19% ({formatPesos(IVA)}) y retención del
              2,5% sobre la base ({formatPesos(RETE)}). El 2,5% es la tarifa de compras
              generales cuando el vendedor declara renta. La base mínima de esas compras es 10
              UVT. Este ejemplo la supera, así que la retención sí entra al asiento.
            </p>
            <JournalTable
              rows={[
                {
                  cuenta: '5195',
                  nombre: 'Gasto, costo o inventario',
                  debito: BASE,
                  credito: 0,
                },
                {
                  cuenta: '135530',
                  nombre: 'IVA descontable',
                  debito: IVA,
                  credito: 0,
                },
                {
                  cuenta: '2365',
                  nombre: 'Retención en la fuente por pagar',
                  debito: 0,
                  credito: RETE,
                },
                {
                  cuenta: '2205',
                  nombre: 'Proveedores, neto a pagar',
                  debito: 0,
                  credito: NETO,
                },
              ]}
            />
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Los débitos y los créditos suman {formatPesos(BASE + IVA)}. El proveedor recibe{' '}
              {formatPesos(NETO)}. Los {formatPesos(RETE)} quedan en la 2365 hasta que el
              agente los pague a la DIAN.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">
              El mismo caso, visto desde el vendedor
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El vendedor registra la venta completa. La retención no baja el ingreso: baja lo
              que el cliente le debe y queda como anticipo de renta.
            </p>
            <JournalTable
              rows={[
                {
                  cuenta: '1305',
                  nombre: 'Clientes, neto a cobrar',
                  debito: NETO,
                  credito: 0,
                },
                {
                  cuenta: '135515',
                  nombre: 'Retención en la fuente a favor',
                  debito: RETE,
                  credito: 0,
                },
                {
                  cuenta: '4135',
                  nombre: 'Ingreso por la venta',
                  debito: 0,
                  credito: BASE,
                },
                {
                  cuenta: '2408',
                  nombre: 'IVA generado',
                  debito: 0,
                  credito: IVA,
                },
              ]}
            />
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              En la herramienta, la vista vendedor arma este asiento. Si activas reteIVA o
              reteICA, esas retenciones también quedan al débito, como saldo a favor.
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Cómo usar la herramienta</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Elige si el asiento es del comprador o del vendedor.</li>
              <li>Escribe la base, antes de IVA, y la tarifa de IVA.</li>
              <li>Activa la retefuente y escribe el porcentaje del concepto.</li>
              <li>Activa reteIVA solo si quien compra es agente de retención de IVA.</li>
              <li>Si la operación es en Bogotá, puedes activar ICA y reteICA.</li>
              <li>Revisa que débitos y créditos cuadren, y descarga el CSV si lo vas a pasar a Excel.</li>
            </ol>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Marco jurídico de la retención y del IVA</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La retención de renta se practica sobre el pago o abono en cuenta. Cuando la
              factura discrimina el IVA, ese impuesto se resta de la base, porque el vendedor
              lo recauda y lo declara aparte. La base mínima de compras generales es 10 UVT,
              según el Decreto 572 de 2025, que modificó el artículo 1.2.4.9.1 del Decreto 1625
              de 2016. Esa base volvió a regir desde el 1 de julio de 2026.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              La retención de IVA está en el artículo 437-1 del Estatuto Tributario. El
              artículo dice:{' '}
              <em className="italic">
                «En aquellos pagos en los que no exista una retención en la fuente especial
                establecida mediante decreto reglamentario, será aplicable la tarifa del quince
                por ciento (15%)»
              </em>
              . Esa tarifa se aplica sobre el IVA facturado. En el ejemplo, el 15% de{' '}
              {formatPesos(IVA)} serían {formatPesos(28_500)}.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El agente de retención de IVA está en el artículo 437-2. Entre agentes de
              retención de IVA, y por debajo de la cuantía mínima, la retención de IVA no se
              practica. Por eso la herramienta deja la reteIVA apagada hasta que la actives.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Las cuentas 2365, 135515, 2408 y 135530 son las del PUC de comerciantes que usa
              el ejemplo. El auxiliar exacto puede cambiar en el plan de cuentas de cada
              empresa. El nombre de la cuenta es lo que debe coincidir con el hecho económico.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">ICA y reteICA en Bogotá</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El ICA lo cobra el municipio o el distrito. En Bogotá, la reteICA la practica
              quien paga, según la tarifa de la actividad del vendedor. En el asiento del
              comprador aparece la reteICA por pagar. El gasto de ICA del vendedor es un
              asiento de él, no del comprador.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El ICA neto de la herramienta es el ICA de la operación menos la reteICA. Sirve
              para ver qué parte del impuesto queda por pagar después del anticipo.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Para seguir aprendiendo a contabilizar</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El asiento se entiende mejor cuando ya se distingue el débito del crédito. La
              clase{' '}
              <a
                href="/curso-gratis/contabilidad-basica/que-son-asientos-contables"
                className="font-medium text-brand-700 hover:underline"
              >
                cómo se arma un asiento contable
              </a>{' '}
              explica ese orden. La compra entre responsables de IVA está en{' '}
              <a
                href="/curso-gratis/contabilidad-basica/regimen-comun-compra-a-regimen-comun"
                className="font-medium text-brand-700 hover:underline"
              >
                compra entre responsables de IVA
              </a>
              . El curso completo, gratis, empieza en{' '}
              <a
                href="/curso-gratis/contabilidad-basica"
                className="font-medium text-brand-700 hover:underline"
              >
                contabilidad, Excel y tributaria
              </a>
              .
            </p>
            <p className="mt-4">
              <a href="/curso-gratis/contabilidad-basica" className="btn-primary">
                Empezar el curso de contabilidad
              </a>
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">{item.q}</h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a href="/retencion-en-la-fuente" className="font-medium text-brand-700 hover:underline">
              Retención en la fuente
            </a>
            {' · '}
            <a
              href="/contabilizacion-de-compra-de-inventario"
              className="font-medium text-brand-700 hover:underline"
            >
              Compra de mercancías
            </a>
            {' · '}
            <a
              href="/contabilizacion-de-arrendamiento"
              className="font-medium text-brand-700 hover:underline"
            >
              Arrendamiento
            </a>
            {' · '}
            <a
              href="/como-declarar-la-retencion-en-la-fuente-paso-a-paso-formulario-350-dian"
              className="font-medium text-brand-700 hover:underline"
            >
              Formulario 350
            </a>
            {' · '}
            <a href="/herramientas/puc" className="font-medium text-brand-700 hover:underline">
              PUC online
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
            </a>
          </p>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Herramienta educativa. No es asesoría contable ni tributaria. Fuentes: Estatuto
            Tributario, artículos 437-1 y 437-2; Decreto 1625 de 2016, artículo 1.2.4.9.1;
            Decreto 572 de 2025, base mínima de compras de 10 UVT. Las cuentas del ejemplo
            siguen el PUC de comerciantes.
          </p>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
