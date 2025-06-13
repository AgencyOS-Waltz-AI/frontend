// lib/journey-services.ts
import { handleApiError } from '@/utils/utils'
import {
  GetJourneysParams,
  JourneyResponse
} from '@/app/(main)/crm/journey/_types'
import { getAxiosApiClientByUser } from './axiosInstance'

export const getAllJourneys = async ({
  page = 1,
  items_per_page = 10,
  name,
  status
}: GetJourneysParams = {}) => {
  try {
    const params: GetJourneysParams = {
      page,
      items_per_page
    }

    if (name) params.name = name
    if (status) params.status = status

    const apiClient = await getAxiosApiClientByUser()

    const response = await apiClient.get<JourneyResponse>(
      '/journey/get_journeys',
      {
        params
      }
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Error fetching journeys')
  }
}

export const createJourney = async (name: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post('/journey/create', { name })
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    handleApiError(error, 'Error creating journey')
  }
}

export const deleteJourney = async (journeyId: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.delete(`/journey/${journeyId}`)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error deleting journey')
  }
}

export const duplicateJourney = async (journeyId: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post(`/journey/clone/${journeyId}`)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error duplicating journey')
  }
}

export const updateJourney = async (
  journeyId: string,
  data: { name?: string; status?: string }
) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.patch(`/journey/${journeyId}`, data)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error updating journey')
  }
}

export const getJourneyById = async (journeyId: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.get(`/journey/get-by-id/${journeyId}`)
    console.log('response of get journey by id: ', response.data)
    return response.data
  } catch (error) {
    handleApiError(error, 'Error fetching journey')
  }
}
