import { createClient } from '@/utils/supabase/client'
import axios, { AxiosInstance } from 'axios'

// Create API instances for different services
const matomoApi = axios.create({
  // baseURL: 'https://dev.matomo-wrapper.waltz-ai.com',
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: { 'Content-Type': 'application/json' }
})

const publishApi = axios.create({
  // baseURL: 'https://1nwvr41p5g.execute-api.us-east-1.amazonaws.com/prod/nd/api',
  baseURL: process.env.NEXT_PUBLIC_BACKEND_API_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Add auth interceptor
const setupAuthInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    async config => {
      const token = localStorage.getItem('token')
      if (!token) {
        const supabase = createClient()
        const supabaseToken = (await supabase.auth.getSession()).data.session
          ?.access_token
        localStorage.setItem('token', supabaseToken || '')
      }
      config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
      return config
    },
    error => Promise.reject(error)
  )

  instance.interceptors.response.use(
    response => response,
    async error => {
      const originalRequest = error.config
      if (error.response?.status === 403 && !originalRequest._retry) {
        originalRequest._retry = true
        const supabase = createClient()
        try {
          const {
            data: { session }
          } = await supabase.auth.getSession()
          const refreshToken = session?.refresh_token
          if (!refreshToken) {
            throw new Error('No refresh token available')
          }
          const {
            data: { session: newSession }
          } = await supabase.auth.refreshSession({
            refresh_token: refreshToken
          })
          if (newSession?.access_token) {
            localStorage.setItem('token', newSession.access_token)
            originalRequest.headers.Authorization = `Bearer ${newSession.access_token}`
            return instance(originalRequest)
          }
        } catch (refreshError) {
          localStorage.removeItem('token')
          localStorage.removeItem('refreshToken')
          window.location.href = '/agency/signup'
          return Promise.reject(refreshError)
        }
      }
      return Promise.reject(error)
    }
  )
}

// Apply auth interceptor to both instances
setupAuthInterceptor(matomoApi)
setupAuthInterceptor(publishApi)

// Types
interface GenerateAIParams {
  landing_page_id: string
  fetch_already_generated: boolean
  prompt: string
}

interface PublishTemplateParams {
  landingPageId: string
  subdomain: string
  siteId: number | string
  name: string
}

interface PublishResponse {
  message: string
  // url: {
  //   customDomain: string
  //   cloudfrontUrl: string
  // }
  url: string
  folderNumber: number
  utmUrl?: string
}

// Interface to create funnelId for a page - no need, will be done in the backend
// interface CreateFunnelParams {
//   page_id: string
//   landing_page_id: string
//   site_id: number
//   funnel_id: number
//   funnel_name: string
// }

// Service with both APIs
const landingPageService = {
  generateAIContent: async (params: GenerateAIParams) => {
    const { data } = await matomoApi.post('/landing-page/generate', params)
    return data
  },

  publishTemplate: async (
    params: PublishTemplateParams
  ): Promise<PublishResponse> => {
    const { data } = await publishApi.post<PublishResponse>(
      '/template/publish-template',
      params
    )
    return data
  },

  previewTemplate: async (content: string) => {
    const { data } = await publishApi.post('/template/preview-template', {
      content
    })
    return data
  }

  // createFunnel: async (params: CreateFunnelParams): Promise<string> => {
  //   //   const { data } = await matomoApi.post<string>(
  //   //     '/funnel/create-funnel',
  //   //     params
  //   //   )
  //   //   return data
  //   // }

  //   try {
  //     // const { data } = await matomoApi.post<string>(
  //     //   '/funnel/create-funnel',
  //     //   params
  //     // )
  //     console.log(
  //       'Making funnel API request to:',
  //       `${matomoApi.defaults.baseURL}/funnel/create-funnel`
  //     )
  //     console.log('Request params:', params)

  //     const { data, status, headers } = await matomoApi.post<string>(
  //       '/funnel/create-funnel',
  //       params
  //     )
  //     console.log('Funnel API response:', {
  //       status,
  //       headers,
  //       data
  //     })

  //     return data
  //   } catch (error) {
  //     // if (axios.isAxiosError(error) && error.response?.status === 422) {
  //     //   throw new Error(
  //     //     `Validation Error: ${JSON.stringify(error.response.data.detail)}`
  //     //   )
  //     if (axios.isAxiosError(error)) {
  //       console.error('Funnel API error:', {
  //         status: error.response?.status,
  //         data: error.response?.data,
  //         headers: error.response?.headers,
  //         config: {
  //           url: error.config?.url,
  //           method: error.config?.method,
  //           headers: error.config?.headers
  //         }
  //       })
  //       if (error.response?.status === 422) {
  //         throw new Error(
  //           `Validation Error: ${JSON.stringify(error.response.data.detail)}`
  //         )
  //       }
  //     }
  //     throw error
  //   }
  // }
}

export { landingPageService }
