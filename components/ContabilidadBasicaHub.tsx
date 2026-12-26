import type { ReactNode } from 'react';
import type { CourseLessonItem } from '@/lib/courseLessons';
import {
  CONTABILIDAD_BASICA_COURSE_PATH,
  CONTABILIDAD_BASICA_MODULES,
} from '@/lib/contabilidadBasicaCourse';
import { COURSES_LANDING_PATH } from '@/lib/udemyCourses';

interface ContabilidadBasicaHubProps {
  lessons: CourseLessonItem[];
}

const MODULE_ICON: Record<string, ReactNode> = {
  fundamentos: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6.5c-1.7-1.2-3.8-1.8-6-1.8v12.6c2.2 0 4.3.6 6 1.8m0-12.6c1.7-1.2 3.8-1.8 6-1.8v12.6c-2.2 0-4.3.6-6 1.8m0-12.6v12.6"
    />
  ),
  empresas: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 20h16M6 20V9l6-4 6 4v11M9 20v-5h6v5"
    />
  ),
  soportes: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 4h7l4 4v12H7V4zm7 0v4h4M9 12h6M9 16h4"
    />
  ),
  impuestos: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 7h.01M17 17h.01M8 17L16 7M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
    />
  ),
  operaciones: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 7h10v10H4V7zm6 3h10v10H10"
    />
  ),
  inventarios: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 7h16v4H4V7zm0 4v8h16v-8M9 15h6"
    />
  ),
  conciliacion: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 10h16M6 10V8l6-4 6 4v2M6 10v8m4-8v8m4-8v8m4-8v8M4 18h16"
    />
  ),
  talleres: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 19v-1.2A3.8 3.8 0 0 0 12.2 14H7.8A3.8 3.8 0 0 0 4 17.8V19m16 0v-1.2a3.4 3.4 0 0 0-2.4-3.2M14.5 7.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm5 1.2a2.2 2.2 0 1 1-1.6-3.7"
    />
  ),
};

const MODULE_TONE: Record<string, { card: string; icon: string; count: string }> = {
  fundamentos: {
    card: 'border-sky-200 bg-sky-50',
    icon: 'bg-sky-600 text-white',
    count: 'text-sky-800',
  },
  empresas: {
    card: 'border-cyan-200 bg-cyan-50',
    icon: 'bg-cyan-700 text-white',
    count: 'text-cyan-800',
  },
  soportes: {
    card: 'border-brand-200 bg-brand-50',
    icon: 'bg-brand-700 text-white',
    count: 'text-brand-800',
  },
  impuestos: {
    card: 'border-teal-200 bg-teal-50',
    icon: 'bg-teal-700 text-white',
    count: 'text-teal-800',
  },
  operaciones: {
    card: 'border-blue-200 bg-blue-50',
    icon: 'bg-blue-700 text-white',
    count: 'text-blue-800',
  },
  inventarios: {
    card: 'border-emerald-200 bg-emerald-50',
    icon: 'bg-emerald-700 text-white',
    count: 'text-emerald-800',
  },
  conciliacion: {
    card: 'border-indigo-200 bg-indigo-50',
    icon: 'bg-indigo-700 text-white',
    count: 'text-indigo-800',
  },
  talleres: {
    card: 'border-amber-200 bg-amber-50',
    icon: 'bg-amber-600 text-white',
    count: 'text-amber-800',
  },
  taller: {
    card: 'border-orange-200 bg-orange-50',
    icon: 'bg-orange-600 text-white',
    count: 'text-orange-800',
  },
  'caja-bancos': {
    card: 'border-lime-200 bg-lime-50',
    icon: 'bg-lime-700 text-white',
    count: 'text-lime-800',
  },
  'compras-ventas': {
    card: 'border-blue-200 bg-blue-50',
    icon: 'bg-blue-700 text-white',
    count: 'text-blue-800',
  },
  'gastos-ajustes': {
    card: 'border-violet-200 bg-violet-50',
    icon: 'bg-violet-700 text-white',
    count: 'text-violet-800',
  },
  prestamos: {
    card: 'border-rose-200 bg-rose-50',
    icon: 'bg-rose-700 text-white',
    count: 'text-rose-800',
  },
  'conciliacion-taller': {
    card: 'border-indigo-200 bg-indigo-50',
    icon: 'bg-indigo-700 text-white',
    count: 'text-indigo-800',
  },
  'nomina-taller': {
    card: 'border-amber-200 bg-amber-50',
    icon: 'bg-amber-700 text-white',
    count: 'text-amber-900',
  },
  formularios: {
    card: 'border-teal-200 bg-teal-50',
    icon: 'bg-teal-700 text-white',
    count: 'text-teal-800',
  },
  cierre: {
    card: 'border-slate-200 bg-slate-50',
    icon: 'bg-slate-700 text-white',
    count: 'text-slate-800',
  },
};

