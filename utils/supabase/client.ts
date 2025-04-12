import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export function createClient() {
  if (!supabaseInstance || supabaseInstance.auth.getSession() === null) {
    // console.log("Creating a new Supabase browser client instance...");
    
    supabaseInstance = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      }
    );
  } else {
    // console.log("Reusing existing Supabase browser client instance.");
  }

  return supabaseInstance;
}