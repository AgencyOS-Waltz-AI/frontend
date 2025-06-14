
'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Provider } from '@supabase/supabase-js'

export async function signInWithPlatform(platform: Provider) {
  const supabase = createClient()
  
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: platform,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_REDIRECT_URL}/auth/callback`
    }
  })

  if (error) {
    console.error('OAuth error:', error)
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