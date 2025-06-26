'use client'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import { handleApiError } from '@/utils/utils'
import axios from 'axios'

export type Invitation = {
  email: string
  full_name: string
  roleName: string
}

interface QueryParams {
  page?: number
  limit?: number
  search?: string
  status?: string
  role?: string
}

interface ApiParams {
  agency_id: string
  offset?: number  
  limit?: number
  search?: string
  status?: string
  role?: string
}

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
import { ENV } from '@/config/env'
import { clearApiClients, getAxiosApiClientByUser } from './axiosInstance'
import { STORAGE_KEYS } from '@/constants/storage/keys'

export const inviteTeamMembers = async (invitations: Invitation[], agencyId?: string) => {
  try {
    // console.log('📧 Sending invitations:', invitations)
    
    const payload = {
      invitations: invitations.map(inv => ({
        email: inv.email,
        full_name: inv.full_name,
        roleName: inv.roleName  // Ensure we're using roleName consistently
      })),
      ...(agencyId && { agency_id: agencyId })  // Include agency_id if provided
    }
    
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post(`/invitations/send-invite`, payload)
    
    // console.log('📧 API Response:', response.data)
    
    // Return the response data directly - it already contains success/failure info
    return response.data
  } catch (error) {
    // console.error('📧 API call failed:', error)
    
    // If it's an axios error with response data, return that
    if (error && typeof error === 'object' && 'response' in error) {
      const axiosError = error as { response?: { data?: unknown } }
      if (axiosError.response?.data) {
        return axiosError.response.data
      }
    }
    
    // Otherwise return a generic error response
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to send invitations'
    }
  }
}

export const getInviteTeamMembers = async (
  agency_id: string,
  queryParams?: QueryParams
) => {
  try {
    const apiClient = await getAxiosApiClientByUser()

    const params: ApiParams = {
      agency_id,
      ...(queryParams?.limit && queryParams?.page && {
        offset: (queryParams.page - 1) * queryParams.limit,
      }),
      ...(queryParams?.limit && { limit: queryParams.limit }),
      ...(queryParams?.search?.trim() && { search: queryParams.search.trim() }),
      ...(queryParams?.status && { status: queryParams.status }),
      ...(queryParams?.role && { role: queryParams.role }),
    }

    const response = await apiClient.get('/invitations/allinvites', {
      params,
    })

    return response.data
  } catch (error) {
    handleApiError(error, 'Error Sending Invites')
  }
}


export const deleteTeamMembers = async (email: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.delete(
      `/invitations/invitation/delete/${email}`
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Sending Invites')
  }
}

export const promoteTeamMember = async (email: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.put(
      '/invitations/promote-to-admin',
      {},
      {
        params: { email }
      }
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Promoting Team Member')
  }
}

