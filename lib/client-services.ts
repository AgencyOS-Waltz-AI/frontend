'use client'

import {
  PredictiveModelingResponse,
  DropOffPercentageStep,
  DropOffAnalysisResponse
} from '@/context/analytics-context/types'
import {
  AllFilesResponse,
  CountryRegionalMapData,
  ImpactOnUserEngagementResponse,
  PageImpactOnUserEngagementPayload,
  RegionalMapTop5CountriesPayload,
  ResponseClickStreams,
  ResponseDropDownAnalysis,
  ResponseDropOffByTrafficType,
  ResponseDropOffByVisitorType,
  ResponseGetCountriesIframe,
  ResponseGetHeatMap,
  ResponseRegionalMapData,
  ResponseSpeedPerformance,
  ResponseUserBehaviourAnalysis,
  ResponseUserBehaviourHeatmap,
  ResponseUserBehaviourHoverEngagement,
  ResponseUserBehaviourScrollDepth,
  ResponseUserBehaviourTimeOnPage
} from './services'
import axios from 'axios'
import { createClient } from '@/utils/supabase/client'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000
})

api.interceptors.request.use(async config => {
  try {
    const supabase = createClient()
    const {
      data: { session }
    } = await supabase.auth.getSession()

    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`
    }
  } catch (error) {
    console.error('Error setting Matomo API token:', error)
  }

  return config
})

const makeApiRequest = async (
  endpoint: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
) => {
  try {
    const response = await api.post(endpoint, payload, { signal })
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (
      error.name === 'AbortError' ||
      error.name === 'CanceledError' ||
      axios.isCancel(error)
    ) {
      // console.log(`Request to ${endpoint} was cancelled`)
      return null
    }

    console.error(`Error fetching data from Matomo API: ${error.message}`)
    if (endpoint === '/user-behaviours-analysis/hover-engagement-data') {
      return {
        nb_of_users: 0,
        avg_duration_on_page: 0,
        nb_of_actions: 0
      }
    }
    return null
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getClickStreamVisitDetails = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<ResponseClickStreams | null> =>
  makeApiRequest(
    '/clickstream/visit-details',
    {
      site_id: payload.site_id || -1,
      period: payload.period || 'last month',
      date: payload.date || 'today',
      filter_limit: payload.filter_limit || -1,
      expanded: payload.expanded || 1,
      type: payload.type || 'section'
    },
    signal
  )

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getPageSpeedPerformance = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<ResponseSpeedPerformance | null> =>
  makeApiRequest(
    '/speed-performance/page-performance',
    {
      site_id: payload.site_id || -1,
      period: payload.period || 'last month',
      device_type: payload.device_type || 'desktop',
      traffic_source: payload.traffic_source || '',
      location_type: payload.location_type || '',
      locations: payload.locations || []
    },
    signal
  )

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getUserBehaviourAnalysis = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<ResponseUserBehaviourAnalysis[] | null> =>
  makeApiRequest(
    '/user-behaviours-analysis/users-per-time',
    {
      site_id: payload.site_id || -1,
      period: payload.period || 'last month',
      device_type: payload.device_type || 'desktop',
      ...(payload.location_type && { location_type: payload.location_type }),
      ...(payload.locations?.length > 0 && { locations: payload.locations }),
      ...(payload.user_segment && { user_segment: payload.user_segment }),
      ...(payload.traffic_source && { traffic_source: payload.traffic_source })
    },
    signal
  )

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffAnalysis = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any
): Promise<ResponseDropDownAnalysis[] | null> =>
  makeApiRequest('/drop-off-analysis/drop-off-percentage', {
    site_id: payload.site_id || -1,
    funnel_id: payload.funnel_id || -1,
    period: payload.period || 'last 7 days',
    device_type: payload.device_type || 'desktop',
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.kpi && { kpi: payload.kpi })
  })

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getRegionalMapData = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<ResponseRegionalMapData[] | null> =>
  makeApiRequest(
    '/regional-map/regional-map-data',
    {
      site_id: payload.site_id || -1,
      period: payload.period || 'last month',
      device_type: payload.device_type || 'desktop',
      ...(payload.location_type && { location_type: payload.location_type}),
      ...(payload.location && { location: payload.location }),
      ...(payload.user_segment && { user_segment: payload.user_segment }),
      ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    },
    signal
  )

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getPredictiveModeling = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<PredictiveModelingResponse | null> => {
  const { site_id = -1, ...filters } = payload
  return makeApiRequest(
    `/matomo/dropoff-ai/predict/nb_visits/${site_id}`,
    filters,
    signal
  )
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffPercentage = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<DropOffPercentageStep[] | null> =>
  makeApiRequest(
    '/drop-off-analysis/drop-off-percentage',
    {
      site_id: payload.site_id || -1,
      period: payload.period || 'last 7 days',
      device_type: payload.device_type || 'desktop',
      funnel_id: payload.funnel_id || -1,
      ...(payload.user_segment && { user_segment: payload.user_segment }),
      ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
      ...(payload.kpi && { kpi: payload.kpi })
    },
    signal
  )

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffOverTime = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<DropOffAnalysisResponse | null> =>
  makeApiRequest('/drop-off-analysis/drop-off-over-time', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last 7 days',
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.kpi && { kpi: payload.kpi })
  },
  signal
)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffAnalysisByTrafficType = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal

): Promise<ResponseDropOffByTrafficType | null> =>
  makeApiRequest('/drop-off-analysis/drop-off-by-traffic-type', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last month',
    device_type: payload.device_type || 'desktop',
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.kpi && { kpi: payload.kpi })
  }, signal)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getDropOffAnalysisByVisitorType = async (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  signal?: AbortSignal
): Promise<ResponseDropOffByVisitorType | null> =>
  makeApiRequest('/drop-off-analysis/drop-off-by-visitor-type', {
    site_id: payload.site_id || -1,
    period: payload.period || 'last 7 days',
    device_type: payload.device_type || 'desktop',
    ...(payload.user_segment && { user_segment: payload.user_segment }),
    ...(payload.traffic_source && { traffic_source: payload.traffic_source }),
    ...(payload.kpi && { kpi: payload.kpi })
  }, signal)

export const getUserBehaviourScrollDepth = async ({
  site_id = -1,
  period = 'last month',
  user_segment = '',
  location_type = '',
  locations = [],
  traffic_source = '',
  funnel_id = -1
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any): Promise<ResponseUserBehaviourScrollDepth | null> => {
  const payload = {
    site_id,
    period,
    ...(location_type && { location_type }),
    ...(funnel_id && { funnel_id }),
    ...(locations?.length > 0 && { locations }),
    ...(user_segment && { user_segment }),
    ...(traffic_source && { traffic_source })
  }
  // console.log('payload', payload)
  return makeApiRequest('/user-behaviours-analysis/scroll-depth', payload)
}

export const getUserBehaviourHoverEngagement = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  location_type = '',
  locations = [],
  user_segment = 'new',
  traffic_source = ''
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any, signal?: AbortSignal): Promise<ResponseUserBehaviourHoverEngagement | null> => {
  const payload = {
    site_id,
    period,
    device_type,
    ...(location_type && { location_type }),
    ...(locations?.length > 0 && { locations }),
    ...(user_segment && { user_segment }),
    ...(traffic_source && { traffic_source })
  }
  return makeApiRequest(
    '/user-behaviours-analysis/hover-engagement-data',
    payload,
    signal
  )
}

export const getUserBehaviourHeatmap = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  location_type = '',
  locations = [],
  user_segment = 'new',
  traffic_source = ''
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any): Promise<ResponseUserBehaviourHeatmap | null> => {
  const payload = {
    site_id,
    period,
    device_type,
    ...(location_type && { location_type }),
    ...(locations?.length > 0 && { locations }),
    ...(user_segment && { user_segment }),
    ...(traffic_source && { traffic_source })
  }
  return makeApiRequest(
    '/user-behaviours-analysis/most-clicked-elements',
    payload
  )
}

export const getUserBehaviourTimeOnPage = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = '',
  location_type = '',
  locations = [],
  user_segment = ''
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any): Promise<ResponseUserBehaviourTimeOnPage | null> => {
  const payload = {
    site_id,
    period,
    device_type,
    ...(location_type && { location_type }),
    ...(locations?.length > 0 && { locations }),
    ...(user_segment && { user_segment }),
    ...(traffic_source && { traffic_source })
  }
  return makeApiRequest('/user-behaviours-analysis/users-per-time', payload)
}

export const listAllAgencyFiles = async (
  agency_id: string,
  page_size: number,
  next_continuation_token: string | null
): Promise<AllFilesResponse | null> => 
  makeApiRequest('/image-generation/list-all-files', { agency_id, page_size,next_continuation_token })

  export const getRegionalMapTopFiveCountries = async ({
    site_id = -1,
    period = 'last 7 days',
    device_type = '',
    traffic_source = '',
    user_segment = ''
  }: RegionalMapTop5CountriesPayload): Promise<CountryRegionalMapData[]> => {
    try {
      const payload = {
        site_id,
        period,
        device_type,
        ...(traffic_source && { traffic_source }),
        ...(user_segment && { user_segment })
      }
      return makeApiRequest('/regional-map/top-five-countries', payload)

    } catch (error) {
      console.log(error)
      return []
    }
  }

  export const getHeatMap = async (
    idSite: string | number,
    idSiteHsr: string | number
  ): Promise<ResponseGetHeatMap | null> => {
    try {
      return makeApiRequest('/heatmap/get-heatmap', {
        site_id: idSite,
        id_site_hsr: idSiteHsr
      })

    } catch (error) {
      console.log(error)
      return null
    }
  }

  export const getRegionalMapCountriesIframe = async (
    site_id: string | number,
    period: string,
    date: string = 'today'
  ): Promise<ResponseGetCountriesIframe | null> => {
    try {

      return makeApiRequest('/regional-map/countries-iframe',  {
        site_id,
        period,
        date
      })

    } catch (error) {
      console.log(error)
      return null
    }
  }


  export const getPageImpactOnUserEngagement = async ({
    site_id = -1,
    period = 'last month',
    device_type = 'desktop',
    traffic_source = '',
    location_type = '',
    locations = [],
    user_segment = ''
  }: PageImpactOnUserEngagementPayload): Promise<ImpactOnUserEngagementResponse | null> => {
    try {
      return makeApiRequest('/speed-performance/user-engagement-impact', {
        site_id,
        period,
        device_type,
        traffic_source,
        location_type,
        locations,
        user_segment
      })

    } catch (error) {
      console.log(error)
      // return null
      throw error
    }
  }