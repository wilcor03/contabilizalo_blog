/**
 * Divide HTML después del cierre del párrafo n-ésimo (`</p>`), case-insensitive.
 * Sirve para insertar un anuncio in-article tras ~2 párrafos (recomendación AdSense).
 */
export function splitHtmlAfterNthParagraph(
  html: string,
  paragraphIndex: number
): [string, string] | null {
  if (!html?.trim() || paragraphIndex < 1) return null;
  const lower = html.toLowerCase();
  const token = '</p>';
  let pos = 0;
  for (let i = 0; i < paragraphIndex; i++) {
    const idx = lower.indexOf(token, pos);
    if (idx === -1) return null;
    pos = idx + token.length;
  }
  return [html.slice(0, pos), html.slice(pos)];
}
