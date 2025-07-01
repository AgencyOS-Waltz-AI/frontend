import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import { ISchedule, IScheduleDeleteResponse } from '../types/availability'
import { calcomHeaders } from './api.constant'
import { IApiResponse } from './api.types'

export const availabilityApi = {
  getSchedules: async (): Promise<IApiResponse<ISchedule[]>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get('/calcom/schedules/get-all', {
        headers: calcomHeaders
      })
      return {
        data: response.data.schedules || [],
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting schedules:', error)
      throw new Error('Failed to fetch schedules')
    }
  },

  getScheduleById: async (id: number): Promise<IApiResponse<ISchedule>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(`/calcom/schedules/${id}`, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting schedule:', error)
      throw new Error('Failed to fetch schedule')
    }
  },

  createSchedule: async (
    schedule: Partial<ISchedule>
  ): Promise<IApiResponse<ISchedule>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/calcom/schedules/create',
        schedule,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error creating schedule:', error)
      throw new Error('Failed to create schedule')
    }
  },

  duplicateSchedule: async (
    id: number,
    schedule: Partial<ISchedule>
  ): Promise<IApiResponse<ISchedule>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        `/calcom/schedules/${id}/duplicate`,
        schedule,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error duplicating schedule:', error)
      throw new Error('Failed to create duplicate')
    }
  },

  updateSchedule: async (
    id: number,
    schedule: Partial<ISchedule>
  ): Promise<IApiResponse<ISchedule>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.patch(
        `/calcom/schedules/${id}`,
        schedule,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error updating schedule:', error)
      throw new Error('Failed to update schedule')
    }
  },

  deleteSchedule: async (
    id: number
  ): Promise<IApiResponse<IScheduleDeleteResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.delete(`/calcom/schedules/${id}`, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error deleting schedule:', error)
      throw new Error('Failed to delete schedule')
    }
  }
}
