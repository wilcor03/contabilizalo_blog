import { relatedDownloadFormats } from '@/lib/downloadRelated';

interface DownloadsCategoryRailProps {
  currentSlug: string;
  /** En el artículo, debajo del texto y solo en pantallas chicas. */
  mobile?: boolean;
}

/**
 * Formatos cercanos del artículo. El catálogo completo está en /descargas.
 */
export default function DownloadsCategoryRail({
  currentSlug,
  mobile = false,
}: DownloadsCategoryRailProps) {
  const items = relatedDownloadFormats(currentSlug);
  if (items.length === 0) return null;

  return (
    <nav
      className={
        mobile
          ? 'mt-10 rounded-xl border border-gray-200 bg-white p-4 shadow-sm lg:hidden'
          : 'rounded-xl border border-gray-200 bg-white p-3 shadow-sm'
      }
      aria-label="Formatos relacionados"
    >
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
        Formatos relacionados
      </p>
      <ul className="mt-2 space-y-0.5 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`/${item.slug}`}
              className="block rounded-lg px-2 py-2 leading-snug text-gray-700 transition-colors hover:bg-slate-50 hover:text-brand-800"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="/descargas"
        className="mt-3 block border-t border-gray-100 pt-3 text-sm font-semibold text-brand-700 hover:text-brand-800"
      >
        Ver todos los formatos →
      </a>
    </nav>
  );
}
