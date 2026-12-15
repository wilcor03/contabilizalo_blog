import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Gate /ops + canónica apex (opt-in).
 *
 * Hoy Vercel tiene apex → www (308). Activar redirect www→apex solo después del flip:
 *   FORCE_APEX_REDIRECT=1  (Vercel env Production)
 * Script: scripts/fix-vercel-apex-canonical.mjs
 * Pasos: doc/ops/crawl-audit-2026-12-15.md
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase() ?? '';
  const hostname = host.split(':')[0];
  if (
    process.env.FORCE_APEX_REDIRECT === '1' &&
    hostname === 'www.contabilizalo.com'
  ) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.hostname = 'contabilizalo.com';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/ops')) {
    const secret = process.env.OPS_DASHBOARD_SECRET?.trim();
    const isLogin = pathname === '/ops/login' || pathname.startsWith('/ops/login/');
    const isPublicOpsHome = pathname === '/ops' || pathname === '/ops/';
    if (secret && !isLogin) {
      const cookie = request.cookies.get('ops_dashboard')?.value;
      if (cookie !== secret && !isPublicOpsHome) {
        const login = request.nextUrl.clone();
        login.pathname = '/ops/login';
        login.search = '';
        return NextResponse.redirect(login);
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)',
  ],
};
