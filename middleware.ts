import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback_secret_key_gstu2026'
);

export async function middleware(request: NextRequest) {
  const isAuthPage = request.nextUrl.pathname.startsWith('/admin/login');
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

  if (isAdminRoute && !isAuthPage) {
    const cookie = request.cookies.get('admin_session')?.value;
    
    if (!cookie) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    try {
      await jwtVerify(cookie, SECRET_KEY);
      return NextResponse.next();
    } catch (error) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  if (isAuthPage) {
    const cookie = request.cookies.get('admin_session')?.value;
    if (cookie) {
      try {
        await jwtVerify(cookie, SECRET_KEY);
        return NextResponse.redirect(new URL('/admin', request.url));
      } catch (error) {
        // invalid token, let them login
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
