import type { ReactNode } from 'react';
import { EXCEL_FORMAT_LINKS } from '@/lib/excelCourses';

export interface ExcelHubLink {
  href: string;
  title: string;
}

export interface ExcelHubGroup {
  id: string;
  title: string;
  items: ExcelHubLink[];
}

interface ExcelGuiasHubProps {
  groups: ExcelHubGroup[];
  admix: ExcelHubLink[];
  masters: ExcelHubLink[];
}

const GROUP_ICON: Record<string, ReactNode> = {
  busquedas: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm9 2-3.5-3.5"
    />
  ),
  condiciones: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 7h.01M17 17h.01M8 17 16 7M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
    />
  ),
  promedios: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 19V9m7 10V5m7 14v-7"
    />
  ),
  texto: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 6h14M9 6v12m6-12v12M7 18h4m2 0h4"
    />
  ),
  hojas: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M7 4h7l4 4v12H7V4zm7 0v4h4M9 12h6M9 16h4"
    />
  ),
  casos: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 7h16v4H4V7zm0 4v8h16v-8M9 15h6"
    />
  ),
  macros: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 8 4 12l4 4m8-8 4 4-4 4M13 6l-2 12"
    />
  ),
  vba: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 9h8M8 13h5M6 4h12a2 2 0 0 1 2 2v9l-4 4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
    />
  ),
};

const GROUP_TONE: Record<string, { card: string; icon: string; count: string }> = {
  busquedas: {
    card: 'border-sky-200 bg-sky-50',
    icon: 'bg-sky-600 text-white',
    count: 'text-sky-800',
  },
  condiciones: {
    card: 'border-teal-200 bg-teal-50',
    icon: 'bg-teal-700 text-white',
    count: 'text-teal-800',
  },
  promedios: {
    card: 'border-cyan-200 bg-cyan-50',
    icon: 'bg-cyan-700 text-white',
    count: 'text-cyan-800',
  },
  texto: {
    card: 'border-brand-200 bg-brand-50',
    icon: 'bg-brand-700 text-white',
    count: 'text-brand-800',
  },
  hojas: {
    card: 'border-blue-200 bg-blue-50',
    icon: 'bg-blue-700 text-white',
    count: 'text-blue-800',
  },
  casos: {
    card: 'border-emerald-200 bg-emerald-50',
    icon: 'bg-emerald-700 text-white',
    count: 'text-emerald-800',
  },
  macros: {
    card: 'border-indigo-200 bg-indigo-50',
    icon: 'bg-indigo-700 text-white',
    count: 'text-indigo-800',
  },
  vba: {
    card: 'border-violet-200 bg-violet-50',
    icon: 'bg-violet-700 text-white',
    count: 'text-violet-800',
  },
};

function GroupIcon({ id }: { id: string }) {
  const tone = GROUP_TONE[id] ?? GROUP_TONE.busquedas;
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
        {GROUP_ICON[id] ?? GROUP_ICON.busquedas}
      </svg>
    </span>
  );
}

