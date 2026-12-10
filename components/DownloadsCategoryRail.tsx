import { downloadsNavItems } from '@/lib/downloadsCatalog';
import { DESCARGAS_CATEGORY_SLUG } from '@/lib/downloadCategory';

interface DownloadsCategoryRailProps {
  currentSlug: string;
  /** Compacto para móvil (acordeón). */
  collapsible?: boolean;
}

/**
 * Lista de todos los formatos del hub Descargas (artículos SEO + descarga).
 */
export default function DownloadsCategoryRail({
  currentSlug,
  collapsible = false,
}: DownloadsCategoryRailProps) {
  const items = downloadsNavItems();
  if (items.length === 0) return null;

  const list = (
    <ol
      className="max-h-[min(70vh,32rem)] space-y-0.5 overflow-y-auto overscroll-contain pr-1 text-sm"
      aria-label="Formatos disponibles para descargar"
    >
      {items.map((item, index) => {
        const isActive = item.slug === currentSlug;
        return (
          <li key={item.id}>
            <a
              href={`/${item.slug}`}
              className={`block rounded-lg px-2 py-2 leading-snug transition-colors ${
                isActive
                  ? 'bg-brand-50 font-medium text-brand-900 ring-1 ring-brand-200'
                  : 'text-gray-700 hover:bg-slate-50 hover:text-brand-800'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className="mr-1.5 tabular-nums text-xs text-gray-400">{index + 1}.</span>
              <span className="align-middle">{item.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  const header = (
    <div className="mb-2 border-b border-gray-100 pb-2">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
        Formatos disponibles
      </p>
      <a
        href={`/categoria/${DESCARGAS_CATEGORY_SLUG}`}
        className="mt-0.5 block text-sm font-semibold leading-snug text-brand-700 hover:text-brand-800"
      >
        Descargas
      </a>
      <a href="/descargas" className="mt-1 block text-xs text-brand-600 hover:underline">
        Ver página de descargas →
      </a>
    </div>
  );

  if (collapsible) {
    return (
      <details className="mb-6 rounded-xl border border-gray-200 bg-white p-3 shadow-sm lg:hidden">
        <summary className="cursor-pointer text-sm font-semibold text-slate-800">
          Ver todos los formatos ({items.length})
        </summary>
        <div className="mt-3">
          {header}
          {list}
        </div>
      </details>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {header}
      {list}
    </div>
  );
}
