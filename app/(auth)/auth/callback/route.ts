import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const forwardedHost = request.headers.get('x-forwarded-host')
  const code = searchParams.get('code')
  const next = searchParams.get('next') // No default value here; we'll set it dynamically

  if (code) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data?.session?.user) {
      const { email, user_metadata } = data.session.user
      if (!email) {
        console.error('Email is undefined')
        return NextResponse.redirect(`${origin}/signin`)
      }
      const [firstName, lastName] = user_metadata.full_name
        ? user_metadata.full_name.split(' ')
        : [null, null]

      // Upsert the user
      await prisma.user.upsert({
        where: { email: email },
        update: {
          firstName: firstName || undefined,
          lastName: lastName || undefined
        },
        create: {
          email: email,
          firstName: firstName || '-',
          lastName: lastName || '-',
          companyName: '-',
          industry: '-',
          numOfEmployees: '-',
          agreeToTerms: true
        }
      })

      // Fetch user with related AgencyUser and Permissions
      const userWithRelations = await prisma.user.findUnique({
        where: { email: email },
        include: {
          AgencyUser: {
            include: {
              Permissions: true
            }
          }
        }
      })

      // Determine subaccountId and landingId
      let subaccountId = DEFAULT_SUBACCOUNT_ID
      let landingId = DEFAULT_LANDING_ID

      if (userWithRelations?.AgencyUser && userWithRelations.AgencyUser.Permissions.length > 0) {
        subaccountId = userWithRelations.AgencyUser.Permissions[0].subAccountId
        const landing = await prisma.landing.findFirst({
          where: { subAccountId: subaccountId },
          select: { id: true }
        })
        if (landing) {
          landingId = landing.id
        }
      }

      // Construct the default redirect URL
      const defaultRedirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
      const redirectUrl = next || defaultRedirectUrl

      const isLocalEnv = process.env.NODE_ENV === 'development'

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${redirectUrl}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${redirectUrl}`)
      } else {
        return NextResponse.redirect(`/agency`)
      }
    }
  }

  return NextResponse.redirect(`${origin}/signin`)
}