export default function ExcelGuiasHub({ groups, admix, masters }: ExcelGuiasHubProps) {
  return (
    <div className="space-y-10">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-sky-600 px-5 py-8 text-white shadow-md sm:px-8">
        <p className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-50 ring-1 ring-white/25">
          Guías por tema
        </p>
        <h1 className="page-title text-white">Aprender Excel</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-sky-50 sm:text-lg">
          Cursos con video, guías por tema y formatos para descargar. Elige el curso o abre el tema que buscas.
        </p>
        <nav aria-label="Artículos de Excel por tema" className="mt-5 flex flex-wrap gap-2">
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#tema-${group.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/30 hover:bg-white hover:text-brand-800"
            >
              {group.title}
            </a>
          ))}
        </nav>
      </header>

      <section aria-labelledby="cursos-excel-heading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <h2 id="cursos-excel-heading" className="sr-only">
          Cursos de Excel
        </h2>
        <a
          href="/categoria/curso-de-excel-gratis"
          className="rounded-2xl bg-brand-800 p-5 text-white shadow-md hover:bg-brand-700"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">Curso gratis</p>
          <h3 className="mt-1 font-display text-xl font-bold">Excel desde cero</h3>
          <p className="mt-2 text-sm leading-relaxed text-sky-50">
            Libro, celdas, formato y las primeras fórmulas.
          </p>
        </a>
        <a
          href="/categoria/curso-de-excel-avanzado-gratis"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Curso gratis</p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">Excel avanzado</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Funciones, filtros, tablas dinámicas y grabadora de macros.
          </p>
        </a>
        <a
          href="/categoria/curso-control-inventarios-en-excel"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Curso gratis</p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">Inventarios en Excel</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Kardex, entradas, salidas y valoración del inventario.
          </p>
        </a>
        <a
          href="/categoria/excel-macros-relax-online"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Curso gratis</p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">Macros en Excel</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Grabadora, seguridad, primera macro y código VBA.
          </p>
        </a>
        <a
          href="/categoria/envivo-excel-masters-pro-01"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-300"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Clases grabadas</p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">Sesiones en vivo de Excel</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Talleres de ConTabilizalo: tablas dinámicas, Power Query, Power Pivot y Power BI.
          </p>
        </a>
      </section>

      <section aria-labelledby="articulos-excel-heading" className="space-y-5">
        <header className="max-w-2xl">
          <p className="eyebrow mb-2">Guías</p>
          <h2 id="articulos-excel-heading" className="font-display text-2xl font-bold text-slate-900">
            Elige un artículo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Funciones, macros y casos de Excel, ordenados por tema. El listado completo está en{' '}
            <a href="/categoria/guias-de-excel" className="font-medium text-brand-700 hover:underline">
              Guías de Excel
            </a>
            .
          </p>
        </header>

        <div className="grid gap-4 xl:grid-cols-2">
          {groups.map((group) => {
            const tone = GROUP_TONE[group.id] ?? GROUP_TONE.busquedas;
            return (
              <section
                key={group.id}
                id={`tema-${group.id}`}
                className={`scroll-mt-24 rounded-2xl border p-5 shadow-sm ${tone.card}`}
                aria-labelledby={`tema-${group.id}-heading`}
              >
                <div className="flex items-start gap-3">
                  <GroupIcon id={group.id} />
                  <div>
                    <h3
                      id={`tema-${group.id}-heading`}
                      className="font-display text-lg font-bold text-slate-900"
                    >
                      {group.title}
                    </h3>
                    <p className={`text-xs font-semibold ${tone.count}`}>
                      {group.items.length === 1 ? '1 artículo' : `${group.items.length} artículos`}
                    </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="block rounded-lg bg-white/70 px-2 py-1.5 text-sm leading-snug text-slate-800 hover:bg-white hover:text-brand-800"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="formatos-excel-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 id="formatos-excel-heading" className="font-display text-lg font-bold text-slate-900">
          Formatos para descargar
        </h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {EXCEL_FORMAT_LINKS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-sm font-medium text-brand-700 hover:underline">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          El resto de plantillas está en{' '}
          <a href="/descargas" className="font-medium text-brand-700 hover:underline">
            Descargas
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="admix-excel-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 id="admix-excel-heading" className="font-display text-lg font-bold text-slate-900">
          Uso de ADMIX
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Estas clases muestran la plantilla. No forman parte del temario de inventarios.{' '}
          <a href="/admix" className="font-medium text-brand-700 hover:underline">
            Ver ADMIX
          </a>
          .
        </p>
        <ul className="mt-4 space-y-2">
          {admix.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-sm font-medium text-brand-700 hover:underline">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="masters-excel-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Clases grabadas</p>
        <h2 id="masters-excel-heading" className="mt-1 font-display text-xl font-bold text-slate-900">
          <a href="/categoria/envivo-excel-masters-pro-01" className="hover:text-brand-700">
            Sesiones en vivo de Excel
          </a>
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Talleres en vivo de ConTabilizalo, grabados para verlos cuando quieras. Tablas dinámicas, Power Query y macros.
        </p>
        <ul className="mt-3 space-y-1.5">
          {masters.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-sm text-slate-700 hover:text-brand-700 hover:underline">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
