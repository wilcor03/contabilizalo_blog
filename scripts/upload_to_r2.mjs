/**
 * Sube public/media/** a Cloudflare R2 manteniendo la misma estructura de carpetas.
 *
 * Uso:
 *   node scripts/upload_to_r2.mjs
 *   node scripts/upload_to_r2.mjs --prefix images --force
 *   node scripts/upload_to_r2.mjs --prefix images/covers
 *
 * Flags:
 *   --force   Sobrescribe claves que ya existen (necesario tras regenerar portadas).
 *   --prefix  Solo sube bajo esa ruta relativa a public/media (ej. images, images/covers).
 *
 * Credenciales: scripts/.env (gitignored)
 */
import { S3Client, PutObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative, extname } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// ─── Cargar .env manualmente ────────────────────────────────────────────────
const __dir = dirname(fileURLToPath(import.meta.url));
const envPath = join(__dir, '.env');
for (const line of readFileSync(envPath, 'utf-8').split('\n')) {
  const [key, ...rest] = line.split('=');
  if (key && key.trim() && !key.startsWith('#')) {
    process.env[key.trim()] = rest.join('=').trim();
  }
}

const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const prefixIdx = args.indexOf('--prefix');
const PREFIX = prefixIdx >= 0 ? (args[prefixIdx + 1] || '').replace(/^\/+|\/+$/g, '').replace(/\\/g, '/') : '';

const BUCKET    = process.env.R2_BUCKET;
const ENDPOINT  = process.env.R2_ENDPOINT;
const MEDIA_DIR = join(__dir, '..', 'public', 'media');

const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.gif': 'image/gif',  '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.xls': 'application/vnd.ms-excel',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.ppsx': 'application/vnd.openxmlformats-officedocument.presentationml.slideshow',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.doc': 'application/msword',
  '.zip': 'application/zip',
  '.txt': 'text/plain',
  '.pbix': 'application/octet-stream',
  '.frm': 'application/octet-stream',
  '.json': 'application/json',
};

const s3 = new S3Client({
  region: 'auto',
  endpoint: ENDPOINT,
  credentials: {
    accessKeyId:     process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

function listFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) results.push(...listFiles(full));
    else results.push(full);
  }
  return results;
}

async function exists(key) {
  try {
    await s3.send(new HeadObjectCommand({ Bucket: BUCKET, Key: key }));
    return true;
  } catch { return false; }
}

async function main() {
  if (!BUCKET || !ENDPOINT) {
    throw new Error('Faltan R2_BUCKET / R2_ENDPOINT en scripts/.env');
  }

  let files = listFiles(MEDIA_DIR);
  if (PREFIX) {
    files = files.filter((f) => {
      const key = relative(MEDIA_DIR, f).replace(/\\/g, '/');
      return key === PREFIX || key.startsWith(PREFIX + '/');
    });
  }

  console.log(`Archivos a subir: ${files.length}${PREFIX ? ` (prefix=${PREFIX})` : ''}${FORCE ? ' [FORCE]' : ''}\n`);

  let uploaded = 0, skipped = 0, failed = 0;

  for (let i = 0; i < files.length; i++) {
    const filePath = files[i];
    const key = relative(MEDIA_DIR, filePath).replace(/\\/g, '/');
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME[ext] ?? 'application/octet-stream';

    if ((i + 1) % 50 === 0 || i === files.length - 1) {
      process.stdout.write(`\r[${i + 1}/${files.length}] ✓ subidos:${uploaded}  ⏭ existentes:${skipped}  ✗ errores:${failed}   `);
    }

    if (!FORCE && await exists(key)) { skipped++; continue; }

    // Portadas regeneradas: no marcar immutable para poder refrescar sin purga eterna.
    const isCoverish =
      key.startsWith('images/covers/') ||
      /^images\/[a-f0-9]{32}\.(jpe?g|png|webp)$/i.test(key);
    const cacheControl = FORCE && isCoverish
      ? 'public, max-age=86400'
      : 'public, max-age=31536000, immutable';

    try {
      await s3.send(new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: readFileSync(filePath),
        ContentType: contentType,
        CacheControl: cacheControl,
      }));
      uploaded++;
    } catch (err) {
      failed++;
      console.error(`\nERROR ${key}: ${err.message}`);
    }
  }

  console.log(`\n\n✅ Subida completa`);
  console.log(`   Subidos:    ${uploaded}`);
  console.log(`   Ya existían: ${skipped}`);
  console.log(`   Errores:    ${failed}`);
}

main().catch(console.error);
