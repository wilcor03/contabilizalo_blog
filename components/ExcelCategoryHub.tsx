import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import { ADMIX_FEATURED, EXCEL_HUB_BANNERS } from '@/lib/navLabels';

/**
 * Banners de cursos Excel relacionados + CTA a plantillas (solo en categoría Aprende Excel).
 */
export default function ExcelCategoryHub() {
  return (
    <section className="mb-10" aria-labelledby="excel-hub-heading">
      <div className="mb-4 text-center sm:text-left">
        <h2 id="excel-hub-heading" className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Sigue aprendiendo Excel
        </h2>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">
          Cursos relacionados y plantillas listas para descargar.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {EXCEL_HUB_BANNERS.map((banner) => {
          const isAdmix = banner.slug === ADMIX_FEATURED.categorySlug;
          const href = isAdmix ? ADMIX_LANDING_PATH : `/categoria/${banner.slug}`;
          const cta = isAdmix ? 'Ver ADMIX y descargar →' : 'Ver curso →';
          const kicker = isAdmix ? 'Plantilla + curso' : 'Curso';

          return (
            <a
              key={banner.slug}
              href={href}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${banner.accent} p-6 text-white shadow-md transition hover:shadow-lg`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-white/80">{kicker}</p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                {isAdmix ? 'ADMIX · Inventarios en Excel' : banner.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/95">
                {isAdmix
                  ? 'Descarga la plantilla FREE, compara con PRO y complementa con el temario de inventarios.'
                  : banner.description}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-white underline-offset-2 group-hover:underline">
                {cta}
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-4">
        <a
          href="/descargas"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-50 via-white to-sky-50 p-5 shadow-sm transition hover:border-brand-400 hover:shadow-md sm:flex-row sm:items-center sm:p-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Plantillas gratis</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              Descarga de Plantillas Excel
            </h3>
            <p className="mt-1 max-w-xl text-sm text-slate-600">
              Formatos contables y de Excel listos para practicar: inventarios, conciliaciones, nómina y más.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm">
            Ir a descargas →
          </span>
        </a>
      </div>
    </section>
  );
}
