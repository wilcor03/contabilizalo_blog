import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * /ops pide el secreto.
 * /categoria solo entra aquí para pasar `?page=n` a `/pagina/n` sin dejar la query.
 * www y los alias de Vercel se redirigen en next.config.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const category = pathname.match(/^\/categoria\/([^/]+)\/?$/);
  const rawPage = request.nextUrl.searchParams.get('page');
  if (category && rawPage) {
    const page = Number.parseInt(rawPage, 10);
    const url = request.nextUrl.clone();
    url.searchParams.delete('page');
    if (Number.isInteger(page) && page >= 2 && page <= 10_000) {
      url.pathname = `/categoria/${category[1]}/pagina/${page}`;
    }
    return NextResponse.redirect(url, 308);
  }

  if (!pathname.startsWith('/ops')) {
    return NextResponse.next();
  }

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

  return NextResponse.next();
}

export const config = {
  matcher: ['/ops', '/ops/:path*', '/categoria/:path*'],
};
