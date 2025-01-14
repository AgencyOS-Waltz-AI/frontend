import { createServerClient } from '@supabase/ssr'
import { NextRequest, NextResponse } from 'next/server'
import { DEFAULT_AGENCY_ID } from '../constants'

const publicUrls = [
  '/agency/signin',
  // '/agency/signup',
  '/agency/password-recovery',
  '/auth/callback'
]
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: cookiesToSet => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
          })
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options)
          })
        }
      }
    }
  )

  // Fetch the user from Supabase
  const {
    data: { user }
  } = await supabase.auth.getUser()

  // Check if the user is not authenticated and not in a public route
  if (!user && !publicUrls.includes(request.nextUrl.pathname)) {
    const url = request.nextUrl.clone()
    // url.pathname = '/agency/signup' // Redirect to signup page if not authenticated
    url.pathname = '/agency/signin'
    return NextResponse.redirect(url)
  } else if (user && publicUrls.includes(request.nextUrl.pathname)) {
    const agencyId = user.user_metadata.agencyId || DEFAULT_AGENCY_ID
    const url = request.nextUrl.clone()
    // url.pathname = '/agency' // Redirect to signup page if not authenticated
    url.pathname = `/agency/${agencyId}/dashboard`
    return NextResponse.redirect(url)
  }

  // Return the supabaseResponse, ensuring cookies are synced
  return supabaseResponse
}

// import { createServerClient } from '@supabase/ssr'
// import { NextRequest, NextResponse } from 'next/server'

// const publicUrls = [
//   '/agency/signin',
//   '/agency/signup',
//   '/agency/password-recovery',
//   '/auth/callback'
// ]
// export async function updateSession(request: NextRequest) {
//   let supabaseResponse = NextResponse.next({ request })

//   const supabase = createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
//     {
//       cookies: {
//         getAll: () => request.cookies.getAll(),
//         setAll: cookiesToSet => {
//           // eslint-disable-next-line @typescript-eslint/no-unused-vars
//           cookiesToSet.forEach(({ name, value, options }) => {
//             request.cookies.set(name, value)
//           })
//           supabaseResponse = NextResponse.next({ request })
//           cookiesToSet.forEach(({ name, value, options }) => {
//             supabaseResponse.cookies.set(name, value, options)
//           })
//         }
//       }
//     }
//   )

//   // Fetch the user from Supabase
//   const {
//     data: { user }
//   } = await supabase.auth.getUser()

//   // Check if the user is not authenticated and not in a public route
//   if (!user && !publicUrls.includes(request.nextUrl.pathname)) {
//     const url = request.nextUrl.clone()
//     url.pathname = '/agency/signup' // Redirect to signup page if not authenticated
//     return NextResponse.redirect(url)
//   } else if (user && publicUrls.includes(request.nextUrl.pathname)) {
//     const url = request.nextUrl.clone()
//     url.pathname = '/agency' // Redirect to signup page if not authenticated
//     return NextResponse.redirect(url)
//   }

//   // Return the supabaseResponse, ensuring cookies are synced
//   return supabaseResponse
// }
