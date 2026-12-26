import type { CourseLessonItem } from '@/lib/courseLessons';
import {
  NOMINA_LABORAL_COURSE_PATH,
  NOMINA_LABORAL_MODULES,
  nominaLaboralHubLessons,
} from '@/lib/nominaLaboralCourse';

export default function LaboralHub({ lessons }: { lessons: CourseLessonItem[] }) {
  const visible = nominaLaboralHubLessons(lessons);
  const bySlug = new Map(visible.map((lesson) => [lesson.publicSlug, lesson]));
  const modules = NOMINA_LABORAL_MODULES.filter((module) => !module.hubHidden)
    .map((module) => ({
      ...module,
      lessons: module.slugs
        .map((slug) => bySlug.get(slug))
        .filter((lesson): lesson is CourseLessonItem => Boolean(lesson)),
    }))
    .filter((module) => module.lessons.length > 0);

  return (
    <div className="space-y-10">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-sky-600 px-5 py-8 text-white shadow-md sm:px-8">
        <p className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-50 ring-1 ring-white/25">
          Guías por tema
        </p>
        <h1 className="page-title text-white">Laboral</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-sky-50 sm:text-lg">
          Elige un tema de nómina, prestaciones o retención, lee la guía y descarga el formato cuando el artículo lo incluye.
        </p>
        <p className="mt-4 text-sm text-sky-50">
          ¿Quieres el curso completo?{' '}
          <a href={NOMINA_LABORAL_COURSE_PATH} className="font-semibold text-white underline-offset-2 hover:underline">
            Entra al curso gratis
          </a>
        </p>
        <nav aria-label="Guías laborales por tema" className="mt-5 flex flex-wrap gap-2">
          {modules.map((module) => (
            <a
              key={module.id}
              href={`#tema-${module.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30 hover:bg-white hover:text-brand-800"
            >
              {module.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_15.5rem]">
        <section aria-labelledby="guias-laborales-heading" className="space-y-5">
          <header className="max-w-2xl">
            <p className="eyebrow mb-2">Guías</p>
            <h2 id="guias-laborales-heading" className="font-display text-2xl font-bold text-slate-900">
              Elige una guía
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Cada guía explica un tema con un ejemplo. Las cifras del año y el formato de nómina están enlazados desde la guía.
            </p>
          </header>

          <div className="grid gap-4 xl:grid-cols-2">
            {modules.map((module) => (
              <section
                key={module.id}
                id={`tema-${module.id}`}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                aria-labelledby={`tema-${module.id}-heading`}
              >
                <h3 id={`tema-${module.id}-heading`} className="font-display text-lg font-bold text-slate-900">
                  {module.title}
                </h3>
                <p className="text-xs font-semibold text-brand-700">
                  {module.lessons.length === 1 ? '1 guía' : `${module.lessons.length} guías`}
                </p>
                <ul className="mt-4 space-y-2">
                  {module.lessons.map((lesson) => (
                    <li key={lesson.publicSlug}>
                      <a
                        href={lesson.articleHref}
                        className="block rounded-lg bg-slate-50 px-2 py-1.5 text-sm leading-snug text-slate-800 hover:bg-sky-50 hover:text-brand-800"
                      >
                        {lesson.publicTitle}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section aria-labelledby="cifras-laborales-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 id="cifras-laborales-heading" className="font-display text-lg font-bold text-slate-900">
              Cifras y formatos
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              <li>
                <a href="/salario-minimo-colombia" className="text-sm font-medium text-brand-700 hover:underline">
                  Salario mínimo, auxilio y aportes
                </a>
              </li>
              <li>
                <a href="/salario-minimo-2027" className="text-sm font-medium text-brand-700 hover:underline">
                  Salario mínimo 2027
                </a>
              </li>
              <li>
                <a href="/auxilio-transporte-2027" className="text-sm font-medium text-brand-700 hover:underline">
                  Auxilio de transporte 2027
                </a>
              </li>
              <li>
                <a href="/prima-servicios-diciembre-2026" className="text-sm font-medium text-brand-700 hover:underline">
                  Prima de servicios diciembre 2026
                </a>
              </li>
              <li>
                <a href="/costo-empleado-salario-minimo-2027" className="text-sm font-medium text-brand-700 hover:underline">
                  Costo de un empleado con salario mínimo
                </a>
              </li>
              <li>
                <a href="/salario-minimo-2027-neto" className="text-sm font-medium text-brand-700 hover:underline">
                  Salario mínimo bruto y neto
                </a>
              </li>
              <li>
                <a href="/cesantias-2026-consignacion" className="text-sm font-medium text-brand-700 hover:underline">
                  Consignación de cesantías
                </a>
              </li>
              <li>
                <a href="/intereses-cesantias-2027" className="text-sm font-medium text-brand-700 hover:underline">
                  Intereses de cesantías
                </a>
              </li>
              <li>
                <a href="/nomina-electronica-plazos" className="text-sm font-medium text-brand-700 hover:underline">
                  Plazos de nómina electrónica
                </a>
              </li>
              <li>
                <a href="/formulario-220-certificado-ingresos-retenciones" className="text-sm font-medium text-brand-700 hover:underline">
                  Formulario 220
                </a>
              </li>
              <li>
                <a href="/formato-nomina-excel-gratis-colombia" className="text-sm font-medium text-brand-700 hover:underline">
                  Formato de nómina en Excel
                </a>
              </li>
              <li>
                <a href="/herramientas/calculadora-prima-servicios" className="text-sm font-medium text-brand-700 hover:underline">
                  Calculadora de prima de servicios
                </a>
              </li>
              <li>
                <a href="/tabla-retencion-en-la-fuente-excel" className="text-sm font-medium text-brand-700 hover:underline">
                  Tabla de retención en la fuente
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="faq-laboral-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 id="faq-laboral-heading" className="font-display text-lg font-bold text-slate-900">
              Preguntas frecuentes
            </h2>
            <dl className="mt-3 space-y-3">
              <div>
                <dt className="text-sm font-semibold text-slate-900">¿Por dónde empiezo?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                  Por el contrato y las obligaciones del empleador. Después siguen salario, jornada, prestaciones y la liquidación.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-900">¿Dónde está el salario mínimo de este año?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                  En la página de salario mínimo. Las guías usan esa cifra y no la reemplazan.
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-900">¿El Excel reemplaza la nómina electrónica?</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                  No. El formato sirve para practicar y revisar la liquidación. La nómina electrónica se transmite a la DIAN.
                </dd>
              </div>
            </dl>
          </section>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section aria-labelledby="curso-laboral-heading" className="rounded-2xl bg-brand-800 p-4 text-white shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Curso gratis</p>
            <h2 id="curso-laboral-heading" className="mt-1 font-display text-base font-bold text-white">
              Nómina y laboral
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-sky-50">
              {lessons.length} clases, con video y archivo de práctica.
            </p>
            <a
              href={NOMINA_LABORAL_COURSE_PATH}
              className="mt-4 inline-flex rounded-lg bg-white px-3 py-2 text-sm font-semibold text-brand-800 hover:bg-sky-50"
            >
              Abrir el curso
            </a>
          </section>
        </aside>
      </div>
    </div>
  );
}
