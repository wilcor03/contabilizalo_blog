import {
  AUXILIO_2026,
  AUXILIO_2027,
  SMMLV_2026,
  SMMLV_2027,
  SMMLV_2027_DECREE,
  UVT_2026,
  formatPesos,
  isSmmlv2027Vigente,
} from '@/lib/laborIndicators';

const vigente = [
  { label: 'Salario mínimo 2026', value: formatPesos(SMMLV_2026), href: '/salario-minimo-colombia' },
  { label: 'Auxilio 2026', value: formatPesos(AUXILIO_2026), href: '/salario-minimo-colombia' },
  { label: 'UVT 2026', value: formatPesos(UVT_2026), href: '/valor-uvt-colombia' },
] as const;

/**
 * Encabezado del home: propuesta del sitio y cifras que hoy se consultan.
 */
export default function HomeHero() {
  const decree = isSmmlv2027Vigente() && SMMLV_2027_DECREE ? SMMLV_2027_DECREE : null;

  return (
    <section className="home-hero mb-10 sm:mb-12" aria-labelledby="home-hero-heading">
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-8">
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-4">Contabilidad · Excel · Colombia</p>
          <h1 id="home-hero-heading" className="page-title">
            Aprende contabilidad y Excel, y resuelve la cifra del día
          </h1>
          <p className="home-hero__lead mt-4">
            Cursos gratis, consultas con la norma vigente y plantillas para practicar. Pensado para
            Colombia: nómina, impuestos, NIIF y el trabajo diario en Excel.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#cursos-gratis" className="btn-primary justify-center">
              Ver cursos gratis
            </a>
            <a
              href="/descargas"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-display text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-400 hover:text-brand-800"
            >
              Descargar plantillas
            </a>
          </div>
        </div>

        <aside
          className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm ring-1 ring-slate-100 sm:p-6"
          aria-label="Cifras de consulta"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
            Rige ahora
          </p>
          <dl className="mt-4 space-y-3">
            {vigente.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-slate-600">
                  <a href={item.href} className="hover:text-brand-700 hover:underline">
                    {item.label}
                  </a>
                </dt>
                <dd className="font-display text-base font-bold tabular-nums text-slate-900">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Desde el 1 de enero de 2027
            </p>
            <dl className="mt-3 space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-slate-600">
                  <a href="/salario-minimo-2027" className="hover:text-brand-700 hover:underline">
                    Salario mínimo 2027
                  </a>
                </dt>
                <dd className="font-display text-base font-bold tabular-nums text-slate-900">
                  {formatPesos(SMMLV_2027)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-sm text-slate-600">
                  <a href="/auxilio-transporte-2027" className="hover:text-brand-700 hover:underline">
                    Auxilio 2027
                  </a>
                </dt>
                <dd className="font-display text-base font-bold tabular-nums text-slate-900">
                  {formatPesos(AUXILIO_2027)}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {decree
                ? `${decree} y Decreto 1986 de 2026. Hasta el 31 de diciembre de 2026 siguen las cifras de 2026.`
                : 'Cifras anunciadas para 2027. Hasta esa fecha siguen las de 2026.'}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
