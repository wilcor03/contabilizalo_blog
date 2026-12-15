/**
 * Franja liviana de novedad normativa (casi cero peso vs. ads/imágenes del home).
 * Enlaza landings de pico sin duplicar tablas ni hero.
 */
export default function HomeIndicatorsStrip() {
  return (
    <aside
      className="mb-10 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-left shadow-sm sm:mb-12 sm:px-5"
      aria-label="Novedad salario mínimo 2027"
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-900/80">
        Novedad · dic 2026
      </p>
      <p className="mt-1 text-sm leading-snug text-slate-800 sm:text-base">
        <strong className="font-semibold">Salario mínimo 2027 anunciado:</strong>{' '}
        $1.927.746 · Auxilio $294.254{' '}
        <span className="text-slate-600">(pendiente decreto)</span>
      </p>
      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold">
        <a
          href="/salario-minimo-2027"
          className="text-brand-700 underline-offset-2 hover:underline"
        >
          Ver SMMLV 2027 →
        </a>
        <a
          href="/auxilio-transporte-2027"
          className="text-brand-700 underline-offset-2 hover:underline"
        >
          Auxilio de transporte →
        </a>
      </p>
    </aside>
  );
}
