import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { ADMIX_FEATURED } from '@/lib/navLabels';

interface AdmixArticleCtaProps {
  /** Incluir bloque de descarga in-situ (evitar duplicarlo si el CTA aparece 2 veces). */
  withDownload?: boolean;
}

/**
 * CTA hacia ADMIX en artículos del curso Inventarios en Excel:
 * descarga in-situ (modal + AdSense) + enlace a la landing FREE/PRO.
 */
export default function AdmixArticleCta({ withDownload = false }: AdmixArticleCtaProps) {
  const downloads = withDownload
    ? resolveCatalogDownloads(['admix-inventarios'])
    : [];

  return (
    <aside className="my-10 space-y-4" aria-label="Plantilla ADMIX">
      <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 p-6 text-white shadow-md sm:p-7">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
          Plantilla recomendada · {ADMIX_FEATURED.brand}
        </p>
        <h2 className="mt-2 font-display text-xl font-extrabold tracking-tight sm:text-2xl">
          Practica este tema con ADMIX FREE
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/90">
          Kardex, entradas, salidas e informe en Excel. Descarga aquí mismo o mira FREE vs PRO
          en la landing.
        </p>
        <a
          href={ADMIX_LANDING_PATH}
          className="mt-5 inline-flex items-center rounded-xl bg-white px-4 py-2.5 font-display text-sm font-bold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-sky-50"
        >
          Ver ADMIX FREE vs PRO →
        </a>
      </div>

      {downloads.length > 0 ? (
        <CatalogDownloadCta
          items={downloads}
          heading="Descargar ADMIX FREE"
          lead="Abre el modal, elige v2.0 (recomendada) y descarga sin salir del artículo."
          showRepoLink
        />
      ) : null}
    </aside>
  );
}
