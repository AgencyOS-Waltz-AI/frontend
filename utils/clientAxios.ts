import axios from 'axios'
import { createClient } from '@/utils/supabase/client'

const clientApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  withCredentials: true
})

clientApi.interceptors.request.use(async (config) => {

  return config
})

export default clientApi