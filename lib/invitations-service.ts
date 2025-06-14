'use client'
import { removeUser } from '@/app/(main)/agency/(auth)/helper'
import { handleApiError } from '@/utils/utils'
import axios from 'axios'

export type Invitation = {
  email: string
  full_name: string
  roleName: string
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

export const inviteTeamMembers = async (invitations: Invitation[]) => {
  try {
    const payload = {
      invitations
    }
    console.log('Invitations Payload:', payload)
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post(`/invitations/send-invite`, payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error Sending Invites')
  }
}

export const getInviteTeamMembers = async (agency_id: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.get('/invitations/allinvites/', {
      params: { agency_id }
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

