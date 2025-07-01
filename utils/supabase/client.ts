import { getUserRegionFromLocalStorage } from '@/lib/auth-service'
import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'
import {
  getRegionBasedSupabaseAnonKey,
  getRegionBasedSupabaseUrl
} from '../urls'

let supabaseInstance: SupabaseClient | null = null

export function createClient() {
  if (!supabaseInstance || supabaseInstance.auth.getSession() === null) {
    const userRegion = getUserRegionFromLocalStorage()
    const supabaseUrl = getRegionBasedSupabaseUrl(userRegion ?? '')
    const supabaseAnonKey = getRegionBasedSupabaseAnonKey(userRegion ?? '')

    supabaseInstance = createBrowserClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  } else {
    // console.log("Reusing existing Supabase browser client instance.");
  }

  return supabaseInstance
}
