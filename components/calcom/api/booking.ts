import { IAllBooking } from '../types/booking'
import { IApiResponse } from './api.types'
import { calcomHeaders } from './api.constant'
import { getAxiosApiClientByUser } from '@/lib/axiosInstance'

export const bookingApi = {
  getAllBookings: async (status?: string): Promise<IApiResponse<IAllBooking[]>> => {
    try {
      const apiClient = await getAxiosApiClientByUser()
      const response = await apiClient.get('/calcom/bookings', {
        headers: calcomHeaders,
        params: status ? { status } : undefined
      })
      return {
        data: response.data || [],
        status: response.status
      }
    } catch (error: unknown) {
      console.error('Error getting bookings:', error)
      throw new Error('Failed to fetch bookings')
    }
  }
} 