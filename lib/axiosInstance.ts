'use client'
import {
  getUserAccessToken,
  setUserAccessToken
} from '@/app/(main)/agency/(auth)/helper'
import axios, { InternalAxiosRequestConfig } from 'axios'

const noAuthEndpoints = [
  '/auth/login', 
  '/auth/sign-up', 
  '/auth/check-email',
  '/auth/initial-signup',
  '/auth/verify-otp',
  '/auth/complete-signup',
  '/auth/complete-signup-debug',
  '/auth/resend-otp'
]
const multipartRoutes = ['/auth/sign-up', '/auth/initial-signup', '/auth/complete-signup']

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: {
    'ngrok-skip-browser-warning': true
  },
  timeout: 60000,
  withCredentials: true
})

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

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (multipartRoutes.some(route => config.url?.includes(route))) {
      config.headers['Content-Type'] = 'multipart/form-data'
    } else if (!config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json'
    }

    if (!noAuthEndpoints.some(endpoint => config.url?.includes(endpoint))) {
      const token = getUserAccessToken()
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
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/auth/refresh`,
          null,
          { withCredentials: true }
        )

        if (response?.data?.success) {
          // const newAccessToken = response.data?.data?.session?.access_token
          const { 
            access_token, 
            refresh_token, 
          } = response.data.data.session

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

export default apiClient