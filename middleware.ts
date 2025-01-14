import { NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'

// Define public routes
const publicRoutes = ['/'] // Only root "/" is publicly accessible

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow access to public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next() // No auth check for public routes
  }

  // Validate session using Supabase
  const response = await updateSession(request)

  // If not authenticated, redirect to signup page
  if (!response) {
    // const redirectUrl = new URL('/agency/signup', request.url)
    const redirectUrl = new URL('/agency/signin', request.url)
    return NextResponse.redirect(redirectUrl)
  }

  return response // Proceed with authenticated request
}

export const config = {
  matcher: [
    // Match all routes except static assets and image optimization files
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ]
}
