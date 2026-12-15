import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import RetencionAsientosApp from '@/components/RetencionAsientosApp';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { TAX_JOURNAL_META } from '@/lib/herramientas/retencion-asientos';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Contabilización de IVA, retefuente y reteICA (asientos)';
const PAGE_DESCRIPTION =
  'Sugiere asientos contables con IVA, retención en la fuente, reteIVA e ICA/reteICA Bogotá (opcional). Montos, cuentas PUC y CSV gratis. Orientativo.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'asiento iva',
    'contabilización retención en la fuente',
    'asiento retefuente',
    'reteiva contabilización',
    'reteica bogotá',
    'asiento ica bogotá',
    'iva descontable asiento',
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
};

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
      url: `${base}/herramientas/retencion-fuente-asientos`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cómo se contabiliza el IVA en una compra?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'En el asiento pedagógico del comprador: se debita el gasto o inventario por la base, se debita el IVA descontable y se acreditan el neto a pagar al proveedor y las retenciones practicadas (retefuente, reteIVA, reteICA si aplican).',
          },
        },
        {
          '@type': 'Question',
          name: '¿El ICA es nacional?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. El ICA es territorial. En esta herramienta el bloque ICA/reteICA es opcional y está orientado a Bogotá; debes usar la tarifa CIIU oficial de la Secretaría Distrital de Hacienda.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué es el ICA neto?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Es la diferencia entre el ICA causado sobre la base y la reteICA que te practicaron (o que practicaste). Ayuda a ver el saldo a cruzar contra el impuesto por pagar.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Estas tarifas son oficiales DIAN?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Son presets editables con fines didácticos. Confirma sujetos, bases mínimas y porcentajes vigentes en la norma y en tu caso concreto.',
          },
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
            <li className="text-gray-600">Asientos con impuestos</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">
            Contabilización de IVA, retefuente y reteICA: asientos sugeridos
          </h1>
          <p className="page-lead">
            Arma el asiento de una compra o venta con IVA, retención en la fuente y reteIVA. Si
            operas en Bogotá, activa ICA y reteICA (tarifas editables) y mira el ICA neto. Revisión{' '}
            {TAX_JOURNAL_META.reviewedAt}.
          </p>
        </header>

        <div className="mx-auto max-w-4xl">
          <RetencionAsientosApp />

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="Tabla de retención en la fuente (Excel)"
              lead="Complementa el asiento con la tabla de tarifas / UVT para contrastar el % de retefuente que usaste."
              className="mt-8"
            />
          ) : null}

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Qué hace esta herramienta</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Parte de una <strong>base gravable</strong>, aplica el <strong>IVA</strong> que indiques
              y, si las marcas, calcula <strong>retefuente</strong> (sobre la base),{' '}
              <strong>reteIVA</strong> (sobre el IVA) y, en modo Bogotá, <strong>ICA</strong> y{' '}
              <strong>reteICA</strong>. Luego propone un asiento con cuentas tipo PUC comerciantes y
              permite exportar CSV.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El ICA <strong>no es nacional</strong>: por defecto el flujo es solo DIAN (IVA +
              retenciones nacionales). Bogotá es un complemento explícito para quien necesita ver
              reteICA e ICA neto.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Cómo usarla</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Elige vista comprador o vendedor.</li>
              <li>Escribe la base (antes de IVA) y la tarifa de IVA.</li>
              <li>Activa retefuente / reteIVA y ajusta los % (presets solo orientativos).</li>
              <li>Si aplica Bogotá: activa ICA y/o reteICA y pon la tarifa por mil de tu CIIU.</li>
              <li>Revisa el cuadre, el ICA neto y descarga el CSV si lo necesitas en Excel.</li>
            </ol>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Cómo se contabiliza el IVA en una compra?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Débito a gasto/inventario (base), débito a IVA descontable, crédito al proveedor por el
              neto y créditos a las retenciones que practicaste.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿El ICA es nacional?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Es territorial. Aquí el bloque ICA/reteICA es opcional y pensado para Bogotá;
              consulta la tarifa oficial por actividad.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Qué es el ICA neto?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              ICA causado menos reteICA de la operación. Orientativo para cruzar anticipos contra el
              impuesto por pagar.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Puedo usar estos % en mi declaración?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Solo como guía de aprendizaje. Valida sujetos, bases mínimas UVT y tarifas vigentes
              (DIAN / distrito) con tu contador.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a href="/herramientas/puc" className="font-medium text-brand-700 hover:underline">
              PUC online
            </a>
            {' · '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Convertidor UVT
            </a>
            {' · '}
            <a
              href="/herramientas/calendario-tributario"
              className="font-medium text-brand-700 hover:underline"
            >
              Calendario DIAN
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Todas las herramientas
            </a>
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
