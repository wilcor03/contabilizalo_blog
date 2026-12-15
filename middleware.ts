import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Canónica Contabilizalo: apex https://contabilizalo.com
 * + gate simple para /ops (excepto login y API de sesión).
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.toLowerCase() ?? '';
  const hostname = host.split(':')[0];

  if (hostname === 'www.contabilizalo.com') {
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
