import type { Metadata } from 'next';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import RentaTopesChecker from '@/components/RentaTopesChecker';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { formatPesos, UVT_2026 } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Topes para declarar renta en UVT';
const PAGE_DESCRIPTION =
  'Compara ingresos, patrimonio, tarjeta, compras y consignaciones con los topes en UVT. En 2027 se declara 2026: 1.400 UVT son $73.323.600.';

/** UVT 2025, Resolución DIAN 000193 de 2024. */
const UVT_2025 = 49_799;
const p1400 = formatPesos(1_400 * UVT_2026);
const p4500 = formatPesos(4_500 * UVT_2026);
const p1400_2025 = formatPesos(1_400 * UVT_2025);
const p4500_2025 = formatPesos(4_500 * UVT_2025);

const FAQ = [
  {
    q: '¿Cuáles son los topes para declarar renta en UVT?',
    a: `Para el año gravable 2026, que se declara en 2027, la persona natural residente declara si los ingresos brutos llegan a 1.400 UVT (${p1400}), si el patrimonio bruto pasa de 4.500 UVT (${p4500}), o si la tarjeta, las compras o las consignaciones pasan de 1.400 UVT. También declara quien fue responsable de IVA al 31 de diciembre de 2026.`,
  },
  {
    q: '¿Cuánto es 1.400 UVT en pesos?',
    a: `Con la UVT 2026 de ${formatPesos(UVT_2026)}, 1.400 UVT son ${p1400}. Con la UVT 2025 de ${formatPesos(UVT_2025)}, 1.400 UVT son ${p1400_2025}. El año de la UVT es el año gravable, no el año en que se presenta la declaración.`,
  },
  {
    q: '¿Si gano exactamente 1.400 UVT debo declarar?',
    a: 'En ingresos brutos, sí: la norma habla de ingresos iguales o superiores a 1.400 UVT. En patrimonio, tarjeta, compras y consignaciones, la obligación aparece cuando se pasa el tope.',
  },
  {
    q: '¿El tope de 1.040 UVT ya sirve para declarar en 2027?',
    a: 'No. En 2027 se declara el año gravable 2026, con 1.400 UVT en varios casos. El tope de 1.040 UVT es del año gravable 2027 y esa declaración se presenta en 2028. Esos valores se dejan en UVT mientras la UVT 2027 no sea oficial.',
  },
  {
    q: '¿Declarar renta significa pagar impuesto?',
    a: 'No. Superar un tope obliga a presentar la declaración. El impuesto depende de la renta líquida, las retenciones y las demás casillas del formulario 210.',
  },
  {
    q: '¿Esta calculadora reemplaza la guía de quién declara renta?',
    a: 'No. Aquí se comparan las cifras que digitas. La guía explica cada tope, las excepciones y el cambio de la Ley 2646 para el año gravable 2027.',
  },
];

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'topes para declarar renta',
    'topes declarar renta uvt',
    'topes para declarar renta 2027',
    '1400 uvt en pesos',
    '4500 uvt patrimonio',
    'calculadora declarar renta',
    'ingresos para declarar renta',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/topes-renta-uvt` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/topes-renta-uvt`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
  },
};

