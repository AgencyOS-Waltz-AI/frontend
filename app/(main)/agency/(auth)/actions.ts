'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'
import { Provider } from '@supabase/supabase-js'
import { DEFAULT_AGENCY_ID } from '@/utils/constants'
import { v4 } from 'uuid'

export async function emailLogin(formData: FormData, withOtp: boolean = false) {
  const supabase = createClient()

  //Passing data from our login form directly to Supabase for authentication
  const email = formData.get('email') as string
  const data = {
    email: email,
    password: formData.get('password') as string // Only for email login, not saved to Prisma
  }

  const { error } = withOtp
    ? await supabase.auth.signInWithOtp({ email })
    : await supabase.auth.signInWithPassword(data)
  if (error) {
    return { success: false, error: error.message }
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { agencyId: true }
  })

  const agencyId = user?.agencyId || DEFAULT_AGENCY_ID
  revalidatePath('/')
  redirect(`/agency/${agencyId}/dashboard`)
}

export async function signup(formData: FormData) {
  const supabase = createClient()

  //Passing data from our signup form directly to Supabase for authentication
  const formattedData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string // Only for signup, not saved to Prisma
  }

  const { error, data } = await supabase.auth.signUp(formattedData)

  if (error) {
    return { success: false, error: error.message }
  }

  if (!data.user) {
    return {
      success: false,
      error:
        'An unexpected error occurred while creating a user. Please try again later.'
    }
  }

  // Save user-specific data to Prisma
  try {
    await prisma.user.create({
      data: {
        email: formData.get('email') as string,
        agreeToTerms: formData.get('agreeToTerms') === 'true', // Explicitly store consent in case if the frontend validation is bypassed (e.g., via malicious actors), users still need to agree to the terms
        companyName: formData.get('companyName') as string,
        industry: formData.get('industry') as string,
        numOfEmployees: formData.get('employees') as string,
        Agency: {
          create: {
            address: '',
            city: '',
            companyEmail: '',
            companyPhone: '',
            id: v4(),
            agencyLogo: '',
            country: '',
            name: 'Agnecy',
            state: '',
            zipCode: '',

            SubAccount: {
              create: {
                address: '',
                city: '',
                companyEmail: '',
                companyPhone: '',
                id: v4(),
                country: '',
                name: 'Sub account',
                state: '',
                subAccountLogo: '',
                zipCode: ''
              }
            }
          }
        }
      }
    })
    return { success: true }
  } catch (error) {
    console.error(error)
    return { success: false, error: error }
  }
}

export async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  redirect('/agency/signin')
}

export async function checkEmail(formData: FormData) {
  const data = {
    email: formData.get('email') as string
  }

  const user = await prisma.user.findUnique({
    where: {
      email: data.email
    }
  })

  if (user) {
    return {
      success: false,
      error: 'Email is already associated with an existing account'
    }
  }

  return { success: true }
}

export async function verifySignUpOTP(email: string, token: string) {
  const supabase = createClient()
  console.log('Verifying OTP for email:', email)

  const result = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email'
  })

  if (result.error) {
    console.error('OTP Verification Error:', result.error.message)
    return { success: false, error: result.error.message }
  }

  // Correctly accessing the session from the data object
  if (!result.data.session) {
    console.error('No session returned after OTP verification')
    return {
      success: false,
      error: 'No session was created. OTP verification failed.'
    }
  }

  console.log('OTP verified, fetching user details...')
  const user = await prisma.user.findUnique({
    where: { email },
    select: { agencyId: true }
  })

  if (!user) {
    console.error('User not found after successful OTP verification')
    return {
      success: false,
      error: 'User not found. Please sign up.'
    }
  }

  console.log('User found, redirecting to dashboard...')
  const agencyId = user.agencyId || DEFAULT_AGENCY_ID
  revalidatePath('/')
  redirect(`/agency/${agencyId}/dashboard`)
  return { success: true }
}
// Assuming the type definitions for the session and user are not properly inferred, you can define them explicitly
interface UserSession {
  user?: {
    email: string
  }
}

