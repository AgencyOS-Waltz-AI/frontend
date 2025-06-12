'use client'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import axios from 'axios'
import { handleApiError } from '@/utils/utils'

// Function to get the correct API base URL
const getApiBaseUrl = () => {
  // Use the environment variable directly as it already includes /py
  return process.env.NEXT_PUBLIC_MATOMO_API_URL || 'http://localhost:8000/py'
}

// Create a separate axios instance for FastAPI auth endpoints
const authApiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': true
  },
  timeout: 60000,
  withCredentials: true
})

// Keep the original apiClient for other endpoints
import apiClient from './axiosInstance'

// Health check function to verify backend connectivity
const checkBackendHealth = async () => {
  try {
    const response = await authApiClient.get('/health', { timeout: 5000 })
    return response.status === 200
  } catch (error) {
    console.warn('Backend health check failed:', error)
    return false
  }
}

export const signInWithEmail = async (payload: {
  email: string
  password: string
}) => {
  try {
    const response = await apiClient.post('/auth/login', payload)
    // console.log(response, 'response from login')
    return response.data // Return only the relevant data
  } catch (error) {
    handleApiError(error, 'Log-in failed');

  }
}

export const signOut = async () => {
  try {
    const response = await apiClient.post('/auth/logout')
    removeUser()
    return response

  } catch (error) {
    handleApiError(error, 'Log out Failed');

  }
}

export const signUp = async (formData: FormData) => {
  try {
    const response = await apiClient.post('/auth/sign-up', formData)
    return response.data
  } catch (error) {
    handleApiError(error, 'Sign-up failed');

  }
}

export const initialSignup = async (payload: {
  email: string
  password: string
  agencyId?: string
}) => {
  try {
    // Create FormData to match FastAPI endpoint expectations
    const formData = new FormData()
    formData.append('email', payload.email)
    formData.append('password', payload.password)
    if (payload.agencyId) {
      formData.append('agencyId', payload.agencyId)
    }

    const response = await authApiClient.post('/auth/initial-signup', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    })
    return response.data
  } catch (error) {
    console.error('Initial sign-up failed:', error)
    // Return a structured error response instead of throwing
    return {
      success: false,
      message: 'Failed to create account. Please try again.'
    }
  }
}

export const completeSignup = async (data: FormData) => {
  try {
    const response = await authApiClient.post('/auth/complete-signup', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    })
    return response.data
  } catch (error: unknown) {
    console.error('Complete signup error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }
  }
}

export const checkEmailStatus = async (email: string) => {
  try {
    // console.log('Making request to:', `${authApiClient.defaults.baseURL}/auth/check-email/${email}`)
    
    const response = await authApiClient.get(`/auth/check-email/${email}`)
    // console.log('Raw response:', response)
    return response.data
  } catch (error: unknown) {
    console.error('Error checking email status:', error)
    
    // Type guard for axios error
    const isAxiosError = (err: unknown): err is { response?: { data?: unknown }; code?: string; config?: unknown } => {
      return typeof err === 'object' && err !== null && ('response' in err || 'code' in err)
    }
    
    if (isAxiosError(error)) {
      console.error('Error response:', error.response)
      console.error('Error config:', error.config)
      
      // Check if we got HTML instead of JSON (indicates wrong endpoint)
      if (error.response?.data && typeof error.response.data === 'string' && error.response.data.includes('<!DOCTYPE html>')) {
        console.error('Received HTML response instead of JSON - API endpoint issue')
        return {
          success: false,
          type: 'error',
          message: 'API endpoint not accessible. Please check if the FastAPI backend is running and accessible.'
        }
      }
      
      // Handle network errors
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
        return {
          success: false,
          type: 'error',
          message: 'Cannot connect to backend service. Please ensure the FastAPI server is running.'
        }
      }
      
      // Return a structured error response instead of throwing
      return {
        success: false,
        type: 'error',
        message: (error.response?.data && typeof error.response.data === 'object' && error.response.data !== null && 'detail' in error.response.data && typeof error.response.data.detail === 'string') 
          ? error.response.data.detail 
          : 'Failed to check email status. Please try again.'
      }
    }
    
    return {
      success: false,
      type: 'error',
      message: 'An unexpected error occurred'
    }
  }
}

export const checkInvitation = async (email: string) => {
  try {
    const response = await apiClient.get(
      `/user/agency-user/by-invited-email/${email}`
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Error during checkInvitation');
  }
}

export const resendOTP = async (email: string) => {
  try {
    const response = await authApiClient.post('/auth/resend-otp', { email })
    return response.data
  } catch (error) {
    handleApiError(error, 'Error during resend OTP');
  }
}

export const verifySignUpOTP = async (data: { email: string; otp: string }) => {
  try {
    const response = await authApiClient.post('/auth/verify-otp', data)
    return response.data
  } catch (error) {
      handleApiError(error, 'Error during send OTP');
  }
}

export const updatePassword = async (oldPassword: string, newPassword: string) => {
  try {
    const payload = {
      old_password: oldPassword,
      new_password: newPassword
    }

    const response = await apiClient.post(`/auth/update-password`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Updating Password');

  }
}

export const resetPasswordByAccessToken = async (newPassword: string, accessToken: string,refreshToken:string) => {
  try {
    const payload = {
      access_token: accessToken,
      refresh_token: refreshToken,
      passowrd: newPassword
    }

    const response = await apiClient.post(`/auth/update-password-by-access-token`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Updating Password');

  }
}

export const sendResetPasswordEmail = async (email: string) => {
  try {
    const payload = {
    email
    }

    const response = await apiClient.post(`/auth/reset-password`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Sending Email');

  }
}

export const updateEmail = async (newEmail: string, password: string) => {
  const payload = {
    new_email: newEmail,
    current_password: password
  }
  try {
    const response = await apiClient.post('/auth/update-email', payload);
    return { success: true, data: response };
  } catch (error: unknown) {
    console.error('Update user info error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred'
    }
  }
}

export const inviteTeamMembers = async (emails: string[]) => {
  try {
    const payload = {
      emails,
    };

    const response = await apiClient.post(`/invitations/send-invite`, payload);
    return response.data;
  } catch (error) {
    handleApiError(error, 'Error Sending Invites');
  }
};
