import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'
import { DEFAULT_AGENCY_ID } from '@/utils/constants'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const forwardedHost = request.headers.get('x-forwarded-host')
  const code = searchParams.get('code')
  const next =
    searchParams.get('next') ?? `/agency/${DEFAULT_AGENCY_ID}/dashboard`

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

      const user = await prisma.user.upsert({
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

      const agencyId = user.agencyId || DEFAULT_AGENCY_ID
      const redirectUrl = next || `/agency/${agencyId}/dashboard`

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
// import { NextResponse } from 'next/server'
// import { createClient } from '@/utils/supabase/server'
// import prisma from '@/prisma/prisma-client'

// export async function GET(request: Request) {
//     const { searchParams, origin } = new URL(request.url)
//     const code = searchParams.get('code')
//     const next = searchParams.get('next') ?? '/agency'

//     if (code) {
//         const supabase = createClient()
//         const { data, error } = await supabase.auth.exchangeCodeForSession(code)

//         if (!error && data?.session?.user) {
//             const { email, user_metadata } = data.session.user
//             const [firstName, lastName] = user_metadata.full_name
//                 ? user_metadata.full_name.split(' ')
//                 : [null, null]

//             let user = await prisma.user.findUnique({
//                 where: { email: email }
//             })

//             if (user) {
//                 if (!user.firstName || !user.lastName) {
//                     user = await prisma.user.update({
//                         where: { email: email },
//                         data: {
//                             firstName: firstName || user.firstName,
//                             lastName: lastName || user.lastName
//                         }
//                     })
//                 }
//             } else {
//                 user = await prisma.user.create({
//                     data: {
//                         email: email!,
//                         firstName: firstName,
//                         lastName: lastName,
//                         companyName: '-',
//                         industry: '-',
//                         numOfEmployees: '-',
//                         agreeToTerms: true
//                     }
//                 })
//             }

//               const forwardedHost = request.headers.get('x-forwarded-host')
//               const isLocalEnv = process.env.NODE_ENV === 'development'

//               if (isLocalEnv) {
//                 return NextResponse.redirect(`${origin}${next}`)
//               } else if (forwardedHost) {
//                 return NextResponse.redirect(`https://${forwardedHost}${next}`)
//               } else {
//                 return NextResponse.redirect(`/agency`)
//               }
//         }
//     }

//     return NextResponse.redirect(`${origin}/signin`)
// }
