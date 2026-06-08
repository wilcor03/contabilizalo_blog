// Convierte public/data/categories.json y posts.json → NDJSON para Sanity import
// Uso: node scripts/json_to_ndjson.mjs

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dir, '..');
const dataDir = resolve(root, 'public', 'data');
const outDir = resolve(__dir, 'output');
mkdirSync(outDir, { recursive: true });

function fixDatetime(value) {
  if (!value) return value;
  if (value.includes('T')) return value.endsWith('Z') ? value : value + 'Z';
  return value.trim().replace(/\s+/, 'T') + 'Z';
}

function toRef(obj) {
  if (!obj || !obj._id) return null;
  return { _type: 'reference', _ref: obj._id };
}

// ─── Categorías ──────────────────────────────────────────────────────────────
const catsRaw = JSON.parse(readFileSync(`${dataDir}/categories.json`, 'utf-8'));
const catsLines = catsRaw.map(cat => {
  const doc = { ...cat, _type: 'category' };
  if (doc.seoDescription === '') delete doc.seoDescription;
  return JSON.stringify(doc);
}).join('\n') + '\n';
writeFileSync(`${outDir}/categories.ndjson`, catsLines, 'utf-8');
console.log(`✓ categories.ndjson — ${catsRaw.length} documentos`);

// ─── Posts + extraer autores ──────────────────────────────────────────────────
const postsRaw = JSON.parse(readFileSync(`${dataDir}/posts.json`, 'utf-8'));
const authors = {};
const postsLines = postsRaw.map(post => {
  const doc = { ...post };
  doc.publishedAt = fixDatetime(doc.publishedAt);
  doc._updatedAt  = fixDatetime(doc._updatedAt);

  // category: objeto embebido → referencia
  if (doc.category && typeof doc.category === 'object' && doc.category._id) {
    doc.category = toRef(doc.category);
  }

  // author: objeto embebido → referencia + guardar
  if (doc.author && typeof doc.author === 'object' && doc.author._id) {
    const a = doc.author;
    if (!authors[a._id]) authors[a._id] = { _id: a._id, _type: 'author', name: a.name || '' };
    doc.author = toRef(a);
  }

  // relatedPosts: lista de objetos → lista de referencias
  if (Array.isArray(doc.relatedPosts) && doc.relatedPosts.length > 0) {
    doc.relatedPosts = doc.relatedPosts
      .filter(p => p && p._id)
      .map(toRef);
  } else {
    delete doc.relatedPosts;
  }

  if (doc.seoDescription === '') delete doc.seoDescription;
  return JSON.stringify(doc);
}).join('\n') + '\n';
writeFileSync(`${outDir}/posts.ndjson`, postsLines, 'utf-8');
console.log(`✓ posts.ndjson    — ${postsRaw.length} documentos`);

// ─── Autores ─────────────────────────────────────────────────────────────────
const authList = Object.values(authors);
const authLines = authList.map(a => JSON.stringify(a)).join('\n') + '\n';
writeFileSync(`${outDir}/authors.ndjson`, authLines, 'utf-8');
console.log(`✓ authors.ndjson  — ${authList.length} documentos`);

console.log('\nArchivos en:', outDir);
console.log('\nImportar a Sanity (ejecuta desde la raíz del proyecto):');
console.log('  npx sanity@latest dataset import scripts/output/authors.ndjson production --replace');
console.log('  npx sanity@latest dataset import scripts/output/categories.ndjson production --replace');
console.log('  npx sanity@latest dataset import scripts/output/posts.ndjson production --replace');
