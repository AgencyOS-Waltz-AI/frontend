'use client'
import {
  getCurrentAccessToken,
  setUserAccessToken
} from '@/app/(main)/agency/(auth)/helper'
import { ENV } from '@/config/env'
import { getUserFromLocalStorage } from '@/utils/storage'
import { getRegionBasedBaseUrl } from '@/utils/urls'
import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { getUserDataRegion } from './auth-service'

const apiClients: Record<string, AxiosInstance> = {}

const noAuthEndpoints = [
  '/auth/login',
  '/auth/sign-up',
  '/auth/check-email',
  '/auth/initial-signup',
  '/auth/verify-otp',
  '/auth/complete-signup',
  '/auth/complete-signup-debug',
  '/auth/resend-otp',
  '/calcom/slots',
  '/calcom/timezones'
]

const multipartRoutes = [
  '/auth/sign-up',
  '/auth/initial-signup',
  '/auth/complete-signup'
]

let isRefreshing = false
let failedQueue: {
  resolve: (value?: unknown) => void
  reject: (error: unknown) => void
}[] = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(prom => {
    if (token) {
      prom.resolve(token)
    } else {
      prom.reject(error)
    }
  })

  failedQueue = []
}

const getAxiosApiClient = async (
  userRegion: string
): Promise<AxiosInstance> => {
  console.log('Getting axios client for region', userRegion)
  if (apiClients[userRegion]) return apiClients[userRegion]

  const baseUrl = getRegionBasedBaseUrl(userRegion)

  const apiClient = axios.create({
    baseURL: baseUrl,
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': true
    },
    timeout: 120000,
    withCredentials: true
  })
  apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      if (multipartRoutes.some(route => config.url?.includes(route))) {
        config.headers['Content-Type'] = 'multipart/form-data'
      } else if (!config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'application/json'
      }

      if (!noAuthEndpoints.some(endpoint => config.url?.includes(endpoint))) {
        // Try to get the real Supabase token first
        const token = await getCurrentAccessToken()
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      }

      return config
    },
    error => Promise.reject(error)
  )

  apiClient.interceptors.response.use(
    response => response,
    async error => {
      const originalRequest = error.config

      if (error.response?.status === 403 && !originalRequest._retry) {
        originalRequest._retry = true

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject })
          })
            .then(token => {
              originalRequest.headers.Authorization = 'Bearer ' + token
              return apiClient(originalRequest)
            })
            .catch(err => Promise.reject(err))
        }

        isRefreshing = true

        try {
          const response = await axios.post(`${baseUrl}/auth/refresh`, null, {
            withCredentials: true
          })

          if (response?.data?.success) {
            const { access_token, refresh_token } = response.data.data.session

            setUserAccessToken(access_token, refresh_token)

            processQueue(null, access_token)

            originalRequest.headers.Authorization = `Bearer ${access_token}`
            return apiClient(originalRequest)
          }
        } catch (refreshError) {
          processQueue(refreshError, null)
          window.location.href = '/agency/signin'
          return Promise.reject(refreshError)
        } finally {
          isRefreshing = false
        }
      }

      return Promise.reject(error)
    }
  )
  apiClients[userRegion] = apiClient
  return apiClient
}

export const getAxiosApiClientByUser = async (
  emailOverride?: string,
  regionOverride?: string
): Promise<AxiosInstance> => {
  if (regionOverride) {
    return await getAxiosApiClient(regionOverride)
  }

  if (!emailOverride) {
    const user = getUserFromLocalStorage()
    emailOverride = user?.userInfo.user.email
  }

  const userRegion =
    regionOverride || (await getUserDataRegion(emailOverride ?? ''))

  console.log('userRegion selected is', userRegion)
  const apiClient = await getAxiosApiClient(userRegion)
  return apiClient
}

export const clearApiClients = () => {
  Object.keys(apiClients).forEach(region => delete apiClients[region])
}
