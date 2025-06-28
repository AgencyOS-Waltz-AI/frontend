import { createClient } from '@/utils/supabase/client'
import type { Provider } from '@supabase/supabase-js'

export interface OAuthOptions {
  provider: Provider
  redirectTo?: string
  queryParams?: Record<string, string>
}

export const signInWithOAuth = async (options: OAuthOptions) => {
  const supabase = createClient()
  
  const redirectUrl = options.redirectTo || `${window.location.origin}/auth/callback`
  
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: options.provider,
      options: {
        redirectTo: redirectUrl,
        queryParams: options.queryParams || {},
      }
    })

    if (error) {
      console.error(`❌ ${options.provider} OAuth error:`, error.message)
      throw error
    }

    // Redirect to OAuth provider URL
    if (data?.url) {
      window.location.href = data.url
      return { success: true, url: data.url }
    }

    return { success: false, error: 'No redirect URL received' }
  } catch (error) {
    console.error(`❌ ${options.provider} OAuth initiation failed:`, error)
    throw error
  }
}

export const signInWithGoogle = () => {
  return signInWithOAuth({
    provider: 'google',
    queryParams: {
      access_type: 'offline',
      prompt: 'consent',
    }
  })
} 