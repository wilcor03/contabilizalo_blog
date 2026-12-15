import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Gate simple para /ops.
 *
 * Nota canónica: en Vercel hoy `contabilizalo.com` → 308 → `www.contabilizalo.com`.
 * No redirigir www→apex aquí (crea bucle). Cuando en Domains dejes el apex como
 * primario y www→apex, se puede volver a añadir el 301 www→apex.
 */
export function middleware(request: NextRequest) {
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
