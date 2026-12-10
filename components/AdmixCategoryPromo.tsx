import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import { ADMIX_FEATURED } from '@/lib/navLabels';

/**
 * Bloque ADMIX en la categoría Inventarios en Excel.
 */
export default function AdmixCategoryPromo() {
  return (
    <section className="mb-10" aria-labelledby="admix-category-promo-heading">
      <a
        href={ADMIX_LANDING_PATH}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-sky-200/70 bg-gradient-to-br from-slate-900 via-brand-900 to-teal-950 p-6 text-white shadow-md transition hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-8"
      >
        <div className="relative z-[1] max-w-2xl">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
            Complementa el curso · {ADMIX_FEATURED.brand}
          </p>
          <h2
            id="admix-category-promo-heading"
            className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
          >
            Plantilla Excel ADMIX para control de inventarios
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-sky-100/90 sm:text-base">
            Después de los videos del temario, usa ADMIX FREE: kardex, movimientos e informe. La
            versión PRO (cuentas por cobrar/pagar y más) llegará próximamente.
          </p>
        </div>
        <span className="relative z-[1] mt-5 inline-flex shrink-0 items-center self-start rounded-xl bg-white px-4 py-2.5 font-display text-sm font-bold text-slate-900 shadow-sm transition group-hover:-translate-y-0.5 group-hover:bg-sky-50 sm:mt-0">
          Ver planes y descargar →
        </span>
      </a>
    </section>
  );
}
