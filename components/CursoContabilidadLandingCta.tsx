import {
  CONTABILIDAD_BASICA_COURSE_PATH,
  CONTABILIDAD_BASICA_MAP_PATH,
} from '@/lib/contabilidadBasicaCourse';

export default function CursoContabilidadLandingCta() {
  return (
    <aside
      className="mb-8 rounded-2xl bg-brand-800 p-5 text-white shadow-md"
      aria-label="Entrada al curso de contabilidad gratis"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Curso gratis</p>
      <p className="mt-1 font-display text-xl font-bold text-white">
        Curso completo de contabilidad, Excel y tributaria
      </p>
      <p className="mt-2 text-sm leading-relaxed text-sky-50">
        Clases de la cuenta T al cierre, la nómina y los formularios. Si el video puede haber
        cambiado respecto a la norma actual, la clase lo indica.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={CONTABILIDAD_BASICA_COURSE_PATH}
          className="inline-flex rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-sky-50"
        >
          Seguir el curso completo
        </a>
        <a
          href={CONTABILIDAD_BASICA_MAP_PATH}
          className="text-sm font-semibold text-sky-100 underline-offset-2 hover:underline"
        >
          Ver las guías por tema
        </a>
      </div>
    </aside>
  );
}
