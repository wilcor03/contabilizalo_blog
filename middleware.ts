import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { CANONICAL_HOST, hostnameOf, isAllowedSiteHost } from '@/lib/canonicalHost';

/**
 * El sitio público vive solo en contabilizalo.com.
 * www, el alias de Vercel y las URLs de cada despliegue redirigen ahí.
 * Localhost queda fuera para poder revisar en desarrollo.
 */
export function middleware(request: NextRequest) {
  const hostname = hostnameOf(
    request.headers.get('x-forwarded-host') || request.headers.get('host'),
  );

  if (hostname && !isAllowedSiteHost(hostname)) {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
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
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
