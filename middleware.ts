import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { maintenanceConfig } from './lib/site.config';

export function middleware(request: NextRequest) {
  const { enabled } = maintenanceConfig;

  if (enabled) {
    const url = request.nextUrl.clone();
    const pathname = url.pathname;

    // Check for bypass via query parameter or cookie
    const hasBypassParam = request.nextUrl.searchParams.get('bypass') === 'admin';
    const hasBypassCookie = request.cookies.get('maintenance_bypass')?.value === 'true';

    if (hasBypassParam || hasBypassCookie) {
      const response = NextResponse.next();
      if (hasBypassParam && !hasBypassCookie) {
        response.cookies.set('maintenance_bypass', 'true', {
          path: '/',
          maxAge: 60 * 60 * 24 * 7, // 7 days bypass
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
        });
      }
      return response;
    }


    // 1. Exclude Next.js internals, static files, and public assets
    // These need to load so the maintenance page styling/images work.
    const isStaticAsset =
      pathname.startsWith('/_next') ||
      pathname.startsWith('/images') ||
      pathname.includes('.') || // matches files like favicon.ico, logo.png, etc.
      pathname === '/favicon.ico';

    if (isStaticAsset) {
      return NextResponse.next();
    }

    // 2. Intercept API routes and return a 503 JSON response
    if (pathname.startsWith('/api')) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: "Service Temporarily Unavailable",
          message: "The website is currently undergoing maintenance. Please try again later.",
        }),
        {
          status: 503,
          headers: {
            'content-type': 'application/json',
          },
        }
      );
    }

    // 3. Exclude the maintenance page path itself to prevent infinite loop
    if (pathname === '/maintenance') {
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-maintenance', 'true');
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    }

    // 4. Rewrite all other page requests to /maintenance
    // We pass the x-maintenance header to signal RootLayout to hide Header/Footer/etc.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-maintenance', 'true');
    
    url.pathname = '/maintenance';
    return NextResponse.rewrite(url, {
      request: {
        headers: requestHeaders,
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware to all request paths
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