function ModuleIcon({ id }: { id: string }) {
  const tone = MODULE_TONE[id] ?? MODULE_TONE.fundamentos;
  return (
    <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${tone.icon}`}>
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        {MODULE_ICON[id] ?? MODULE_ICON.fundamentos}
      </svg>
    </span>
  );
}

function lessonsByModule(lessons: CourseLessonItem[]) {
  const byPublicSlug = new Map(lessons.map((lesson) => [lesson.publicSlug, lesson]));
  return CONTABILIDAD_BASICA_MODULES.filter((module) => !module.hubHidden).map((module) => ({
    ...module,
    lessons: module.slugs
      .map((slug) => byPublicSlug.get(slug))
      .filter((lesson): lesson is CourseLessonItem => Boolean(lesson)),
  })).filter((module) => module.lessons.length > 0);
}

export default function ContabilidadBasicaHub({ lessons }: ContabilidadBasicaHubProps) {
  const modules = lessonsByModule(lessons);

  return (
    <div className="space-y-10">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-sky-600 px-5 py-8 text-white shadow-md sm:px-8">
        <p className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-50 ring-1 ring-white/25">
          Guías por tema
        </p>
        <h1 className="page-title text-white">Contabilidad, Excel y Tributaria</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-sky-50 sm:text-lg">
          Elige un tema de contabilidad, Excel o tributaria, lee la guía y descarga el formato cuando el artículo lo incluye.
        </p>
        <p className="mt-4 text-sm text-sky-50">
          ¿Quieres el curso completo?{' '}
          <a href={CONTABILIDAD_BASICA_COURSE_PATH} className="font-semibold text-white underline-offset-2 hover:underline">
            Entra al curso gratis
          </a>
        </p>
        <nav aria-label="Artículos de interés por tema" className="mt-5 flex flex-wrap gap-2">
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
      <section aria-labelledby="articulos-interes-heading" className="space-y-5">
        <header className="max-w-2xl">
          <p className="eyebrow mb-2">Guías</p>
          <h2 id="articulos-interes-heading" className="font-display text-2xl font-bold text-slate-900">
            Elige una guía
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Cada guía explica un tema con un ejemplo. Si hay plantilla, la descargas en el mismo artículo.
          </p>
        </header>

        <div className="grid gap-4 xl:grid-cols-2">
          {modules.map((module) => {
            const tone = MODULE_TONE[module.id] ?? MODULE_TONE.fundamentos;
            return (
            <section
              key={module.id}
              id={`tema-${module.id}`}
              className={`scroll-mt-24 rounded-2xl border p-5 shadow-sm ${tone.card}`}
              aria-labelledby={`tema-${module.id}-heading`}
            >
              <div className="flex items-start gap-3">
                <ModuleIcon id={module.id} />
                <div>
                  <h3
                    id={`tema-${module.id}-heading`}
                    className="font-display text-lg font-bold text-slate-900"
                  >
                    {module.title}
                  </h3>
                  <p className={`text-xs font-semibold ${tone.count}`}>{module.lessons.length} guías</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {module.lessons.map((lesson) => (
                  <li key={lesson.publicSlug}>
                    <a
                      href={lesson.articleHref}
                      className="block rounded-lg bg-white/70 px-2 py-1.5 text-sm leading-snug text-slate-800 hover:bg-white hover:text-brand-800"
                    >
                      {lesson.publicTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            );
          })}
        </div>

        <section aria-labelledby="excel-mapa-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 id="excel-mapa-heading" className="font-display text-lg font-bold text-slate-900">
            Excel para contabilidad
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Para Excel, entra a las guías por tema o al curso de inventarios.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            <li>
              <a href="/guias/excel" className="text-sm font-medium text-brand-700 hover:underline">
                Guías de Excel
              </a>
            </li>
            <li>
              <a
                href="/categoria/curso-control-inventarios-en-excel"
                className="text-sm font-medium text-brand-700 hover:underline"
              >
                Inventarios en Excel
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="consultas-mapa-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 id="consultas-mapa-heading" className="font-display text-lg font-bold text-slate-900">
            Consultas tributarias
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            <li><a href="/trm-dolar-hoy" className="text-sm font-medium text-brand-700 hover:underline">TRM Colombia hoy</a></li>
            <li><a href="/valor-uvt-colombia" className="text-sm font-medium text-brand-700 hover:underline">Valor UVT</a></li>
            <li><a href="/quien-declara-renta-colombia" className="text-sm font-medium text-brand-700 hover:underline">Quién declara renta</a></li>
            <li><a href="/vencimientos-dian-enero-2027" className="text-sm font-medium text-brand-700 hover:underline">Vencimientos DIAN</a></li>
            <li><a href="/reforma-tributaria-colombia" className="text-sm font-medium text-brand-700 hover:underline">Reforma tributaria</a></li>
            <li><a href="/iva-compras-shein-temu-colombia" className="text-sm font-medium text-brand-700 hover:underline">IVA en compras de Shein y Temu</a></li>
            <li><a href="/documento-soporte-dian" className="text-sm font-medium text-brand-700 hover:underline">Documento soporte DIAN</a></li>
            <li><a href="/tabla-retencion-en-la-fuente-excel" className="text-sm font-medium text-brand-700 hover:underline">Tabla de retención en la fuente</a></li>
          </ul>
        </section>

        <section aria-labelledby="estados-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 id="estados-heading" className="font-display text-lg font-bold text-slate-900">
            Estados financieros
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Cuando ya sabes registrar, el siguiente paso es leer el balance y el estado de resultados.
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href="/que-es-el-balance-general-y-como-elaborarlo-en-excel-paso-a-paso"
                className="text-sm font-medium text-brand-700 hover:underline"
              >
                Qué es el balance general y cómo elaborarlo
              </a>
            </li>
            <li>
              <a
                href="/que-es-y-como-elaborar-un-estado-de-resultados-paso-a-paso"
                className="text-sm font-medium text-brand-700 hover:underline"
              >
                Qué es el estado de resultados y cómo elaborarlo
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="faq-mapa-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 id="faq-mapa-heading" className="font-display text-lg font-bold text-slate-900">
            Preguntas frecuentes
          </h2>
          <dl className="mt-3 space-y-3">
            <div>
              <dt className="text-sm font-semibold text-slate-900">¿Por dónde empiezo?</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                Por fundamentos: qué es la contabilidad, la cuenta T y la partida doble. Después siguen soportes, impuestos e inventarios.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-900">¿Dónde descargo el formato?</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                En la guía del tema, cuando esa guía tiene archivo. El catálogo completo está en descargas.
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-900">¿Dónde están el balance y el estado de resultados?</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                En Cierre y estados financieros, al final del listado de guías. También quedan enlazados en este mapa.
              </dd>
            </div>
          </dl>
        </section>
      </section>

      <aside className="space-y-4 lg:sticky lg:top-24">
        <section
          aria-labelledby="curso-mapa-heading"
          className="rounded-2xl bg-brand-800 p-4 text-white shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Curso gratis</p>
          <h2 id="curso-mapa-heading" className="mt-1 font-display text-base font-bold text-white">
            Contabilidad, Excel y Tributaria
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-sky-50">
            {lessons.length} clases, con video y archivo de práctica.
          </p>
          <a
            href={CONTABILIDAD_BASICA_COURSE_PATH}
            className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-brand-800 hover:bg-sky-50"
          >
            Empezar el curso
          </a>
        </section>

        <section
          aria-labelledby="udemy-mapa-heading"
          className="rounded-2xl bg-teal-700 p-4 text-white shadow-md"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-teal-100">Udemy</p>
          <h2 id="udemy-mapa-heading" className="mt-1 font-display text-base font-bold text-white">
            Cursos con certificado
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-teal-50">
            Contabilidad y Excel, para seguir después de las guías.
          </p>
          <a
            href={COURSES_LANDING_PATH}
            className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-50"
          >
            Ver cursos en Udemy
          </a>
        </section>
      </aside>
      </div>
    </div>
  );
}
