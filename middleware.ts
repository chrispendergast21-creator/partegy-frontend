import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME, getSitePassword, hashPassword, safeEqual } from './lib/auth';
import { INDEXABLE_PATHS } from './lib/site';

// Pages anyone can open (matched exactly).
const PUBLIC_PAGES = [...INDEXABLE_PATHS, '/login'];

// API routes anyone can call (matched by prefix).
const PUBLIC_API_PREFIXES = ['/api/auth', '/api/send-lead', '/api/contact'];

// Marketing pages in INDEXABLE_PATHS (lib/site.ts) may be indexed by search engines.
// Every other page route (app screens, login, signup, etc.) is sent with X-Robots-Tag: noindex.
const INDEXABLE_PAGES = INDEXABLE_PATHS;

function next(pathname: string) {
  const response = NextResponse.next();
  const isFile = pathname.includes('.');
  if (!isFile && !INDEXABLE_PAGES.includes(pathname)) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return response;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Public pages and APIs
  if (
    PUBLIC_PAGES.includes(pathname) ||
    PUBLIC_API_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
  ) {
    return next(pathname);
  }

  // Static files (images, robots.txt, sitemap.xml, etc.)
  if (pathname.startsWith('/_next') || pathname.includes('.')) {
    return next(pathname);
  }

  // Check auth cookie
  const sitePassword = getSitePassword();
  const authCookie = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (sitePassword && authCookie && safeEqual(authCookie, await hashPassword(sitePassword))) {
    return next(pathname);
  }

  // Not signed in: APIs get a 401, pages go to the login screen
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const loginUrl = new URL('/login', request.url);
  loginUrl.searchParams.set('from', pathname);
  const redirect = NextResponse.redirect(loginUrl);
  redirect.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return redirect;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
