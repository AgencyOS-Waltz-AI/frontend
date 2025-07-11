import { createClient } from '@/utils/supabase/client'
import type { Provider } from '@supabase/supabase-js'
import { clearDatabase } from '@/lib/dexie'
import { signOut } from '@/lib/auth-service'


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

export async function performCompleteLogout(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  router: any, 
  setIsLoggingOut?: (isLogging: boolean) => void
): Promise<void> {
  if (setIsLoggingOut) setIsLoggingOut(true)
  
  localStorage.clear()
  sessionStorage.clear()
  
  try {
    await clearDatabase()
  } catch (error) {
    console.error('Failed to clear Dexie database:', error)
  }
  
  const cookies = document.cookie.split(';')
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim()
    const cookieName = cookie.split('=')[0]

    if (cookieName !== 'waltz-ai-cookie-consent') {
      try {
        const { deleteCookie } = await import('@/lib/cookie-utils')
        deleteCookie(cookieName)
      } catch (error) {
        console.error('Failed to clear cookies:', error)
        document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
      }
    }
  }
  
  await signOut()
  
  if (setIsLoggingOut) setIsLoggingOut(false)
  
  router.push('/agency/signin')
}