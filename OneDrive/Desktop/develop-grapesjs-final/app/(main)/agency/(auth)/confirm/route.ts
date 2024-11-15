import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    const next = searchParams.get('next') ?? '/agency' // Default redirection path

  if (code) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data?.session?.user) {
      const { email, user_metadata } = data.session.user
      const [firstName, lastName] = user_metadata.full_name
        ? user_metadata.full_name.split(' ')
        : [null, null]

      let user = await prisma.user.findUnique({
        where: { email: email }
      })

            if (user) {
        // Update user metadata if necessary
                    user = await prisma.user.update({
                        where: { email: email },
                        data: {
            firstName: firstName || user.firstName || '-', // Ensure a fallback
            lastName: lastName || user.lastName || '-'
                        }
                    })
            } else {
            // Create a new user if one doesn't exist
                user = await prisma.user.create({
                    data: {
                        email: email!,
                        firstName: firstName || '-',
                        lastName: lastName || '-',
                        companyName: '-',
                        industry: '-',
                        numOfEmployees: '-',
                        agreeToTerms: true
                    }
                })
            }

      // Handle redirection based on environment (production/local)
      const forwardedHost = request.headers.get('x-forwarded-host')
      const isLocalEnv = process.env.NODE_ENV === 'development'

      const redirectUrl = isLocalEnv
        ? `${origin}${next}`
        : forwardedHost
          ? `https://${forwardedHost}${next}`
          : `${origin}${next}`

      return NextResponse.redirect(redirectUrl)
    } else {
      console.error('Error exchanging code for session:', error) // Log error for debugging
        }
    }

  // If the code is missing or invalid, redirect to the `/agency/signin` page
  return NextResponse.redirect(`${origin}/agency/signin`)
}