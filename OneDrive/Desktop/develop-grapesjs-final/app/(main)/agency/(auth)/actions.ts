'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'
import prisma from '@/prisma/prisma-client'
import { Provider } from '@supabase/supabase-js'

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

  if (!withOtp) {
    revalidatePath('/')
    redirect('/agency')
  }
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
        numOfEmployees: formData.get('employees') as string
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

  const {
    data: { session },
    error
  } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email'
  })

  if (error) {
    return { success: false, error: error.message }
  }

  if (!session) {
    return {
      success: false,
      error:
        'An unexpected error occurred while creating a user. Please try again later.'
    }
  }

  revalidatePath('/')
  redirect('/agency')
}

export async function signInWithPlatform(platform: Provider) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: process.env.NEXT_OAUTH_REDIRECT_URL
    }
  })
  if (error) {
    console.error(error)
    return
  }
  if (data?.url) {
    return redirect(data.url)
  }
}
