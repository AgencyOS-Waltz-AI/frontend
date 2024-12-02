import { createClient } from '@/utils/supabase/client'
import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig
} from 'axios'
import { createHeatMap, updateMotomoSite } from '@/lib/services'
import { AddIdHsrToLandingPage } from '@/lib/queries'

// Types for API responses and requests
interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface GenerateAIParams {
  landing_page_id: string
  fetch_already_generated: boolean
  prompt: string
}

// GrapesJS component type
interface GrapesComponent {
  type: string
  tagName?: string
  attributes?: Record<string, string>
  content?: string
  components?: GrapesComponent[]
  style?: Record<string, string>
  classes?: string[]
}

interface GenerateAIResponse {
  aiContentJson: {
    pages: Array<{
      frames: Array<{
        component: {
          components: GrapesComponent[]
        }
      }>
    }>
  }
}

interface PublishTemplateParams {
  landingPageId: string
  subdomain: string
  siteId: number | string
  name: string
}

interface PublishResponse {
  success: boolean
  url: {
    customDomain: string
    cloudfrontUrl: string
  }
}

// Add new interface for combined response
interface PublishCompleteResponse extends PublishResponse {
  heatMapId?: number
  motomoUpdated?: boolean
}

// Create API instances with different base URLs
const createApiInstance = (
  baseURL: string,
  timeout: number = 30000
): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout,
    headers: { 'Content-Type': 'application/json' }
  })

  // Add auth interceptor
  instance.interceptors.request.use(
    async config => {
      let token = localStorage.getItem('token')

      if (!token) {
        const supabase = createClient()
        const session = await supabase.auth.getSession()
        token = session.data.session?.access_token || ''
        if (token) {
          localStorage.setItem('token', token)
        }
      }

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    error => Promise.reject(error)
  )

  // Add response interceptor for token refresh
  instance.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as RetryConfig
      if (!originalRequest) return Promise.reject(error)

      if (error.response?.status === 403 && !originalRequest._retry) {
        originalRequest._retry = true
        try {
          const supabase = createClient()
          const {
            data: { session }
          } = await supabase.auth.getSession()

          if (!session?.refresh_token) {
            throw new Error('No refresh token available')
          }

          const {
            data: { session: newSession }
          } = await supabase.auth.refreshSession({
            refresh_token: session.refresh_token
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

  return instance
}

// Create instances for each API
const matomoApi = createApiInstance(
  'https://dev.matomo-wrapper.waltz-ai.com',
  120000
)
const publishApi = createApiInstance(
  'https://1nwvr41p5g.execute-api.us-east-1.amazonaws.com/prod/api',
  60000
)

// API service with proper error handling and response typing
const landingPageService = {
  generateAIContent: async (
    params: GenerateAIParams
  ): Promise<GenerateAIResponse> => {
    try {
      const { data } = await matomoApi.post<GenerateAIResponse>(
        '/landing-page/generate',
        params
      )
      return data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 403) {
          throw new Error('Authentication required')
        }
        if (error.response?.status === 422) {
          throw new Error('Invalid parameters provided')
        }
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout - please try again')
        }
      }
      throw error
    }
  },

  publishTemplate: async (
    params: PublishTemplateParams
  ): Promise<PublishCompleteResponse> => {
    try {
      // First, publish the template
      const { data: publishData } = await publishApi.post<PublishResponse>(
        '/template/publish-template',
        params
      )

      if (publishData?.url?.cloudfrontUrl) {
        try {
          // Make parallel requests for Motomo and HeatMap
          const [, heatMapResult] = await Promise.all([
            updateMotomoSite(
              params.siteId,
              params.name,
              'UTC',
              publishData.url.cloudfrontUrl
            ),
            createHeatMap(
              params.siteId,
              params.name,
              publishData.url.cloudfrontUrl
            )
          ])

          // Update HSR ID if heatmap was created
          if (heatMapResult?.idSiteHsr) {
            await AddIdHsrToLandingPage(
              params.landingPageId,
              heatMapResult.idSiteHsr
            )
          }

          return {
            ...publishData,
            heatMapId: heatMapResult?.idSiteHsr,
            motomoUpdated: true
          }
        } catch (serviceError) {
          console.error('Service integration error:', serviceError)
          // Return publish data even if services fail
          return publishData
        }
      }

      return publishData
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 403) {
          throw new Error('Authentication required')
        }
        if (error.response?.status === 400) {
          throw new Error('Missing required parameters')
        }
        if (error.response?.status === 500) {
          throw new Error('Server error - please try again later')
        }
        if (error.code === 'ECONNABORTED') {
          throw new Error('Request timeout - please try again')
        }
      }
      throw error
    }
  }
}

export { landingPageService }
export type {
  GenerateAIParams,
  GenerateAIResponse,
  PublishTemplateParams,
  PublishResponse
}
