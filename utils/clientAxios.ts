import axios from 'axios'
import { createClient } from '@/utils/supabase/client'

const clientApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

clientApi.interceptors.request.use(async (config) => {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})

export default clientApi