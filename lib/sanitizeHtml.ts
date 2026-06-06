import sanitizeHtml from 'sanitize-html';

/**
 * Opciones alineadas con el whitelist del ETL (bleach en migrate.py):
 * HTML legítimo de categorías / Summernote, sin scripts ni handlers.
 */
const RICH_CONTENT_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 's',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
    'a', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'div', 'span', 'iframe', 'figure', 'figcaption',
  ],
  allowedAttributes: {
    a: ['href', 'title', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
    iframe: ['src', 'width', 'height', 'allowfullscreen', 'frameborder', 'allow'],
    td: ['colspan', 'rowspan'],
    th: ['colspan', 'rowspan', 'scope'],
    '*': ['class'],
  },
  allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  allowProtocolRelative: true,
};

/** HTML seguro para insertar con dangerouslySetInnerHTML (cuerpos / descripciones ricas). */
export function sanitizeRichHtml(html: string): string {
  if (!html?.trim()) return '';
  return sanitizeHtml(html, RICH_CONTENT_OPTIONS);
}

/** Texto plano para meta description / OG (sin etiquetas). */
export function htmlToPlainText(html: string): string {
  if (!html?.trim()) return '';
  const stripped = sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  });
  return stripped.replace(/\s+/g, ' ').trim();
}
