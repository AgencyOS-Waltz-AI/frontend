'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Provider } from '@supabase/supabase-js'
import prisma from '@/prisma/prisma-client'

/**
 * @deprecated Use client-side OAuth with signInWithGoogle from @/lib/auth-utils instead
 * This server action causes full page redirects and popup blocking issues
 */
export async function signInWithPlatform(platform: Provider) {
  // Use the correct environment variable for OAuth redirect
  const redirectUrl = process.env.NEXT_OAUTH_REDIRECT_URL || `${process.env.NEXT_PUBLIC_REDIRECT_URL}/auth/callback`
  
  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: redirectUrl
    }
  })

  if (error) {
    console.error('❌ OAuth initiation error:', error.message)
    return { error: error.message }
  }

  if (data?.url) {
    redirect(data.url)
  }
}

export async function getUser() {
  const supabase = createClient()
  
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) {
      return { success: false, error: error.message }
    }
    
    return { success: true, user }
  } catch (error) {
    console.error('Error fetching user:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to fetch user' 
    }
  }
}

export async function emailLoginTemp(email: string, password: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, user: data.user }
  } catch (error) {
    console.error('Login error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Login failed' 
    }
  }
} 

export async function emailLoginForPreSignup(email: string, password: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      return { success: false, error: error.message }
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        Agency: {
          select: { SubAccount: true }
        }
      }
    })

    const subAccount = user?.Agency?.SubAccount
    return subAccount
  } catch (error) {
    console.error('Login error:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Login failed' 
    }
  }
}