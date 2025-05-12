'use client'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import apiClient from './axiosInstance'

export const signInWithEmail = async (payload: {
  email: string
  password: string
}) => {
  try {
    const response = await apiClient.post('/auth/login', payload)
    console.log(response, 'response from login')
    return response.data // Return only the relevant data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error, 'error')
    // Handle and propagate the error
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(
        error.response.data?.detail?.replace(/401:|500:|404:/g, '') ||
          'Login failed.'
      )
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}

export const signOut = async () => {
  try {
    const response = await apiClient.post('/auth/logout')
    removeUser()
    return response

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(error.response.data?.detail || 'Logout failed.')
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}

export const signUp = async (formData: FormData) => {
  try {
    const response = await apiClient.post('/auth/sign-up', formData)
    return response.data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(error.response.data?.detail || 'Sign-up failed.')
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}

export const checkInvitation = async (email: string) => {
  try {
    const response = await apiClient.get(
      `/user/agency-user/by-invited-email/${email}`
    )
    return response.data
  
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(
        error.response.data?.detail || 'Error during checkInvitation'
      )
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong.')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}

export const resendOTP = async (email: string) => {
  try {
    const response = await apiClient.post(`/auth/resend-otp`, { email })
    return response.data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(error.response.data?.detail || 'Error during resend OTP')
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong.')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}

export const verifySignUpOTP = async (data: { email: string; otp: string }) => {
  try {
    const response = await apiClient.post(`/auth/verify-otp`, data)
    return response.data

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error.response) {
      // The request was made, and the server responded with a status code outside 2xx
      throw new Error(error.response.data?.detail || 'Error during send OTP')
    } else if (error.request) {
      // The request was made, but no response was received
      throw new Error('Something went wrong.')
    } else {
      // Something else happened while making the request
      throw new Error(error.message || 'Something went wrong')
    }
  }
}
