'use client'

import { getUserAccessToken } from '@/app/(main)/agency/(auth)/helper'
import axios, { InternalAxiosRequestConfig } from 'axios'

const noAuthEndpoints = ['/auth/login', '/auth/sign-up']
const multipartRoutes = ['/auth/sign-up']

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: {
    'ngrok-skip-browser-warning': true
  },
  timeout: 60000,
  withCredentials: true
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
      // Conditionally set Content-Type for multipart routes
      if (multipartRoutes.some(route => config.url?.includes(route))) {
        config.headers['Content-Type'] = 'multipart/form-data'
      } else if (!config.headers['Content-Type']) {
        // Default Content-Type
        config.headers['Content-Type'] = 'application/json'
      }

    if (noAuthEndpoints.some(endpoint => config.url?.includes(endpoint))) {
      return config // Skip adding the token
    }
    const token = getUserAccessToken() // Get token from localStorage

    if (token) {
      config.headers.Authorization = `Bearer ${token}` // Add Authorization header
    }

    return config
  },
  error => {
    return Promise.reject(error) // Forward the error for further handling
  }
)

apiClient.interceptors.response.use(
  response => {
    console.log(response, 'response in interceptor')
    // Optionally handle successful responses globally
    return response
  },
  error => {
    console.log(error, 'error in interceptor')
    if (error.response) {
      if (error.response.status === 401) {
        // Handle unauthorized errors (e.g., redirect to login)
        // alert('Session expired. Please login again.');
        // console.log(error, 'error')
        // debugger
        // localStorage.removeItem('token');
        // window.location.href = '/login'; // Redirect to login
      }
    }

    return Promise.reject(error) // Forward the error for specific handling
  }
)

export default apiClient
