/**
 * Bloque superior del home: propuesta de valor clara y bullets de resumen.
 */
export default function HomeHero() {
  return (
    <section className="home-hero mb-12 text-center sm:mb-16" aria-labelledby="home-hero-heading">
      <h1 id="home-hero-heading" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-[2.5rem]">
        Aprende contabilidad y Excel, paso a paso
      </h1>
      <p className="home-hero__lead mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
        Cursos en vídeo, plantillas y artículos prácticos para Colombia y Latinoamérica. Todo el contenido
        está organizado por temas para que encuentres rápido lo que necesitas.
      </p>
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
