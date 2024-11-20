import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const supabase = createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error && data?.session?.user) {
      const { email, user_metadata } = data.session.user
      const [firstName, lastName] = user_metadata.full_name
        ? user_metadata.full_name.split(' ')
        : [null, null]

      let user = await prisma.user.findUnique({
        where: { email }
      })

      if (user) {
        if (!user.firstName || !user.lastName) {
          user = await prisma.user.update({
            where: { email },
            data: {
              firstName: firstName || user.firstName,
              lastName: lastName || user.lastName
            }
          })
        }
      } else {
        user = await prisma.user.create({
          data: {
            email: email!,
            firstName: firstName,
            lastName: lastName,
            companyName: '-',
            industry: '-',
            numOfEmployees: '-',
            agreeToTerms: true
          }
        })
      }

      const agencyId = user.agencyId || 'defaultAgencyId'
      const redirectPath = `/agency/${agencyId}/dashboard`

      const forwardedHost = request.headers.get('x-forwarded-host')
      const isLocalEnv = process.env.NODE_ENV === 'development'

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${redirectPath}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${redirectPath}`)
      } else {
        return NextResponse.redirect(redirectPath)
      }
    }
  }

  return NextResponse.redirect(`${origin}/signin`)
}
