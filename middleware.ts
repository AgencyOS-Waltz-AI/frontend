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
  )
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
    const {
      data: { session },
      error
    } = await supabase.auth.getSession()

    const accessToken =
      request.cookies.get('sb-access-token')?.value ||
      request.cookies.get('supabase-auth-token')?.value

    if (!session && !accessToken) {
      return NextResponse.redirect(new URL('/agency/signin', request.url))
    }

    response.headers.set('Accept-Encoding', 'gzip, deflate, br')
    response.headers.set('Transfer-Encoding', 'chunked')
    return response
  } catch (authError) {
    console.error('Auth error in middleware:', authError)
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
