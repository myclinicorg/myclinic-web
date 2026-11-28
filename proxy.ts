import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/app/lib/session';

const protectedRoutes = ['/painel'];
const publicRoutes = ['/entrar', '/cadastro', '/'];

export default async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.some(
    (route) => path === route || path.startsWith(`${route}/`),
  );
  const isPublicRoute = publicRoutes.includes(path);

  const hasSession = req.cookies.has(SESSION_COOKIE);

  if (isProtectedRoute && !hasSession) {
    const url = new URL('/entrar', req.nextUrl);
    url.searchParams.set('callbackUrl', path + req.nextUrl.search);
    return NextResponse.redirect(url);
  }

  if (isPublicRoute && hasSession) {
    return NextResponse.redirect(new URL('/painel', req.nextUrl));
  }

  if (isProtectedRoute) {
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set('x-callback-url', path + req.nextUrl.search);
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
