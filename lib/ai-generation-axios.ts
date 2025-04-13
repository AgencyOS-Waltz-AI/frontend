import { createClient } from '@/utils/supabase/client'
import axios, { AxiosInstance } from 'axios'
import { getPageContentAfterAIGeneration } from './queries'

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
          // window.location.href = '/agency/signup'
          window.location.href = '/agency/signin'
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
  page_id: string
  fetch_already_generated: boolean
  prompt: string
}

interface PublishTemplateParams {
  landingPageId: string
  subdomain: string
  siteId: number | string
  pageId: string
  funnelName?: string
  pagePath?: string
  customDomain: true | false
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

interface CreateInfrastructureParams {
  landing_page_id: string
  client_name: string
  custom_domain: string
}

interface PublishSiteParams {
  subdomain: string
  landingPageId: string
  siteId: number
  pagePath: string
  customDomain: boolean
}

interface UpdateCertificateParams {
  landing_page_id: string
}

interface PurifyParams {
  page_id: string
  purificationType: string
}

interface EnhanceSectionParams {
  page_id: string
}

interface PredictAnalyticsParams {
  dateRange: string
   // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

interface EnhanceSectionResponse {
  performance_predictions: PredictionItem[]
  content_predictions: PredictionItem[]
}

interface PredictionItem {
  title: string
  prediction: string
  recommendation: string
  impact_value: string
  impact_type: 'positive' | 'negative' | 'neutral'
}

interface EnhanceSectionUserBehaviourParams {
  site_id: number
  period: string
  device_type?: string
  traffic_source?: string
  location_type?: string
  locations?: string[]
  user_segment?: string
}

interface EnhanceSectionDropOffParams {
  site_id: number
  period: string
  device_type?: string
}

interface EnhanceSectionHeatmapParams {
  site_id: number;
  period: string;
  date: string;
  filter_limit: number;
  expanded: number;
  type: string;
  user_segment?: string;
  device_type?: string;
  traffic_source?: string;
}

// Service with both APIs
const landingPageService = {
  generateAIContent: async (params: GenerateAIParams) => {
    // Make the API call
    const { data, status } = await matomoApi.post(
      '/landing-page/generate',
      params
    )

    // Only fetch from Supabase if the API call was successful (status 200)
    if (status === 200) {
      try {
        const updatedContent = await getPageContentAfterAIGeneration(
          params.page_id,
          params.landing_page_id
        )

        return {
          ...data,
          ...updatedContent // This will include contentJson, aiContentJson, and aiEnhanced
        }
      } catch (error) {
        console.error('Error fetching updated content from Supabase:', error)
        throw error
      }
    }

    throw new Error('Failed to generate AI content')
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
  },

  createInfrastructure: async (params: CreateInfrastructureParams) => {
    const { data } = await matomoApi.post('/infrastructure/create', params)
    return data
  },

  // New function for publishing site
  publishSite: async (params: PublishSiteParams) => {
    const { data } = await publishApi.post('/template/publish-template', params)
    return data
  },

  updateCertificate: async (params: UpdateCertificateParams) => {
    const { data } = await matomoApi.post('/certificate/update', params)
    return data
  },

  purifySection: async (params: PurifyParams) => {
    const { data } = await matomoApi.post('/llama/purify-section', params)
    return data
  },

  enhanceSection: async (
    params: EnhanceSectionParams
  ): Promise<EnhanceSectionResponse> => {
    const { data } = await matomoApi.post('/llama/enhance-section', params)
    return data
  },

  predictAnalytics: async (
    params: PredictAnalyticsParams
     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ): Promise<any> => {
    const { data } = await matomoApi.post('/llama/predict-analytics', params)
    return data
  },

  enhanceSectionUserBehaviour: async (
    params: EnhanceSectionUserBehaviourParams
  ): Promise<EnhanceSectionResponse> => {
    const { data } = await matomoApi.post('/llama/enhance-section-user-behaviour', params)
    return data
  },

  enhanceSectionDropOff: async (
    params: EnhanceSectionDropOffParams
  ): Promise<EnhanceSectionResponse> => {

    const { data } = await matomoApi.post('/llama/enhance-section-drop-off', params)
    return data
  },

  enhanceSectionHeatmap: async (params: EnhanceSectionHeatmapParams) => {
    const response = await matomoApi.post('/llama/enhance-section-heatmap', params);
    return response.data;
  },
}

export { landingPageService }