export async function signInWithPlatform(platform: Provider) {
  const supabase = createClient()
  const { data, error } = (await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: process.env.NEXT_PUBLIC_REDIRECT_URL
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  })) as { data?: { session?: UserSession; url?: string }; error?: any } // Updated typecast here

  if (error) {
    console.error(error)
    return
  }

  if (data && data.session?.user) {
    // Now TypeScript knows `user` is possibly there
    const email = data.session.user.email
    const user = await prisma.user.findUnique({
      where: { email },
      select: { agencyId: true }
    })

    const agencyId = user?.agencyId || DEFAULT_AGENCY_ID
    redirect(`/agency/${agencyId}/dashboard`)
  } else if (data?.url) {
    redirect(data.url) // Now TypeScript recognizes `url`
  }
}

// 'use server'

// import { revalidatePath } from 'next/cache'
// import { redirect } from 'next/navigation'

// import { createClient } from '@/utils/supabase/server'
// import prisma from '@/prisma/prisma-client'
// import { Provider } from '@supabase/supabase-js'

// export async function emailLogin(formData: FormData, withOtp: boolean = false) {
//   const supabase = createClient()

//   //Passing data from our login form directly to Supabase for authentication
//   const email = formData.get('email') as string
//   const data = {
//     email: email,
//     password: formData.get('password') as string // Only for email login, not saved to Prisma
//   }

//   const { error } = withOtp
//     ? await supabase.auth.signInWithOtp({ email })
//     : await supabase.auth.signInWithPassword(data)

//   if (error) {
//     return { success: false, error: error.message }
//   }

//   if (!withOtp) {
//     revalidatePath('/')
//     redirect('/agency')
//   }
// }

// export async function signup(formData: FormData) {
//   const supabase = createClient()

//   //Passing data from our signup form directly to Supabase for authentication
//   const formattedData = {
//     email: formData.get('email') as string,
//     password: formData.get('password') as string // Only for signup, not saved to Prisma
//   }

//   const { error, data } = await supabase.auth.signUp(formattedData)

//   if (error) {
//     return { success: false, error: error.message }
//   }

//   if (!data.user) {
//     return {
//       success: false,
//       error:
//         'An unexpected error occurred while creating a user. Please try again later.'
//     }
//   }

//   // Save user-specific data to Prisma
//   try {
//     await prisma.user.create({
//       data: {
//         email: formData.get('email') as string,
//         agreeToTerms: formData.get('agreeToTerms') === 'true', // Explicitly store consent in case if the frontend validation is bypassed (e.g., via malicious actors), users still need to agree to the terms
//         companyName: formData.get('companyName') as string,
//         industry: formData.get('industry') as string,
//         numOfEmployees: formData.get('employees') as string
//       }
//     })
//     return { success: true }
//   } catch (error) {
//     console.error(error)
//     return { success: false, error: error }
//   }
// }

// export async function signOut() {
//   const supabase = createClient()
//   await supabase.auth.signOut()
//   redirect('/agency/signin')
// }

// export async function checkEmail(formData: FormData) {
//   const data = {
//     email: formData.get('email') as string
//   }

//   const user = await prisma.user.findUnique({
//     where: {
//       email: data.email
//     }
//   })

//   if (user) {
//     return {
//       success: false,
//       error: 'Email is already associated with an existing account'
//     }
//   }

//   return { success: true }
// }

// export async function verifySignUpOTP(email: string, token: string) {
//   const supabase = createClient()

//   const {
//     data: { session },
//     error
//   } = await supabase.auth.verifyOtp({
//     email,
//     token,
//     type: 'email'
//   })

//   if (error) {
//     return { success: false, error: error.message }
//   }

//   if (!session) {
//     return {
//       success: false,
//       error:
//         'An unexpected error occurred while creating a user. Please try again later.'
//     }
//   }

//   revalidatePath('/')
//   redirect('/agency')
// }

// export async function signInWithPlatform(platform: Provider) {
//   const supabase = createClient()
//   const { data, error } = await supabase.auth.signInWithOAuth({
//     provider: platform,
//     options: {
//       redirectTo: process.env.NEXT_OAUTH_REDIRECT_URL
//     }
//   })
//   if (error) {
//     console.error(error)
//     return
//   }
//   if (data?.url) {
//     return redirect(data.url)
//   }
// }
