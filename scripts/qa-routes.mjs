/**
 * QA: comprueba home, cada artículo publicado y cada categoría.
 * - HTTP 2xx
 * - Content-Type HTML
 * - Cuerpo sin marcadores típicos de error de Next/React (si QA_CHECK_BODY≠0)
 *
 * Uso:
 *   1) Arranca el sitio en el MISMO host/puerto que QA_BASE_URL (p. ej. npm run dev)
 *   2) npm run qa:routes
 *
 * Variables:
 *   QA_BASE_URL       — default: NEXT_PUBLIC_SITE_URL o http://127.0.0.1:3000
 *   QA_CONCURRENCY    — default 8
 *   QA_CHECK_BODY     — "0" desactiva comprobación del HTML (solo status)
 *   QA_FAIL_ON_REDIRECT — "1" falla en 3xx
 *
 * Nota Windows/Node: si falla con "fetch failed" a localhost, prueba:
 *   QA_BASE_URL=http://127.0.0.1:3000 npm run qa:routes
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

const BASE = (
  process.env.QA_BASE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  'http://127.0.0.1:3000'
).replace(/\/$/, '');

const CONCURRENCY = Math.max(
  1,
  Math.min(32, Number.parseInt(process.env.QA_CONCURRENCY || '8', 10) || 8)
);

const STRICT_REDIRECT = process.env.QA_FAIL_ON_REDIRECT === '1';
const CHECK_BODY = process.env.QA_CHECK_BODY !== '0';

const BODY_MAX = 400_000;

/** Patrones que suelen aparecer en páginas de error de Next aunque el status sea 200 en edge cases */
const ERROR_SNIPPETS = [
  'An error occurred in the Server Components render',
  'Application error: a client-side exception has occurred',
  'Unhandled Runtime Error',
  'missing required error components',
  'Error: ',
];

async function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  const raw = await fs.readFile(full, 'utf-8');
  return JSON.parse(raw);
}

function buildPostUrl(slug) {
  return `${BASE}/${encodeURIComponent(slug)}`;
}

function buildCategoryUrl(slug) {
  return `${BASE}/categoria/${encodeURIComponent(slug)}`;
}

function bodyLooksHealthy(html) {
  if (!html || html.length < 200) {
    return { ok: false, reason: 'HTML demasiado corto o vacío' };
  }
  const lower = html.toLowerCase();
  if (!lower.includes('<body')) {
    return { ok: false, reason: 'No parece documento HTML (<body ausente)' };
  }
  for (const snip of ERROR_SNIPPETS) {
    if (html.includes(snip)) {
      return { ok: false, reason: `Contiene error: "${snip.slice(0, 48)}…"` };
    }
  }
  return { ok: true };
}

async function checkRoute(url, label) {
  const started = Date.now();
  try {
    const res = await fetch(url, {
      redirect: STRICT_REDIRECT ? 'manual' : 'follow',
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'Contabilizalo-QA/1.0',
      },
    });

    const ms = Date.now() - started;
    const ct = res.headers.get('content-type') || '';

    if (STRICT_REDIRECT && (res.status === 301 || res.status === 302 || res.status === 307 || res.status === 308)) {
      return {
        ok: false,
        label,
        url,
        status: res.status,
        contentType: ct,
        ms,
        reason: 'redirect (QA_FAIL_ON_REDIRECT=1)',
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        label,
        url,
        status: res.status,
        contentType: ct,
        ms,
        reason: `HTTP ${res.status}`,
      };
    }

    if (!ct.includes('text/html')) {
      return {
        ok: false,
        label,
        url,
        status: res.status,
        contentType: ct,
        ms,
        reason: 'content-type no es HTML',
      };
    }

    if (CHECK_BODY) {
      const buf = await res.arrayBuffer();
      const decoder = new TextDecoder('utf-8', { fatal: false });
      const html = decoder.decode(buf.slice(0, BODY_MAX));
      const bodyCheck = bodyLooksHealthy(html);
      if (!bodyCheck.ok) {
        return {
          ok: false,
          label,
          url,
          status: res.status,
          contentType: ct,
          ms,
          reason: bodyCheck.reason,
        };
      }
    }

    return { ok: true, label, url, status: res.status, ms };
  } catch (err) {
    return {
      ok: false,
      label,
      url,
      reason: err?.message || String(err),
    };
  }
}

async function runWithConcurrency(items, workerCount, handler) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (true) {
      const i = nextIndex++;
      if (i >= items.length) break;
      const item = items[i];
      results[i] = await handler(item);
    }
  }

  const n = Math.min(workerCount, items.length || 1);
  await Promise.all(Array.from({ length: n }, () => worker()));
  return results;
}

async function pingBase() {
  try {
    const r = await fetch(`${BASE}/`, { redirect: 'follow', headers: { Accept: 'text/html' } });
    return r.ok;
  } catch {
    return false;
  }
}

async function main() {
  let posts;
  let categories;
  try {
    posts = await readJson('public/data/posts.json');
    categories = await readJson('public/data/categories.json');
  } catch (e) {
    console.error(
      'No se pudieron leer public/data/posts.json o categories.json.',
      '\nAsegúrate de existir esos archivos (build de datos).',
      '\n',
      e.message || e
    );
    process.exit(1);
  }

  const postRoutes = posts
    .filter((p) => p.status === 'publish' && p.slug?.current)
    .map((p) => ({
      label: `post:${p.slug.current}`,
      url: buildPostUrl(p.slug.current),
    }));

  const categoryRoutes = categories
    .filter((c) => c.slug?.current)
    .map((c) => ({
      label: `categoria:${c.slug.current}`,
      url: buildCategoryUrl(c.slug.current),
    }));

  const routes = [
    { label: 'home:/', url: `${BASE}/` },
    ...postRoutes,
    ...categoryRoutes,
  ];

  console.log(`QA_BASE_URL=${BASE}`);
  console.log(`QA_CHECK_BODY=${CHECK_BODY ? '1' : '0'}`);
  console.log(
    `Rutas: ${routes.length} (home + ${postRoutes.length} artículos + ${categoryRoutes.length} categorías)`
  );
  console.log(`Concurrencia: ${CONCURRENCY}\n`);

  const alive = await pingBase();
  if (!alive) {
    console.error(
      `No se pudo conectar a ${BASE}/ (home).\n` +
        '  → Arranca Next en ese host/puerto (npm run dev / npm run start).\n' +
        '  → En Windows, si usas localhost en el navegador pero Node falla, prueba:\n' +
        '     QA_BASE_URL=http://127.0.0.1:PUERTO npm run qa:routes\n'
    );
    process.exit(1);
  }

  const results = await runWithConcurrency(routes, CONCURRENCY, (route) =>
    checkRoute(route.url, route.label)
  );

  let fail = 0;
  for (const r of results) {
    if (r.ok) {
      console.log(`OK   ${r.status} ${String(r.ms).padStart(4)}ms  ${r.label}`);
    } else {
      fail++;
      const detail = [r.reason, r.status, r.contentType].filter(Boolean).join(' | ');
      console.log(`FAIL ${r.label}`);
      console.log(`     ${r.url}`);
      console.log(`     ${detail}\n`);
    }
  }

  const ok = results.length - fail;
  console.log(`\nResumen: ${ok}/${results.length} OK`);
  if (fail > 0) {
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
