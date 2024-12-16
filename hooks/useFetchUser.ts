'use client'
import { createClient } from '@/utils/supabase/client'

const useFetchUser = () => {
  const supabase = createClient()
  const getUser = async () => {
    const { user } = (await supabase.auth.getUser()).data
    return user
  }
  return { getUser }
}

export default useFetchUser
