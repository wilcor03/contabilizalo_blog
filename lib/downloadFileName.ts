/**
 * Nombre de archivo al guardar en disco:
 * ConTabilizalo_NOMBRE_ARCHIVO_FECHA.ext
 */

const EXT_BY_TYPE: Record<string, string> = {
  excel: 'xlsx',
  zip: 'zip',
  pdf: 'pdf',
  word: 'docx',
  ppt: 'pptx',
  txt: 'txt',
  xml: 'xml',
};

/** Convierte un título a UPPER_SNAKE_CASE (sin acentos). */
export function toUpperSnakeCase(input: string): string {
  const base = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .toUpperCase();
  return base || 'ARCHIVO';
}

/** Fecha de descarga YYYYMMDD (local). */
export function downloadDateStamp(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

function extensionFromUrl(url: string): string | undefined {
  try {
    const path = new URL(url, 'https://example.local').pathname;
    const m = path.match(/\.([a-z0-9]{1,8})$/i);
    return m?.[1]?.toLowerCase();
  } catch {
    return undefined;
  }
}

/**
 * Construye: ConTabilizalo_NOMBRE_ARCHIVO_FECHA.ext
 */
export function buildContabilizaloDownloadFilename(
  displayName: string,
  sourceUrl: string,
  fileType?: string
): string {
  const name = toUpperSnakeCase(displayName);
  const date = downloadDateStamp();
  const ext =
    extensionFromUrl(sourceUrl) ||
    (fileType ? EXT_BY_TYPE[fileType] : undefined) ||
    'bin';
  return `ConTabilizalo_${name}_${date}.${ext}`;
}
