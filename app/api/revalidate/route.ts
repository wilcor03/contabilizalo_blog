import { timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  refreshFormatYearPages,
  refreshPaths,
  refreshPublishedCategory,
  refreshPublishedPost,
} from '@/lib/refreshPublishedPages';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function secretMatches(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function readSecret(request: NextRequest): string {
  const header = request.headers.get('authorization') || '';
  if (header.toLowerCase().startsWith('bearer ')) return header.slice(7).trim();
  return request.headers.get('x-revalidate-secret')?.trim() || '';
}

function slugFromBody(body: Record<string, unknown>): string {
  if (typeof body.slug === 'string') return body.slug;
  if (body.slug && typeof body.slug === 'object' && 'current' in body.slug) {
    const current = (body.slug as { current?: unknown }).current;
    if (typeof current === 'string') return current;
  }
  return '';
}

export async function POST(request: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET?.trim();
  if (!expected) {
    return NextResponse.json({ error: 'REVALIDATE_SECRET no configurado' }, { status: 503 });
  }
  if (!secretMatches(readSecret(request), expected)) {
    return NextResponse.json({ error: 'no autorizado' }, { status: 401 });
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  try {
    if (body.year === true) {
      const paths = await refreshFormatYearPages();
      return NextResponse.json({ ok: true, paths });
    }

    if (Array.isArray(body.paths)) {
      const paths = refreshPaths(body.paths.filter((item): item is string => typeof item === 'string'));
      return NextResponse.json({ ok: true, paths });
    }

    const type = typeof body._type === 'string' ? body._type : typeof body.type === 'string' ? body.type : 'post';
    const slug = slugFromBody(body);
    if (!slug) {
      return NextResponse.json({ error: 'slug requerido' }, { status: 400 });
    }

    if (type === 'category') {
      const paths = await refreshPublishedCategory(slug);
      return NextResponse.json({ ok: true, paths });
    }

    const categorySlug = typeof body.categorySlug === 'string' ? body.categorySlug : undefined;
    const paths = await refreshPublishedPost(slug, categorySlug);
    return NextResponse.json({ ok: true, paths });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'no se pudo refrescar';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
