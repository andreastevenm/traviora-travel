import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // Check if the route is under /admin
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const session = req.cookies.get('admin_session');
    
    if (!session) {
      // Redirect to custom login page if not authenticated
      const loginUrl = new URL('/login', req.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin'],
};
