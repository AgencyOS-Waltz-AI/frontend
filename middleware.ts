import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/utils/supabase/middleware';

// Define public routes (No authentication required)
const publicRoutes: string[] = [
  '/agency/signin',
  '/agency/signup',
  '/agency/reset-password',
  '/agency/password-recovery',
  '/auth/callback',
  '/health',
  '/builder',
  '/account-deleted'
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // console.log(`Middleware triggered for: ${pathname}`);

  //Redirect root `/` to `/agency/signin`
  if (pathname === '/') {
    // console.log("Redirecting '/' to '/agency/signin'...");
    return NextResponse.redirect(new URL('/agency/signin', request.url));
  }


  //Allow access to public routes without authentication
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next(); // No auth check for public routes
  }

  const accessToken = await request.cookies.get('sb-access-token')?.value
 
  // If authentication fails, redirect to sign-in
  // if (!accessToken) {
  //   // console.log("User not authenticated. Redirecting to '/agency/signin'...");
  //   return NextResponse.redirect(new URL('/agency/signin', request.url));
  // }

  NextResponse.next().headers.set('Accept-Encoding', 'gzip, deflate, br');
  NextResponse.next().headers.set('Transfer-Encoding', 'chunked');

  return NextResponse.next()

  // response.headers.set('Accept-Encoding', 'gzip, deflate, br');
  // response.headers.set('Transfer-Encoding', 'chunked');

  // return response; // Proceed with authenticated request
}

//Ensure middleware applies correctly
export const config = {
  matcher: [
    '/', //Match the root path for redirection
    '/agency/:path*', //Protect all agency-related pages
    '/api/:path*', //Protect API routes
    '/((?!_next/static|_next/image|favicon.ico|builder|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ],
};
