import { getAxiosApiClientByUser } from '@/lib/axiosInstance'
import {
  IApiBookingResponse,
  IPaginatedBookingsResponse
} from '../types/booking'
import { calcomHeaders } from './api.constant'
import { IApiResponse } from './api.types'

export const bookingApi = {
  getAllBookings: async (
    status?: string,
    take?: number,
    skip?: number,
    eventTypeIds?: string,
    attendeeEmail?: string,
    bookingUid?: string,
    afterStart?: string,
    beforeEnd?: string
  ): Promise<IApiResponse<IPaginatedBookingsResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const params = Object.assign(
        {},
        status && { status },
        Number.isFinite(take) && { take },
        Number.isFinite(skip) && { skip },
        eventTypeIds && { eventTypeIds },
        attendeeEmail && { attendeeEmail },
        bookingUid && { bookingUid },
        afterStart && { afterStart },
        beforeEnd && { beforeEnd }
      )
      const response = await apiClient.get('/calcom/bookings', {
        headers: calcomHeaders,
        params
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting bookings:', error)
      throw new Error('Failed to fetch bookings')
    }
  },
  cancelBooking: async (
    bookingUid: string,
    cancellationReason: string = 'User requested cancellation',
    cancelSubsequentBookings: boolean = false
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.post(
        `/calcom/bookings/${bookingUid}/cancel`,
        {
          cancellationReason,
          cancelSubsequentBookings
        },
        {
          headers: {
            ...calcomHeaders,
            'cal-api-version': '2024-08-13' // Required for cancel API
          }
        }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error cancelling booking:', error)
      throw new Error('Failed to cancel booking')
    }
  },
  getBookingByUid: async (
    uid: string
  ): Promise<IApiResponse<IApiBookingResponse>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get(`/calcom/bookings/${uid}`, {
        headers: calcomHeaders
      })
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting booking by UID:', error)
      throw new Error('Failed to fetch booking by UID')
    }
  },
  updateBookingLocation: async (
    uid: string,
    newLocation: string,
    credentialId?: number | null
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.put(
        `/calcom/bookings/${uid}/update-edit-location`,
        { newLocation, credentialId },
        { headers: calcomHeaders }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error updating booking location:', error)
      throw new Error('Failed to update booking location')
    }
  },
  addGuests: async (
    uid: string,
    list: string[]
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.put(
        `/calcom/bookings/${uid}/add-guests`,
        { guests: list },
        { headers: calcomHeaders }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error adding guests:', error)
      throw new Error('Failed to add guests')
    }
  },
  requestReschedule: async (
    uid: string,
    reason: string
  ): Promise<IApiResponse<unknown>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.put(
        `/calcom/bookings/${uid}/request-reschedule`,
        { reason },
        { headers: calcomHeaders }
      )
      return {
        data: response.data,
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error requesting reschedule:', error)
      throw new Error('Failed to request reschedule')
    }
  }
}
