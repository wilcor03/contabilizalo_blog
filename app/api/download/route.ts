import { readFile } from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';
import { getMediaBaseUrl } from '@/lib/mediaUrl';
import { getSiteUrl } from '@/lib/siteUrl';
import { buildContabilizaloDownloadFilename } from '@/lib/downloadFileName';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SAFE_NAME = /^ConTabilizalo_[A-Z0-9_]+_\d{8}\.[a-z0-9]{1,8}$/i;

const MIME: Record<string, string> = {
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  xltx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.template',
  xlsm: 'application/vnd.ms-excel.sheet.macroEnabled.12',
  xls: 'application/vnd.ms-excel',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/msword',
  pdf: 'application/pdf',
  zip: 'application/zip',
  txt: 'text/plain; charset=utf-8',
  xml: 'application/xml; charset=utf-8',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

function extOf(p: string): string {
  const m = p.match(/\.([a-z0-9]{1,8})$/i);
  return m?.[1]?.toLowerCase() || '';
}

function attachmentHeaders(filename: string, contentType: string, length?: number): Headers {
  const headers = new Headers({
    'Content-Type': contentType,
    'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
    'Cache-Control': 'private, no-store',
  });
  if (typeof length === 'number') headers.set('Content-Length', String(length));
  return headers;
}

function allowedUpstream(raw: string): URL | null {
  let url: URL;
  try {
    url = new URL(raw, getSiteUrl());
  } catch {
    return null;
  }

  const site = new URL(getSiteUrl());
  const mediaBase = getMediaBaseUrl();
  const allowedHosts = new Set<string>([site.host.toLowerCase()]);
  if (mediaBase) {
    try {
      allowedHosts.add(new URL(mediaBase).host.toLowerCase());
    } catch {
      /* ignore */
    }
  }

  if (!allowedHosts.has(url.host.toLowerCase())) return null;

  const p = url.pathname;
  if (p.startsWith('/media/') || p.startsWith('/downloads/')) return url;
  if (mediaBase && (p.startsWith('/uploads/') || p.startsWith('/images/'))) return url;
  return null;
}

/** Lee desde public/ si la ruta es /media o /downloads. */
async function tryLocalPublic(pathname: string): Promise<Buffer | null> {
  if (!pathname.startsWith('/media/') && !pathname.startsWith('/downloads/')) {
    return null;
  }
  // Evitar path traversal
  const rel = pathname.replace(/^\/+/, '');
  if (rel.includes('..')) return null;
  const abs = path.join(process.cwd(), 'public', rel);
  const publicRoot = path.join(process.cwd(), 'public');
  if (!abs.startsWith(publicRoot)) return null;
  try {
    return await readFile(abs);
  } catch {
    return null;
  }
}

/**
 * Proxy de descarga con Content-Disposition forzado:
 * ConTabilizalo_NOMBRE_FECHA.ext
 */
export async function GET(req: NextRequest) {
  const src = req.nextUrl.searchParams.get('src')?.trim();
  const title = req.nextUrl.searchParams.get('title')?.trim() || 'ARCHIVO';
  const fileType = req.nextUrl.searchParams.get('type')?.trim() || undefined;
  let filename = req.nextUrl.searchParams.get('filename')?.trim() || '';

  if (!src) {
    return NextResponse.json({ error: 'src requerido' }, { status: 400 });
  }

  const upstream = allowedUpstream(src);
  if (!upstream) {
    return NextResponse.json({ error: 'origen no permitido' }, { status: 400 });
  }

  if (!filename || !SAFE_NAME.test(filename)) {
    filename = buildContabilizaloDownloadFilename(title, upstream.pathname, fileType);
  }

  const local = await tryLocalPublic(upstream.pathname);
  if (local) {
    const mime = MIME[extOf(filename)] || MIME[extOf(upstream.pathname)] || 'application/octet-stream';
    // Node 24: Buffer/SharedArrayBuffer vs DOM BodyInit — copiar a ArrayBuffer limpio.
    const bytes = new Uint8Array(local.length);
    bytes.set(local);
    return new NextResponse(bytes, {
      status: 200,
      headers: attachmentHeaders(filename, mime, local.length),
    });
  }

  try {
    const res = await fetch(upstream, {
      headers: { Accept: '*/*' },
      cache: 'no-store',
    });
    if (!res.ok || !res.body) {
      return NextResponse.json(
        { error: `upstream ${res.status}` },
        { status: res.status === 404 ? 404 : 502 }
      );
    }
    const contentType =
      res.headers.get('content-type') ||
      MIME[extOf(filename)] ||
      'application/octet-stream';
    const len = res.headers.get('content-length');
    const headers = attachmentHeaders(filename, contentType, len ? Number(len) : undefined);
    return new NextResponse(res.body, { status: 200, headers });
  } catch {
    return NextResponse.json({ error: 'no se pudo obtener el archivo' }, { status: 502 });
  }
}
