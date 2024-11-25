'use server'
import api from './matomo-axios'

interface ApiResponse {
  detail: Array<{
    loc: Array<string | number>
    msg: string
    type: string
  }>
}

interface ResponseCreateMatomoSite {
  idSite: number
}

interface ResponseGetMatomoSite {
  idsite: number
  name: string
  main_url: string
  ts_created: string // ISO string format for timestamp
  ecommerce: number // 0 or 1 indicating boolean as integer
  sitesearch: number // 0 or 1 indicating boolean as integer
  sitesearch_keyword_parameters: string
  sitesearch_category_parameters: string
  timezone: string
  currency: string
  exclude_unknown_urls: number // 0 or 1 indicating boolean as integer
  excluded_ips: string
  excluded_parameters: string
  excluded_user_agents: string
  excluded_referrers: string
  group: string
  type: string // e.g., "website"
  keep_url_fragment: number // 0 or 1 indicating boolean as integer
  creator_login: string
  timezone_name: string
  currency_name: string
}

interface ResponseCreateHeatMap {
  idSiteHsr: number
}

export interface ResponseGetHeatMap {
  heatmapViewUrl: string
}

export interface ResponseGetCountriesIframe {
  iframe_url: string
}

const handleApiError = (error: unknown): ApiResponse => {
  console.error('API Error:', error)
  return { detail: [] }
}

export const getMatomoSite = async (
  idSite: number = 40
): Promise<ResponseGetMatomoSite | null> => {
  try {
    const response = await api.get<ResponseGetMatomoSite>(
      `/matomo/get-site/${idSite}`
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const motomoCreateSite = async (
  site_name: string = '',
  timezone: string = 'UTC'
): Promise<ResponseCreateMatomoSite> => {
  try {
    const response = await api.post<ResponseCreateMatomoSite>(
      '/matomo/create-site',
      {
        site_name,
        timezone
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return { idSite: -1 }
  }
}

export const updateMotomoSite = async (
  site_id: number | string,
  site_name: string = '',
  timezone: string = 'UTC',
  urls: string
): Promise<ApiResponse> => {
  try {
    const response = await api.put<ApiResponse>(
      `/matomo/update-site/${site_id}`,
      {
        site_name,
        urls,
        timezone
      }
    )
    return response.data
  } catch (error) {
    return handleApiError(error)
  }
}

export const getRegionalMapTopFiveCountries = async (
  site_id: string,
  period: string = 'day',
  date: string = 'today'
): Promise<ApiResponse> => {
  try {
    const response = await api.post<ApiResponse>(
      'regional-map/get-top-five-countries',
      {
        site_id,
        period,
        date
      }
    )
    return response.data
  } catch (error) {
    return handleApiError(error)
  }
}

export const getRegionalMapCountriesIframe = async (
  site_id: string | number,
  period: string = 'day',
  date: string = 'today'
): Promise<ResponseGetCountriesIframe | null> => {
  try {
    const response = await api.post<ResponseGetCountriesIframe>(
      'regional-map/get-countries-iframe',
      {
        site_id,
        period,
        date
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getHeatMap = async (
  idSite: string | number,
  idSiteHsr: string | number
): Promise<ResponseGetHeatMap | null> => {
  try {
    // console.log('Fetching heatmap with:', { idSite, idSiteHsr })
    const response = await api.post<ResponseGetHeatMap>('heatmap/get-heatmap', {
      site_id: idSite,
      id_site_hsr: idSiteHsr
    })
    // console.log(response.data)
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // console.log(error)
    return null
  }
}

export const createHeatMap = async (
  idSite: string | number,
  name: string,
  url: string
): Promise<ResponseCreateHeatMap | null> => {
  try {
    const response = await api.post<ResponseCreateHeatMap>(
      'heatmap/create-heatmap',
      {
        site_id: idSite,
        name,
        url
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}
