import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const COOKIE = 'ops_dashboard';

export async function POST(request: Request) {
  const expected = process.env.OPS_DASHBOARD_SECRET?.trim();
  if (!expected) {
    return NextResponse.json(
      { error: 'OPS_DASHBOARD_SECRET no configurado' },
      { status: 503 },
    );
  }

  let body: { secret?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  if (!body.secret || body.secret !== expected) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const jar = cookies();
  jar.set(COOKIE, expected, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const jar = cookies();
  jar.delete(COOKIE);
  return NextResponse.json({ ok: true });
}
