import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname, searchParams } = request.nextUrl; 
  
  const isStandaloneMode = searchParams.get('mode') === 'standalone';

  const protectedPaths = ['/dashboard', '/emissions-calculator', '/ai-insights', '/reports-log'];
  
  // 2. التحقق من المسار المحمي
  const isProtectedRoute = protectedPaths.some(path => pathname.startsWith(path)) && 
                           !(pathname.startsWith('/emissions-calculator') && isStandaloneMode);

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if ((pathname === '/login' || pathname === '/register') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  
  matcher: [
    '/dashboard/:path*', 
    '/emissions-calculator/:path*', 
    '/ai-insights/:path*', 
    '/reports-log/:path*',
    '/login', 
    '/register'
  ],
};