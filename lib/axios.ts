'use server'
import { createClient } from '@/utils/supabase/client'
import axios from 'axios'
import { cookies } from 'next/headers'

// Create separate axios instances for different services
const matomoApi = axios.create({
  baseURL: 'https://dev.matomo-wrapper.waltz-ai.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
})

const aiGenerationApi = axios.create({
  baseURL: 'https://1nwvr41p5g.execute-api.us-east-1.amazonaws.com/prod/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

const cookie = cookies().getAll()
const authToken = cookie.find(c => c.name.includes('auth-token'))
const supabase = createClient()

// Matomo API interceptor
matomoApi.interceptors.request.use(
  async config => {
    const supabaseToken = (await supabase.auth.getSession()).data.session
      ?.access_token
    if (supabaseToken) {
      config.headers.Authorization = `Bearer ${supabaseToken}`
    } else {
      const access_token = Buffer.from(
        authToken?.value.replace('base64-', '') as string,
        'base64'
      ).toString('utf-8')
      config.headers.Authorization = `Bearer ${JSON.parse(access_token)?.access_token}`
    }
    return config
  },
  error => Promise.reject(error)
)

// AI Generation API interceptor
aiGenerationApi.interceptors.request.use(
  async config => {
    const supabaseToken = (await supabase.auth.getSession()).data.session
      ?.access_token
    if (supabaseToken) {
      config.headers.Authorization = `Bearer ${supabaseToken}`
    }
    return config
  },
  error => Promise.reject(error)
)

// Types
interface TemplatePublishBody {
  projectData: unknown
  subdomain: string
  siteId: string
}

interface PublishResponse {
  message: string
  url: {
    customDomain: string
    cloudfrontUrl: string
  }
  folderNumber: number
}

// AI Generation API methods
export const publishTemplate = async (
  body: TemplatePublishBody
): Promise<PublishResponse> => {
  const { data } = await aiGenerationApi.post<PublishResponse>(
    '/template/publish-template',
    body
  )
  return data
}

export const previewTemplate = async (content: string) => {
  try {
    const { data } = await aiGenerationApi.post('/template/preview-template', {
      content
    })
    return data
  } catch (error) {
    console.error('Preview error:', error)
    throw error
  }
}

// Export both APIs for different uses
export const matomoService = matomoApi
export const aiService = aiGenerationApi
