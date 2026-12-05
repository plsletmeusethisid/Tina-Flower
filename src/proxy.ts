import { NextResponse, type NextRequest } from 'next/server';

// Korean is the default and lives at the root: /shop is served by /ko/shop. English is /en/shop.
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  if (/^\/(en|ko)(\/|$)/.test(url.pathname)) return NextResponse.next();
  url.pathname = `/ko${url.pathname === '/' ? '' : url.pathname}`;
  return NextResponse.rewrite(url);
}

// Everything except API routes, Next internals and files with an extension.
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
