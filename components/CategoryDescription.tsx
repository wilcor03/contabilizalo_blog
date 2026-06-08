import { sanitizeRichHtml } from '@/lib/sanitizeHtml';
import { rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';

/**
 * Descripción de categoría con HTML del legado (Summernote).
 * No usar dentro de un <p>: el contenido puede traer <h2>, <div>, etc.
 */
export default function CategoryDescription({ html }: { html: string }) {
  let safe = '';
  try {
    safe = sanitizeRichHtml(html);
  } catch {
    return null;
  }
  if (!safe) return null;

  const safeWithMedia = rewriteMediaUrlsInHtml(safe);

  return (
    <div
      className="post-body max-w-2xl text-gray-600"
      dangerouslySetInnerHTML={{ __html: safeWithMedia }}
    />
  );
}
