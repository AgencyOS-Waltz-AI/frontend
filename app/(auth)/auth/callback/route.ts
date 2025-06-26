import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const forwardedHost = request.headers.get('x-forwarded-host')
  const code = searchParams.get('code')

  if (code) {
    // Create response object to handle cookies
    const response = NextResponse.next()

    // Create Supabase client with proper cookie handling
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

    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data?.session?.user) {
      const { email, user_metadata, id: supabase_user_id } = data.session.user
      
      if (!email) {
        return NextResponse.redirect(`${origin}/agency/signin`)
      }

      try {
        // Call backend API to handle OAuth callback
        const backendUrl = process.env.NEXT_PUBLIC_MATOMO_API_URL || 'http://localhost:8000/py'
        
        // Use '/auth/oauth/callback' for complex flow with agency creation
        // Use '/auth/oauth/callback-simple' for simple upsert matching original behavior
        const apiResponse = await fetch(`${backendUrl}/auth/oauth/callback`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            supabase_user_id,
            user_metadata
          })
        })

        if (!apiResponse.ok) {
          console.error('Backend OAuth callback failed:', await apiResponse.text())
          return NextResponse.redirect(`${origin}/agency/signin?error=backend_error`)
        }

        const result = await apiResponse.json()
        
        // Determine final redirect URL
        const isLocalEnv = process.env.NODE_ENV === 'development'
        let finalRedirectUrl
        if (isLocalEnv) {
          finalRedirectUrl = `${origin}${result.redirect_url}`
        } else if (forwardedHost) {
          finalRedirectUrl = `https://${forwardedHost}${result.redirect_url}`
        } else {
          finalRedirectUrl = `${origin}${result.redirect_url}`
        }

        // Create redirect response with proper cookies
        const redirectResponse = NextResponse.redirect(finalRedirectUrl)
        
        // Copy all cookies from the supabase response
        response.cookies.getAll().forEach(cookie => {
          redirectResponse.cookies.set(cookie.name, cookie.value, {
            httpOnly: cookie.httpOnly,
            secure: cookie.secure,
            sameSite: cookie.sameSite,
            path: cookie.path,
            domain: cookie.domain
          })
        })

        // Set user data cookie for client-side access
        redirectResponse.cookies.set('oauth_user_setup', JSON.stringify({
          ...result.user_data,
          isNewUser: result.is_new_user,
          isExistingUser: !result.is_new_user,
          dashboardUrl: result.redirect_url.includes('welcome-back') 
            ? new URLSearchParams(result.redirect_url.split('?')[1]).get('redirect') 
            : null
        }), {
          httpOnly: false, // Client-side accessible
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 300 // 5 minutes
        })

        return redirectResponse
      } catch (error) {
        console.error('OAuth callback error:', error)
        return NextResponse.redirect(`${origin}/agency/signin?error=callback_error`)
      }
    }
  }

  return NextResponse.redirect(`${origin}/agency/signin`)
}