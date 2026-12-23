import type { Metadata } from 'next';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import ConsultaGuideShell, { GUIA_REVIEWED_AT } from '@/components/ConsultaGuideShell';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { getSiteUrl } from '@/lib/siteUrl';

const PATH = '/documento-soporte-dian';
const PAGE_TITLE = 'Documento soporte DIAN: cuándo se genera y qué debe tener';
const PAGE_DESCRIPTION =
  'Documento soporte DIAN en compras a no obligados a facturar: quién lo genera, requisitos, CUDS y diferencia con el documento equivalente. Guía 2026.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'documento soporte dian',
    'documento soporte dian paso a paso',
    'documento soporte electrónico dian',
    'documento soporte dian resolucion',
    'documento soporte no obligados a facturar',
  ],
  alternates: { canonical: `${getSiteUrl()}${PATH}` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'article',
    locale: 'es_CO',
    url: `${getSiteUrl()}${PATH}`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

const FAQ = [
  {
    q: '¿Quién genera el documento soporte?',
    a: 'El adquirente. Si es facturador electrónico, lo genera y lo transmite a la DIAN. El vendedor no obligado a facturar no es quien lo expide en ese caso.',
  },
  {
    q: '¿El documento soporte es lo mismo que el documento equivalente?',
    a: 'No. El documento equivalente reemplaza la factura en casos previstos por la norma. El documento soporte respalda costos, deducciones o IVA descontable cuando le compras a quien no está obligado a facturar.',
  },
  {
    q: '¿Un Excel sirve como documento soporte DIAN?',
    a: 'El Excel de Contabilizalo sirve para registrar la compra. Si generas el documento en físico, también trae una plantilla imprimible. Si eres facturador electrónico, el documento válido es el electrónico transmitido y validado, con CUDS.',
  },
  {
    q: '¿Se puede juntar varias compras de la misma persona?',
    a: 'Sí. El facturador electrónico puede generar el documento por cada operación o por las compras acumuladas de la semana con el mismo proveedor.',
  },
];

export default function DocumentoSoporteDianPage() {
  const formato = resolveCatalogDownloads(['documento-soporte-dian']);
  return (
    <ConsultaGuideShell
      path={PATH}
      crumb="Documento soporte"
      eyebrow="DIAN · compras a no obligados"
      title={PAGE_TITLE}
      description={PAGE_DESCRIPTION}
      lead={
        <p>
          Si le compras a alguien que no está obligado a facturar, el soporte de esa compra lo
          armas tú. Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
      answer={
        <>
          <p>
            El <strong>documento soporte</strong> lo genera el comprador cuando adquiere bienes
            o servicios de un sujeto no obligado a expedir factura o documento equivalente, y
            necesita respaldar el costo, la deducción o el IVA descontable.
          </p>
          <p>
            Si el comprador es facturador electrónico, el documento es electrónico y se
            transmite a la DIAN. La fecha del documento es la fecha de la operación.
          </p>
        </>
      }
      beforeAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Cuándo aplica</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                Compras a una persona no obligada a facturar, por ejemplo ciertos casos de
                persona natural no responsable de IVA, según las reglas de facturación.
              </li>
              <li>
                El obligado a generarlo y transmitirlo es el adquirente facturador electrónico
                que necesita ese soporte. Resolución DIAN 000227 de 2025, artículo 1.5.2.2.2.
              </li>
              <li>
                El no obligado a facturar que a su vez compra a otro no obligado puede generarlo
                en físico, sin transmitirlo, y conservarlo por si la DIAN lo pide.
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Requisitos del documento</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Llamarse documento soporte en adquisiciones efectuadas a no obligados a facturar.</li>
              <li>Fecha de la operación, igual a la fecha de generación.</li>
              <li>Nombre o razón social y NIT del vendedor y del comprador.</li>
              <li>Número, rango y vigencia de la numeración autorizada por la DIAN.</li>
              <li>Descripción específica del bien o servicio.</li>
              <li>Valor total, con el IVA discriminado cuando corresponda.</li>
              <li>Firma del emisor, formato electrónico y CUDS, cuando se genera en electrónico.</li>
            </ol>
            <p className="mt-3 text-sm text-slate-500">
              Requisitos del artículo 1.5.2.2.3 de la Resolución 000227 de 2025 y del artículo
              1.6.1.4.12 del Decreto 1625 de 2016.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Paso a paso para el facturador electrónico</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Confirma que el vendedor no está obligado a facturar esa operación.</li>
              <li>Solicita la numeración del documento soporte antes de usarla.</li>
              <li>Genera el documento en la fecha de la compra.</li>
              <li>
                Si acumulas, hazlo solo con el mismo proveedor y dentro de la misma semana.
              </li>
              <li>Transmite para validación de la DIAN y guarda el CUDS.</li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Formato Excel de apoyo</h2>
            <p className="mt-3 text-base text-slate-600">
              El archivo reúne la compra el mismo día: vendedor, identificación, descripción,
              valor e IVA. Si generas el documento en físico, trae una hoja para imprimir con la
              denominación y los datos del artículo 1.5.2.6.1. Si transmites a la DIAN, el Excel
              queda como control y ahí anotas el consecutivo y el CUDS.
            </p>
            <CatalogDownloadCta
              items={formato}
              heading="Formato documento soporte en Excel"
              lead="Registro de compras y plantilla física. No transmite a la DIAN ni genera el CUDS."
              className="mt-4"
            />
            <p className="mt-3 text-sm text-slate-500">
              Guía del archivo:{' '}
              <a
                href="/formato-documento-soporte-dian-excel"
                className="font-medium text-brand-700 hover:underline"
              >
                formato documento soporte DIAN en Excel
              </a>
              .
            </p>
          </section>
        </>
      }
      afterAd={
        <>
          <section className="mt-10">
            <h2 className="section-title--ruled">Qué no es documento soporte</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-600">
              <li>
                No es el{' '}
                <a
                  href="/documento-equivalente-a-factura"
                  className="font-medium text-brand-700 hover:underline"
                >
                  documento equivalente a factura
                </a>
                .
              </li>
              <li>
                No es el{' '}
                <a
                  href="/formato-documento-equivalente-factura-excel"
                  className="font-medium text-brand-700 hover:underline"
                >
                  formato Excel de documento equivalente
                </a>
                . Ese archivo es de práctica contable.
              </li>
              <li>
                El{' '}
                <a
                  href="/formato-documento-soporte-dian-excel"
                  className="font-medium text-brand-700 hover:underline"
                >
                  Excel de documento soporte
                </a>{' '}
                prepara la compra. El facturador electrónico sigue obligado a generar, transmitir
                y conservar el documento validado.
              </li>
              <li>
                No es la nómina electrónica. El documento de pago de nómina es otro soporte, con
                su propio plazo:{' '}
                <a
                  href="/nomina-electronica-plazos"
                  className="font-medium text-brand-700 hover:underline"
                >
                  plazos de nómina electrónica
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Si el documento sale tarde</h2>
            <p className="mt-3 text-base text-slate-600">
              La DIAN, en el Concepto 012666 de 2026, reiteró que el documento se genera en la
              fecha de la operación. Generarlo después es un incumplimiento formal. Ese mismo
              concepto recoge que la extemporaneidad no borra por sí sola el costo, la
              deducción o el descontable si se prueba que la operación ocurrió en el periodo,
              sin perjuicio de la sanción del deber formal.
            </p>
          </section>
        </>
      }
      faq={FAQ}
      note={
        <p>
          Guía de consulta. No reemplaza la habilitación ni el anexo técnico de la DIAN.
          Revisión: {GUIA_REVIEWED_AT}.
        </p>
      }
    />
  );
}
