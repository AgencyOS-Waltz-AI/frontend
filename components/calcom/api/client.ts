import {
  IConferencingAuthUrlResponse,
  ICreateBookingData,
  IEventType
} from '../types/event'
import { IApiResponse } from './api.types'
import { calcomHeaders } from './api.constant'
import { ITimezone, IConferencingResponse } from '../types/event'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import { ISlotsResponse } from '../types/slots'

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

  getEventTypeBySlug: async ({
    slug,
    userName
  }: {
    slug: string
    userName: string
  }): Promise<IApiResponse<IEventType>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(
        `/calcom/event-types/${userName}/${slug}`,
        {
          headers: calcomHeaders
        }
      )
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
      // Remove bookingFields from eventType
      delete eventType.bookingFields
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
  },

  getAvailableSlots: async (
    eventTypeId: number,
    start: string,
    end: string,
    timeZone: string
  ): Promise<IApiResponse<ISlotsResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(
        `/calcom/slots?eventTypeId=${eventTypeId}&start=${start}&end=${end}&timeZone=${timeZone}`,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting available slots:', error)
      throw new Error('Failed to fetch available slots')
    }
  },

  createBooking: async (
    bookingData: ICreateBookingData
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post('/calcom/bookings', bookingData, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error creating booking:', error)
      throw new Error('Failed to create booking')
    }
  },

  rescheduleBooking: async (
    bookingId: string | undefined,
    data: { start: string; rescheduleBy: string; reschedulingReason: string }
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        `/calcom/bookings/${bookingId}/reschedule`,
        data,
        { headers: calcomHeaders }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error rescheduling booking:', error)
      throw new Error('Failed to reschedule booking')
    }
  },

  getTimezones: async (): Promise<IApiResponse<ITimezone[]>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get('/calcom/timezones', {
        headers: calcomHeaders
      })
      return {
        data: response.data || [],
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting timezones:', error)
      throw new Error('Failed to fetch timezones')
    }
  },

  getConferencing: async (): Promise<IApiResponse<IConferencingResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get('calcom/integrations/conferencing', {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting conferencing:', error)
      throw new Error('Failed to fetch conferencing')
    }
  },

  connectConferencingApp: async (
    app: string,
    returnTo: string,
    onErrorReturnTo: string
  ): Promise<IApiResponse<IConferencingAuthUrlResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(
        `calcom/integrations/conferencing/${app}/oauth/auth-url?returnTo=${returnTo}&onErrorReturnTo=${onErrorReturnTo}`,
        {
          headers: calcomHeaders
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting conferencing auth url:', error)
      throw new Error('Failed to fetch conferencing auth url')
    }
  },

  handleDisconnect: async (app: string): Promise<void> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      await apiClient.put(`/calcom/integrations/conferencing/${app}/disconnect`)
    } catch (error: unknown) {
      console.error('Error disconnecting conferencing app:', error)
      throw new Error('Failed to disconnect conferencing app')
    }
  }
}
