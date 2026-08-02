import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Auto-assign role cookie in demo mode for seamless navigation
  if (pathname.startsWith('/admin')) {
    response.cookies.set('medarch_role', 'admin', { path: '/' });
  } else if (pathname.startsWith('/doctor')) {
    response.cookies.set('medarch_role', 'doctor', { path: '/' });
  } else if (pathname.startsWith('/patient')) {
    response.cookies.set('medarch_role', 'patient', { path: '/' });
  } else if (pathname.startsWith('/clinic')) {
    response.cookies.set('medarch_role', 'clinic', { path: '/' });
  } else if (pathname.startsWith('/emergency')) {
    response.cookies.set('medarch_role', 'emergency', { path: '/' });
  }

  return response;
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/doctor/:path*',
    '/patient/:path*',
    '/clinic/:path*',
    '/emergency/:path*',
  ],
};
