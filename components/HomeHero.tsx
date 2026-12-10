import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';

/**
 * Bloque superior del home: propuesta de valor + CTA a ADMIX.
 */
export default function HomeHero() {
  return (
    <section className="home-hero mb-12 text-center sm:mb-16" aria-labelledby="home-hero-heading">
      <p className="eyebrow mb-4">Contabilidad · Excel · Colombia</p>
      <h1 id="home-hero-heading" className="page-title">
        Aprende contabilidad y Excel, paso a paso
      </h1>
      <p className="home-hero__lead mt-4">
        Cursos en vídeo, plantillas y artículos prácticos para Colombia y Latinoamérica. Todo el contenido
        está organizado por temas para que encuentres rápido lo que necesitas.
      </p>

      <div className="home-hero__admix mx-auto mt-6 max-w-xl rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-emerald-50/60 px-5 py-4 text-left shadow-sm sm:px-6">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
          Producto · ADMIX
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">
          Controla inventarios en Excel con kardex e informe.{' '}
          <strong className="font-semibold text-slate-900">FREE para descargar</strong>; PRO en camino.
        </p>
        <a
          href={ADMIX_LANDING_PATH}
          className="mt-3 inline-flex items-center rounded-xl bg-brand-600 px-4 py-2.5 font-display text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Ver ADMIX FREE / PRO →
        </a>
      </div>

      <ul className="mx-auto mt-8 flex max-w-xl flex-col gap-3 text-left text-sm text-slate-700 sm:mt-10 sm:text-base">
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
            1
          </span>
          <span>
            <strong className="font-semibold text-slate-900">Cursos en vídeo</strong>
            {' — '}
            contabilidad básica, Excel, nómina, NIIF y más, con lecciones ordenadas por tema.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
            2
          </span>
          <span>
            <strong className="font-semibold text-slate-900">Plantillas y descargas</strong>
            {' — '}
            archivos de ejemplo para practicar en Excel y complementar los tutoriales.
          </span>
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
            3
          </span>
          <span>
            <strong className="font-semibold text-slate-900">NIIF y práctica contable</strong>
            {' — '}
            contenido aplicable a pymes y al día a día profesional.
          </span>
        </li>
      </ul>
    </section>
  );
}
