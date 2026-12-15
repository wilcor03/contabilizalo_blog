/**
 * Flip Contabilizalo domains: apex primary, www → 301 apex.
 * Uses Vercel CLI auth on this machine (does not print the token).
 *
 *   node scripts/fix-vercel-apex-canonical.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const PROJECT_ID = 'prj_mHRhmW2ptrkHb3nDaAVtz2Quc1Op';
const TEAM_ID = 'team_fVo1P4TbfbY8AYysd62vUF9q';
const APEX = 'contabilizalo.com';
const WWW = 'www.contabilizalo.com';

function loadEnvLocal() {
  const envPath = join(ROOT, '.env.local');
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (!m) continue;
    if (!process.env[m[1]]) {
      let v = m[2].trim();
      if (
        (v.startsWith('"') && v.endsWith('"')) ||
        (v.startsWith("'") && v.endsWith("'"))
      ) {
        v = v.slice(1, -1);
      }
      process.env[m[1]] = v;
    }
  }
}

function loadToken() {
  loadEnvLocal();
  if (process.env.VERCEL_TOKEN?.trim()) return process.env.VERCEL_TOKEN.trim();

  const candidates = [
    join(homedir(), 'AppData', 'Roaming', 'com.vercel.cli', 'auth.json'),
    join(homedir(), 'AppData', 'Local', 'com.vercel.cli', 'auth.json'),
    join(homedir(), '.local', 'share', 'com.vercel.cli', 'auth.json'),
    join(homedir(), '.config', 'com.vercel', 'auth.json'),
    join(homedir(), '.vercel', 'auth.json'),
  ];
  for (const p of candidates) {
    if (!existsSync(p)) continue;
    try {
      const j = JSON.parse(readFileSync(p, 'utf8'));
      const token = j.token || j.accessToken || j?.credentials?.token;
      if (token) return token;
    } catch {
      /* next */
    }
  }
  throw new Error(
    'No Vercel token. Add VERCEL_TOKEN=… to .env.local or run: npx vercel login'
  );
}

async function api(method, path, body, token) {
  const url = new URL(`https://api.vercel.com${path}`);
  url.searchParams.set('teamId', TEAM_ID);
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const msg = data?.error?.message || data?.message || text.slice(0, 300);
    throw new Error(`${method} ${path} → ${res.status}: ${msg}`);
  }
  return data;
}

async function main() {
  const token = loadToken();
  console.log('Auth OK (token not printed)');

  // 1) Clear redirect on apex (make it primary)
  console.log('PATCH apex: clear redirect…');
  await api(
    'PATCH',
    `/v9/projects/${PROJECT_ID}/domains/${APEX}`,
    { redirect: null, redirectStatusCode: null },
    token
  );

  // 2) Point www → apex
  console.log('PATCH www: redirect → apex 301…');
  await api(
    'PATCH',
    `/v9/projects/${PROJECT_ID}/domains/${WWW}`,
    { redirect: APEX, redirectStatusCode: 301 },
    token
  );

  console.log('Done. Verify:');
  console.log('  curl -sI https://contabilizalo.com/ | findstr Location');
  console.log('  curl -sI https://www.contabilizalo.com/ | findstr Location');
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
