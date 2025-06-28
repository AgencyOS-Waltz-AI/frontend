import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

// Define public routes (No authentication required)
const publicRoutes: string[] = [
  '/agency/signin',
  '/agency/signup',
  '/agency/reset-password',
  '/agency/password-recovery',
  '/auth/callback',
  '/health',
  '/builder',
  '/account-deleted',
  '/cookie-policy',
  '/privacy-policy',
  '/terms-of-service',
  '/marketing-page',
  '/marketing-page-v2',
  '/cal/:userName/:slug'
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  //Redirect root `/` to `/agency/signin`
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/agency/signin', request.url))
  }

  //Allow access to public routes without authentication
  const isPublic = publicRoutes.some(route =>
    new RegExp('^' + route.replace(/:[^/]+/g, '[^/]+') + '$').test(pathname)
  );
  if (isPublic) {
    return NextResponse.next() // No auth check for public routes
  }

  // Create response object for cookie management
  let response = NextResponse.next()

  // Create Supabase client for middleware
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
            response.cookies.set(name, value, options)
          })
        }
      }
    }
  )

  // Check authentication
  try {
    const { data: { session }, error } = await supabase.auth.getSession()

    // If no session and not a public route, redirect to sign-in
    if (!session) {
      return NextResponse.redirect(new URL('/agency/signin', request.url))
    }

    // Set security headers
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.set('Accept-Encoding', 'gzip, deflate, br')
    response.headers.set('Transfer-Encoding', 'chunked')

    return response
  } catch (authError) {
    // On auth error, redirect to signin
    return NextResponse.redirect(new URL('/agency/signin', request.url))
  }
}

//Ensure middleware applies correctly
export const config = {
  matcher: [
    '/', //Match the root path for redirection
    '/agency/:path*', //Protect all agency-related pages
    '/api/:path*', //Protect API routes
    '/((?!_next/static|_next/image|favicon.ico|builder|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ]
}
