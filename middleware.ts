import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

const publicRoutes: string[] = [
  '/agency/signin',
  '/agency/update-email',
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

  // Redirect root / to /agency/signin
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/agency/signin', request.url))
  }

  // Allow access to public routes without authentication
  const isPublic = publicRoutes.some(route =>
    new RegExp('^' + route.replace(/:[^/]+/g, '[^/]+') + '$').test(pathname)
  )
  if (isPublic) return NextResponse.next()

  // Create response and supabase client
  let response = NextResponse.next()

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

  try {
    const {
      data: { session },
      error
    } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.redirect(new URL('/agency/signin', request.url))
    }

    // Get user info
    const {
      data: { user }
    } = await supabase.auth.getUser()

    const hasSubscription = user?.user_metadata?.has_subscription
    const agencyId = user?.user_metadata?.AgencyId

    // Redirect if no subscription and not already on the pricing page
    if (hasSubscription === false && agencyId) {
      const allowedPathsPattern = new RegExp(
        `^/agency/${agencyId}/(pricing|payment-checkout)`
      )

      if (!allowedPathsPattern.test(pathname)) {
        return NextResponse.redirect(
          new URL(`/agency/${agencyId}/pricing`, request.url)
        )
      }
    }

    // Set security headers
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.set('Accept-Encoding', 'gzip, deflate, br')
    response.headers.set('Transfer-Encoding', 'chunked')

    return response
  } catch (authError) {
    return NextResponse.redirect(new URL('/agency/signin', request.url))
  }
}

export const config = {
  matcher: [
    '/',
    '/agency/:path*',
    '/api/:path*',
    '/((?!_next/static|_next/image|favicon.ico|builder|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ]
}
