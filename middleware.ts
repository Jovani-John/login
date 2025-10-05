import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const path = request.nextUrl.pathname;

  console.log(`Middleware: Path=${path}, Token exists=${!!token}`);

  const publicPaths = ['/login', '/register', '/verify'];
  const protectedPaths = ['/dashboard'];

  const isPublicPath = publicPaths.some(p => path.startsWith(p));
  const isProtectedPath = protectedPaths.some(p => path.startsWith(p));

  // لو محاول يدخل dashboard بدون token
  if (isProtectedPath && !token) {
    console.log('Middleware: No token for protected path, redirect to /login');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // لو عنده token ومحاول يدخل login بس (مش register أو verify)
  if (path === '/login' && token) {
    console.log('Middleware: Token exists on login page, redirect to /dashboard');
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  console.log('Middleware: Allowing access');
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/login', 
    '/register', 
    '/verify',
    '/',
  ],
};