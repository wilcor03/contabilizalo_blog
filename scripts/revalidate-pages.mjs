/**
 * Refresca solo las páginas que cambiaron.
 *
 *   node scripts/revalidate-pages.mjs --slug formato-libro-diario-excel-gratis
 *   node scripts/revalidate-pages.mjs --category descargas
 *   node scripts/revalidate-pages.mjs --path /tabla-retencion-laboral
 *   node scripts/revalidate-pages.mjs --year
 *
 * Lee REVALIDATE_SECRET de .env.local o del entorno.
 * Destino: REVALIDATE_URL, o NEXT_PUBLIC_SITE_URL, o https://contabilizalo.com
 */
import { readFileSync } from 'fs';
import path from 'path';

function loadEnvFile(file) {
  try {
    const text = readFileSync(file, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq < 1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    /* el archivo puede no existir */
  }
}

loadEnvFile(path.join(process.cwd(), '.env.local'));

const args = process.argv.slice(2);
function flag(name) {
  const index = args.indexOf(name);
  if (index < 0) return '';
  return args[index + 1] || '';
}

const secret = process.env.REVALIDATE_SECRET?.trim();
if (!secret) {
  console.error('Falta REVALIDATE_SECRET en el entorno o en .env.local');
  process.exit(1);
}

const base = (
  process.env.REVALIDATE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  'https://contabilizalo.com'
).replace(/\/$/, '');

let body;
if (args.includes('--year')) {
  body = { year: true };
} else if (flag('--category')) {
  body = { type: 'category', slug: flag('--category') };
} else if (flag('--path')) {
  body = { paths: [flag('--path')] };
} else if (flag('--slug')) {
  body = { type: 'post', slug: flag('--slug') };
  const category = flag('--category-slug');
  if (category) body.categorySlug = category;
} else {
  console.error('Usa --slug, --category, --path o --year');
  process.exit(1);
}

const response = await fetch(`${base}/api/revalidate`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${secret}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});

const payload = await response.json().catch(() => ({}));
if (!response.ok) {
  console.error(payload.error || `HTTP ${response.status}`);
  process.exit(1);
}

console.log(`Refrescadas ${payload.paths?.length ?? 0} rutas`);
for (const item of payload.paths || []) console.log(item);
