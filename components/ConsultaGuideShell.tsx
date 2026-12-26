import type { ReactNode } from 'react';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import GuideFigure from '@/components/GuideFigure';
import PocketRelatedTools from '@/components/PocketRelatedTools';
import ShareBar from '@/components/ShareBar';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { reformaGuideImage, reformaGuideImageJsonLd } from '@/lib/reformaGuideImages';
import { getSiteUrl } from '@/lib/siteUrl';
import { consultaParent } from '@/lib/consultasNav';

export const GUIA_REVIEWED_AT = '2026-12-22';

export interface GuiaFaqItem {
  q: string;
  a: string;
}

interface ConsultaGuideShellProps {
  path: string;
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
  lead: ReactNode;
  answer: ReactNode;
  faq: GuiaFaqItem[];
  note: ReactNode;
  beforeAd: ReactNode;
  afterAd?: ReactNode;
  reviewedAt?: string;
}

export default function ConsultaGuideShell({
  path,
  crumb,
  eyebrow,
  title,
  description,
  lead,
  answer,
  faq,
  note,
  beforeAd,
  afterAd,
  reviewedAt = GUIA_REVIEWED_AT,
}: ConsultaGuideShellProps) {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const url = `${base}${path}`;
  const parent = consultaParent(path);
  const guideImage = reformaGuideImage(path);
  const imageLd = reformaGuideImageJsonLd(path, base);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      url,
      inLanguage: 'es-CO',
      datePublished: reviewedAt,
      dateModified: reviewedAt,
      author: { '@type': 'Organization', name: 'Contabilizalo.com', url: base },
      publisher: { '@type': 'Organization', name: 'Contabilizalo.com', url: base },
      ...(imageLd ? { image: imageLd } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: base },
        { '@type': 'ListItem', position: 2, name: parent.label, item: `${base}${parent.href}` },
        { '@type': 'ListItem', position: 3, name: crumb, item: url },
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
              <a href={parent.href} className="hover:text-brand-600">
                {parent.label}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">{crumb}</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title mt-4">{title}</h1>
          <div className="page-lead">{lead}</div>
          {guideImage ? <GuideFigure image={guideImage} /> : null}
        </header>

        <div className="mx-auto max-w-3xl">
          <section
            className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-sm text-amber-950 sm:p-6"
            role="note"
          >
            <p className="font-semibold">Respuesta rápida</p>
            <div className="mt-2 space-y-2 leading-relaxed">{answer}</div>
          </section>

          {beforeAd}

          <ShareBar title={title} url={path} lead="Compartir esta consulta" />

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          {afterAd}

          <section className="mt-10">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            {faq.map((item) => (
              <div key={item.q}>
                <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
                  {item.q}
                </h3>
                <p className="mt-2 text-base text-slate-600">{item.a}</p>
              </div>
            ))}
          </section>

          <div className="mt-8 text-xs leading-relaxed text-slate-500">{note}</div>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}

          <PocketRelatedTools currentHref={path} />
        </div>
      </div>
    </>
  );
}
