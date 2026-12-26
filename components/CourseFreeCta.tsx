import { courseLessonPath } from '@/lib/contabilidadBasicaCourse';

export default function CourseFreeCta({
  slug,
  hasDownload = false,
  href,
}: {
  slug: string;
  hasDownload?: boolean;
  href?: string;
}) {
  return (
    <aside
      className="mt-10 rounded-2xl border border-brand-200/80 bg-gradient-to-br from-sky-50/90 to-white p-5 shadow-sm ring-1 ring-brand-100/60"
      aria-label="Ejemplo práctico de este tema"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
        Ejemplo práctico
      </p>
      <p className="mt-1 font-display text-lg font-bold text-slate-900">
        Ejemplo de este tema
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {hasDownload
          ? 'Abre el ejemplo resuelto de este tema y el archivo para repetirlo.'
          : 'Abre el ejemplo resuelto de este tema y sigue el registro paso a paso.'}
      </p>
      <div className="mt-4">
        <a href={href ?? courseLessonPath(slug)} className="btn-primary">
          Ver el ejemplo práctico
        </a>
      </div>
    </aside>
  );
}
