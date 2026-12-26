/** Envuelve las tablas del artículo para que en móvil se deslicen dentro de la tabla. */
export function wrapPostTables(html: string): string {
  if (!html || !/<table\b/i.test(html)) return html;
  return html
    .replace(/<table\b/gi, '<div class="post-table-wrap"><table')
    .replace(/<\/table>/gi, '</table></div>');
}
