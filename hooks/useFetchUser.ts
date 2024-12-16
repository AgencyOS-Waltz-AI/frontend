'use client'
import { createClient } from '@/utils/supabase/client'
import { useCallback } from 'react'

const useFetchUser = () => {
  const supabase = createClient()
  const getUser = useCallback(async () => {
    const { user } = (await supabase.auth.getUser()).data
    return user
  }, [supabase.auth])
  return { getUser }
}

export default useFetchUser
