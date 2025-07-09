// import api from "./matomo-axios"

import { getAxiosApiClientByUser } from './axiosInstance'

interface ResponseCreateMatomoSite {
  idSite: number
}

export const motomoCreateSite = async (
  site_name: string = '',
  timezone: string = 'UTC'
): Promise<ResponseCreateMatomoSite> => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post<ResponseCreateMatomoSite>(
      '/matomo/create-site',
      {
        site_name,
        timezone
      },
      {
        withCredentials: true
      }
    )
    // console.log('matomo response ===>', response.data)

    return response.data
  } catch (error) {
    // console.log('start =============================')
    console.error(error, 'Error from createMatomo')
    return { idSite: -1 }
  }
}
