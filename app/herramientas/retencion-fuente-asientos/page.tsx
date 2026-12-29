import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import RetencionAsientosApp from '@/components/RetencionAsientosApp';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { formatPesos } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Contabilización de una compra con IVA y retención en la fuente';
const PAGE_DESCRIPTION =
  'Calcula la retención y arma el asiento de una compra con IVA. Sirve si buscas régimen común o responsable de IVA.';

const BASE = 1_200_000;
const IVA = 228_000;
const RETE = 30_000;
const NETO = BASE + IVA - RETE;

const FAQ = [
  {
    q: '¿Cómo sé cuánto me retienen?',
    a: 'Indica el concepto y la calidad de quien paga y de quien cobra. La herramienta aplica la tarifa y dice si la retención procede.',
  },
  {
    q: '¿Una sociedad le retiene a otra sociedad?',
    a: `Sí, si quien paga es agente de retención y la base llega al mínimo. En una compra de ${formatPesos(BASE)} entre declarantes, la retención es el 2,5%: ${formatPesos(RETE)}. Dos responsables de IVA no se practican reteIVA entre sí.`,
  },
  {
    q: '¿A un no declarante se le retiene distinto?',
    a: 'En compras generales, la persona natural no declarante soporta 3,5%. En servicios generales, soporta 6%, mientras no supere 3.300 UVT en el año con el mismo agente.',
  },
  {
    q: '¿Cómo se contabiliza la retención en la fuente en una compra?',
    a: `El comprador debita el inventario o el gasto y, si es responsable de IVA, el IVA descontable en la cuenta 2408. Acredita la retención en el auxiliar de la 2365 y el neto al proveedor. En el ejemplo, la retención es ${formatPesos(RETE)} y el neto es ${formatPesos(NETO)}.`,
  },
  {
    q: '¿Cómo se contabiliza la retención en la fuente en una venta?',
    a: 'El vendedor acredita el ingreso y el IVA generado en la 2408. Debita el neto y la retención sufrida en la cuenta 135515.',
  },
  {
    q: '¿La retención en la fuente se calcula sobre el IVA?',
    a: 'La retención de renta se calcula sobre la base, sin el IVA, cuando el impuesto está discriminado. La reteIVA se calcula sobre el IVA, al 15%, y solo si quien compra es agente de retención de IVA.',
  },
  {
    q: '¿El ICA se calcula con una tarifa nacional?',
    a: 'El ICA es municipal. La reteICA es opcional: escribes la tarifa del municipio. El contribuyente del SIMPLE no la sufre ni la practica.',
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'contabilización de una compra con IVA y retención en la fuente',
    'contabilización de compras con retenciones',
    'cómo contabilizar retención en la fuente',
    'asiento contable de una compra con IVA y retención',
    'régimen común compra a régimen común',
    'responsable de IVA le compra a responsable de IVA',
    'régimen común compra a régimen simplificado',
    'contabilización de una venta con IVA y retención en la fuente',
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
        'Contabilización de compras con retenciones',
        'Régimen común compra a régimen común',
        'Responsable de IVA le compra a responsable de IVA',
        'Asiento contable de una compra con IVA y retención',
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
          <p className="eyebrow">Herramienta gratis · retención y asiento</p>
          <h1 className="page-title mt-4">{PAGE_TITLE}</h1>
          <p className="page-lead">
            En una compra de {formatPesos(BASE)} más IVA del 19%, entre dos responsables de
            IVA que declaran renta, la retención es {formatPesos(RETE)} y el proveedor recibe{' '}
            {formatPesos(NETO)}. El régimen común hoy se llama responsable de IVA, y el
            simplificado, no responsable. La herramienta mira quién paga y quién cobra antes
            de armar el asiento.
          </p>
        </header>

        <div className="mx-auto max-w-4xl">
          <RetencionAsientosApp />

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="Tabla de retención en la fuente (Excel)"
              lead="La tabla trae las bases y las tarifas. La herramienta usa esas reglas según quién paga y quién cobra."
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
              2,5% sobre la base ({formatPesos(RETE)}). Las dos partes son sociedades
              declarantes y responsables de IVA. Ninguna es gran contribuyente, así que no hay
              reteIVA. La base supera 10 UVT.
            </p>
            <JournalTable
              rows={[
                {
                  cuenta: '1435',
                  nombre: 'Mercancías no fabricadas por la empresa',
                  debito: BASE,
                  credito: 0,
                },
                {
                  cuenta: '2408',
                  nombre: 'IVA descontable',
                  debito: IVA,
                  credito: 0,
                },
                {
                  cuenta: '236540',
                  nombre: 'Retención en la fuente, compras',
                  debito: 0,
                  credito: RETE,
                },
                {
                  cuenta: '2205',
                  nombre: 'Proveedores nacionales',
                  debito: 0,
                  credito: NETO,
                },
              ]}
            />
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Los débitos y los créditos suman {formatPesos(BASE + IVA)}. El proveedor recibe{' '}
              {formatPesos(NETO)}. Los {formatPesos(RETE)} quedan en la 236540 hasta que el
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
                  nombre: 'Retención en la fuente',
                  debito: RETE,
                  credito: 0,
                },
                {
                  cuenta: '4135',
                  nombre: 'Comercio al por mayor y al por menor',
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
              La herramienta muestra este asiento junto al del comprador. Si procede reteIVA
              o reteICA, esas retenciones quedan al débito, como saldo a favor. Si el vendedor
              es autorretenedor, el cliente paga la factura completa y el vendedor registra la
              autorretención en la 135515 y en la 2365.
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
              <li>Elige el concepto del pago.</li>
              <li>Indica quién paga y quién cobra.</li>
              <li>Marca si cada parte es responsable de IVA y escribe el valor antes de IVA.</li>
              <li>Si el municipio lo pide, activa la reteICA y escribe la tarifa.</li>
              <li>Lee el motivo, el valor retenido y los dos asientos. El CSV queda listo para Excel.</li>
            </ol>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Marco jurídico de la retención y del IVA</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La retención de renta se practica sobre el pago o abono en cuenta. Cuando la
              factura discrimina el IVA, ese impuesto se resta de la base, porque el vendedor
              lo recauda y lo declara aparte. La base mínima de compras generales es 10 UVT,
              según el Decreto 572 de 2025, que modificó el artículo 1.2.4.9.1 del Decreto 1625
              de 2016. Con la UVT de 2027, $55.673, son $557.000.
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
              {formatPesos(IVA)} serían {formatPesos(34_200)}.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El agente de retención de IVA está en el artículo 437-2. La herramienta practica
              reteIVA cuando quien compra es gran contribuyente o entidad estatal, o cuando un
              responsable de IVA le compra a un contribuyente del SIMPLE. Entre grandes
              contribuyentes no se practica. Por debajo de la cuantía mínima, tampoco.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El artículo 911, modificado por el artículo 76 de la Ley 2646 de 2026, deja al
              SIMPLE por fuera de la retención de renta y de ICA, como comprador y como
              vendedor. Quien le vende a un contribuyente del SIMPLE ya no tiene la
              autorretención que ordenaba el texto anterior.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Las cuentas del ejemplo siguen el Decreto 2650 de 1993: 2408 para el IVA, 236540
              para la retención de compras, 135515 para la retención sufrida, 135517 para el
              IVA retenido y 135518 para el ICA retenido. El auxiliar de cada empresa puede
              cambiar. El nombre de la cuenta tiene que coincidir con el hecho.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">ICA y reteICA</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El ICA lo cobra el municipio. La reteICA la practica quien paga, si en ese
              municipio es agente y la operación supera la base. La tarifa depende de la
              actividad. En el asiento del comprador, la reteICA va a la cuenta 2368. El
              vendedor la registra en la 135518.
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
              Retención en la fuente: quién retiene y tarifas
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
            Tributario, artículos 383, 437-1, 437-2 y 911; Ley 2646 de 2026, artículos 53 y 76;
            Decreto 1625 de 2016, artículos 1.2.4.9.1 y 1.2.6.4;
            Decreto 572 de 2025, base mínima de compras de 10 UVT. Las cuentas del ejemplo
            siguen el PUC de comerciantes, Decreto 2650 de 1993.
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
