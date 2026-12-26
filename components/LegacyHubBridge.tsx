import type { DownloadCatalogEntry } from '@/lib/downloadsCatalog';
import { withFormatYear } from '@/lib/formatYear';

interface LegacyHubBridgeProps {
  entry: DownloadCatalogEntry;
}

/**
 * Enlace rastreable desde un post viejo que ya rankea hacia el artículo
 * vigente del hub. No sustituye la descarga ni reescribe el cuerpo.
 */
export default function LegacyHubBridge({ entry }: LegacyHubBridgeProps) {
  const title = withFormatYear(entry.articleTitle || entry.label, entry.postSlug);
  const href = `/${entry.postSlug}`;

  return (
    <aside
      className="mb-8 rounded-2xl border border-brand-200/80 bg-sky-50/70 px-5 py-4"
      aria-label="Artículo actualizado del formato"
    >
      <p className="text-sm leading-relaxed text-slate-700">
        La guía actualizada de este formato está en{' '}
        <a href={href} className="font-semibold text-brand-700 hover:underline">
          {title}
        </a>
        .{' '}
        <a href="/descargas" className="font-medium text-brand-700 hover:underline">
          Ver todos los formatos
        </a>
        .
      </p>
    </aside>
  );
}
