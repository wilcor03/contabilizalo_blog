/**
 * Push oleada 2 SEO fields from public/data/posts.json → Sanity production.
 * Requires SANITY_API_TOKEN with write access.
 *
 *   node scripts/push-wave2-to-sanity.mjs
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SLUGS = new Set([
  'contabilizacion-de-gastos-por-publicidad-y-propaganda',
  '33-como-se-contabilizan-los-sobrantes-en-caja',
  'sumarsiconjunto-sumar-con-multiples-condiciones-en-excel',
  '8-contabilizacion-gastos-del-registro-mercantil',
  'como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso',
  '9-contabilizacion-de-gastos-pagados-por-anticipado',
]);

function loadEnvLocal() {
  try {
    const raw = readFileSync(join(ROOT, '.env.local'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (!m) continue;
      if (!process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
  } catch {
    /* optional */
  }
}

async function main() {
  loadEnvLocal();
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'yxpzp9wn';
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
  const token = process.env.SANITY_API_TOKEN;
  if (!token || token.includes('tu_token')) {
    throw new Error('Falta SANITY_API_TOKEN real en .env.local');
  }

  const { createClient } = await import('@sanity/client');
  const client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    token,
    useCdn: false,
  });

  const posts = JSON.parse(readFileSync(join(ROOT, 'public/data/posts.json'), 'utf8'));
  let n = 0;
  for (const p of posts) {
    const slug = p?.slug?.current;
    if (!SLUGS.has(slug)) continue;
    const id = p._id;
    if (!id) {
      console.warn('skip no _id', slug);
      continue;
    }
    await client
      .patch(id)
      .set({
        title: p.title,
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
        seoKeywords: p.seoKeywords,
        bodyHtml: p.bodyHtml,
      })
      .commit();
    console.log('patched', id, slug);
    n += 1;
  }
  console.log('ok', n);
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
