'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Provider } from '@supabase/supabase-js'

export async function signInWithPlatform(platform: Provider) {
  // Use the correct environment variable for OAuth redirect
  const redirectUrl = process.env.NEXT_OAUTH_REDIRECT_URL || `${process.env.NEXT_PUBLIC_REDIRECT_URL}/auth/callback`
  
  // console.log('🚀 OAuth Signup/Signin Initiated:', {
  //   platform,
  //   redirectUrl,
  //   env: process.env.NODE_ENV
  // })
  
  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: redirectUrl
    }
  })

  // console.log('🔗 Supabase OAuth Response:', {
  //   hasData: !!data,
  //   hasUrl: !!data?.url,
  //   hasError: !!error,
  //   error: error?.message,
  //   url: data?.url
  // })

  if (error) {
    console.error('❌ OAuth initiation error:', error.message)
    return { error: error.message }
  }

  if (data?.url) {
    // console.log('🔀 Redirecting to OAuth provider:', data.url)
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