import { NextResponse } from 'next/server';

import { isAuthDisabled } from './src/lib/dev-mode';
import { auth } from './src/auth';

/** Paths that do not require authentication. All other paths are protected. */
const UNPROTECTED_PATHS = [
  '/', // login page
  '/api/auth', // NextAuth callbacks
];

export default auth((request) => {
  const { pathname } = request.nextUrl;
  const isUnprotected = UNPROTECTED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (isUnprotected) {
    return NextResponse.next();
  }

  if (isAuthDisabled()) {
    return NextResponse.next();
  }

  if (!request.auth) {
    const loginUrl = new URL('/', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Run middleware on all paths except static assets and Next.js internals.
     * By default paths are protected; UNPROTECTED_PATHS above are allowed without auth.
     */
    '/((?!_next/static|_next/image|favicon.ico|assets).*)',
  ],
};
