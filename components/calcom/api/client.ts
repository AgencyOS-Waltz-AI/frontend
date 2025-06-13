import { IEventType } from '../types/event'
import { IApiResponse } from './api.types'
import { calcomHeaders } from './api.constant'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'

export const calcomApi = {
  getEventTypes: async (): Promise<IApiResponse<IEventType[]>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get('/calcom/event-types/get-all', {
        headers: calcomHeaders
      })
      return {
        data: response.data.eventTypes || [],
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting event types:', error)
      throw new Error('Failed to fetch event types')
    }
  },

  getEventTypeById: async (id: number): Promise<IApiResponse<IEventType>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(`/calcom/event-types/${id}`, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting event type:', error)
      throw new Error('Failed to fetch event type')
    }
  },

  createEventType: async (
    eventType: Partial<IEventType>
  ): Promise<IApiResponse<IEventType>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/calcom/event-types/create',
        eventType,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error creating event type:', error)
      throw new Error('Failed to create event type')
    }
  },

  cloneEventType: async (
    eventType: Partial<IEventType>
  ): Promise<IApiResponse<IEventType>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        '/calcom/event-types/clone',
        eventType,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error creating event type:', error)
      throw new Error('Failed to create event type')
    }
  },

  updateEventTypeAPI: async (
    id: number,
    eventType: Partial<IEventType>
  ): Promise<IApiResponse<IEventType>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.patch(
        `/calcom/event-types/${id}`,
        eventType,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error updating event type:', error)
      throw new Error('Failed to update event type')
    }
  },

  deleteEventType: async (id: number): Promise<IApiResponse<void>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.delete(`/calcom/event-types/${id}`, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error deleting event type:', error)
      throw new Error('Failed to delete event type')
    }
  }
}
