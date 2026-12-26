import {
  NOMINA_LABORAL_COURSE_PATH,
  NOMINA_LABORAL_MAP_PATH,
} from '@/lib/nominaLaboralCourse';

export default function CursoLaboralLandingCta() {
  return (
    <aside className="mb-8 rounded-2xl bg-brand-800 p-5 text-white shadow-md" aria-label="Entrada al curso de nómina y laboral">
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Curso gratis</p>
      <p className="mt-1 font-display text-xl font-bold text-white">Curso de nómina y laboral</p>
      <p className="mt-2 text-sm leading-relaxed text-sky-50">
        Clases del contrato a la liquidación. Si el video puede haber cambiado respecto a la norma actual, la clase lo indica.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={NOMINA_LABORAL_COURSE_PATH}
          className="inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-sky-50"
        >
          Seguir el curso completo
        </a>
        <a
          href={NOMINA_LABORAL_MAP_PATH}
          className="text-sm font-semibold text-sky-100 underline-offset-2 hover:underline"
        >
          Ver las guías por tema
        </a>
      </div>
    </aside>
  );
}