export default function TopesRentaUvtPage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      alternateName: ['Calculadora topes declarar renta', 'Topes declarar renta UVT'],
      url: `${base}/herramientas/topes-renta-uvt`,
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
          item: `${base}/herramientas/topes-renta-uvt`,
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
            <li className="text-gray-600">Topes para declarar renta</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis · declaración de 2027</p>
          <h1 className="page-title mt-4">Topes para declarar renta en UVT</h1>
          <p className="page-lead">
            Digita tus cifras y mira si superas un tope. En 2027 se declara el año gravable
            2026: ingresos desde <strong>{p1400}</strong> (1.400 UVT) o patrimonio bruto por
            encima de <strong>{p4500}</strong> (4.500 UVT). Basta un tope.
          </p>
        </header>

        <div className="mx-auto max-w-3xl">
          <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50/90 p-4 text-sm leading-relaxed text-amber-950">
            Esta calculadora cubre los años gravables 2025 y 2026. El año gravable 2027, que se
            declara en 2028, baja el umbral de ingresos a 1.040 UVT y suma la renta líquida de
            720 UVT. Esos topes se quedan en UVT hasta que exista la UVT 2027 oficial.{' '}
            <a
              href="/quien-declara-renta-colombia#ano-gravable-2027"
              className="font-medium underline"
            >
              Quién declara renta
            </a>
            .
          </p>
          <RentaTopesChecker />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Topes del año gravable 2026, en pesos</h2>
            <p className="mt-4 text-base text-slate-600">
              La declaración de 2027 usa la UVT 2026, {formatPesos(UVT_2026)}. El tope en pesos
              es la cantidad de UVT multiplicada por ese valor. La calculadora compara en UVT,
              que es la unidad de la norma.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Qué mirar en 2026</th>
                    <th className="px-4 py-3">Tope</th>
                    <th className="px-4 py-3">En pesos</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Ingresos brutos</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">Desde 1.400 UVT</td>
                    <td className="px-4 py-2.5 font-semibold">{p1400}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Patrimonio bruto al 31/12/2026</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">Más de 4.500 UVT</td>
                    <td className="px-4 py-2.5 font-semibold">{p4500}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Tarjeta, compras o consignaciones</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">Más de 1.400 UVT cada uno</td>
                    <td className="px-4 py-2.5 font-semibold">{p1400}</td>
                  </tr>
                  <tr className="border-t border-slate-100">
                    <td className="px-4 py-2.5">Responsable de IVA al cierre</td>
                    <td className="px-4 py-2.5">Sin tope</td>
                    <td className="px-4 py-2.5 font-semibold">Declara</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Si todavía estás cerrando la declaración del año gravable 2025, la UVT de ese año
              fue {formatPesos(UVT_2025)}: 1.400 UVT son {p1400_2025} y 4.500 UVT son {p4500_2025}.
              Elige ese año en la calculadora.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="section-title--ruled">Marco jurídico y tributario</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El artículo 591 del Estatuto Tributario obliga a declarar a los contribuyentes de
              renta, salvo quien quede en el artículo 592. Hoy, el numeral 1 deja por fuera a
              quien cumple esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.400 UVT y que el
                patrimonio bruto en el último día del año o período gravable no exceda de 4.500
                UVT»
              </em>
              .
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El artículo 594-3 suma tres topes que se miran por separado: consumos con tarjeta
              de crédito, compras y consumos totales, y consignaciones. Cada uno se compara con
              1.400 UVT. Pasar uno solo obliga a declarar. El patrimonio bruto se mira sin
              restar deudas.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              El artículo 54 de la Ley 2646 de 2026 reemplaza el numeral 1 del artículo 592. El
              texto nuevo deja por fuera a quien cumple esto:{' '}
              <em className="italic">
                «Los contribuyentes personas naturales y sucesiones ilíquidas que no sean
                responsables del impuesto a las ventas, que en el respectivo año o período
                gravable hayan obtenido ingresos brutos inferiores a 1.040 UVT, cuya renta
                líquida gravable sometida a la tabla del artículo 241 de este Estatuto no exceda
                de 720 UVT y que el patrimonio bruto en el último día del año o período gravable
                no exceda de 4.500 UVT»
              </em>
              . El artículo 594-3 no fue reescrito.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              La renta es un impuesto de periodo. El artículo 338 de la Constitución dice:{' '}
              <em className="italic">
                «Las leyes, ordenanzas o acuerdos que regulen contribuciones en las que la base
                sea el resultado de hechos ocurridos durante un período determinado, no pueden
                aplicarse sino a partir del período que comience después de iniciar la vigencia
                de la respectiva ley, ordenanza o acuerdo»
              </em>
              . La Ley 2646 se promulgó el 24 de diciembre de 2026. El numeral nuevo rige para
              el año gravable 2027, que se declara en 2028.
            </p>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10">
            <h2 className="section-title--ruled">Cómo usar el resultado</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Elige el año gravable. Para declarar en 2027, deja el año 2026.</li>
              <li>Escribe ingresos, patrimonio, tarjeta, compras y consignaciones del año.</li>
              <li>Marca si fuiste responsable de IVA al 31 de diciembre.</li>
              <li>
                Si un renglón queda en ámbar, ese tope ya obliga a revisar la declaración. La
                explicación de cada caso está en{' '}
                <a
                  href="/quien-declara-renta-colombia"
                  className="font-medium text-brand-700 hover:underline"
                >
                  quién declara renta en 2027
                </a>
                .
              </li>
            </ol>
            <p className="mt-4 text-base text-slate-600">
              Quien tributa en el régimen SIMPLE presenta la declaración de ese régimen. Esta
              calculadora habla de la persona natural residente del régimen ordinario. Para
              pasar cualquier tope de UVT a pesos está{' '}
              <a
                href="/herramientas/convertidor-uvt"
                className="font-medium text-brand-700 hover:underline"
              >
                convertir UVT a pesos colombianos
              </a>
              .
            </p>
          </section>

          <section className="mt-10">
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
            <a
              href="/quien-declara-renta-colombia"
              className="font-medium text-brand-700 hover:underline"
            >
              Quién declara renta en 2027
            </a>
            {' · '}
            <a
              href="/nuevos-obligados-declarar-renta"
              className="font-medium text-brand-700 hover:underline"
            >
              Nuevos obligados a declarar renta
            </a>
            {' · '}
            <a href="/valor-uvt-colombia" className="font-medium text-brand-700 hover:underline">
              Valor UVT
            </a>
            {' · '}
            <a
              href="/herramientas/convertidor-uvt"
              className="font-medium text-brand-700 hover:underline"
            >
              Convertir UVT a pesos
            </a>
          </p>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Herramienta educativa. No es asesoría tributaria. Fuentes: Estatuto Tributario,
            artículos 591, 592 y 594-3; Ley 2646 de 2026, artículo 54; Constitución, artículo
            338; UVT 2026 de {formatPesos(UVT_2026)}. La UVT 2027 sigue en proyecto.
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
