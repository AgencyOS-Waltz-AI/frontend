'use server'
import {
  type DatewiseData,
  type CumulativeData,
  ClickStreamDimension,
  Graph,
  device_type,
  ImpactOnUserEngagementCumulativeData,
  DropOffAnalysisResponse
} from '@/context/analytics-context/types'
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

interface ClickStreamVisitDetailsPayload {
  site_id: number
  period: string
  date: string
  filter_limit: number
  expanded: boolean | number
  type: string
}

interface PageSpeedPerformancepayload {
  site_id: number
  period: string
  device_type: string
  traffic_source?: string
  location_type: string
  locations: string[]
  user_segment?: string
}

interface RegionalMapPayload {
  site_id: number
  period: string
  device_type: string
  user_segment: string
  traffic_source: string
  location_type: string
  location: string
}
interface PageImpactOnUserEngagementPayload {
  site_id: number
  period: string
  device_type: string
  traffic_source: string
  location_type: string
  locations: string[]
  user_segment?: string
}

type RegionalMapTop5CountriesPayload = Omit<
  RegionalMapPayload,
  'location' | 'location_type'
>

export interface ResponseDropDownAnalysis {
  label: string
  step_proceeded_rate: string
  step_exited_rate: string
}

export interface ResponseUserBehaviourHoverEngagement {
  nb_of_users: number
  avg_duration_on_page: number
  nb_of_actions: number
}

export interface ResponseUserBehaviourHeatmap {
  elements: {
    name: string
    percentage: string
  }[]
}

export type ResponseUserBehaviourTimeOnPage = Array<Record<string, string>>

export interface PredictedData {
  date: string
  value: number
  lower_bound: number
  upper_bound: number
}

export interface PredictiveModelingPayload {
  site_id: number
  kpi: string
  forecast_days: number
  date_range: string
  region: string
  period: string
  device_type: string
  traffic_source: string
  location_type: string
  locations: string[]
}

type PageUserEngagementImpactPayload = PageSpeedPerformancepayload

type UserBehaviourAnalysispayload = PageSpeedPerformancepayload

type UserBehaviourHoverEngagementPayload = PageSpeedPerformancepayload & {
  traffic_source?: string
}
type UserBehaviourTimeOnPagePayload = PageSpeedPerformancepayload & {
  traffic_source?: string
}

interface DropOffAnalysisPayload {
  site_id: number
  funnel_id?: number
  period: string
  device_type: string
  traffic_source: string
  user_segment: string
  kpi: string
}

interface saveFormPayload {
  formData: {
    [key: string]: string | number
  }
  landingPageId: string
  pageId: string
  sectionId: string
  typeOf: string
  userEmail: string
}

export interface ResponseGetHeatMap {
  heatmapViewUrl: string
}

export interface ResponseGetCountriesIframe {
  iframe_url: string
}

export interface ResponseSpeedPerformance {
  countries: {
    [key: string]: {
      [pageName: string]: {
        'cumulative-data': CumulativeData
        'datewise-data': DatewiseData[]
      }
    }
  }
}

export interface ResponseImpactOnUserEngagement {
  countries: {
    [key: string]: {
      [pageName: string]: {
        data: Graph[]
      }
    }
  }
}

export interface ResponseClickStreams {
  'click-stream': {
    label: string
    'click-dimension': ClickStreamDimension[]
    'click-count': number
  }[]
  'top-click-areas': {
    label: string
    type: string
    total_clicks: number
  }[]
}

export interface ResponseUserBehaviourAnalysis {
  [key: string]: string
}

export type CountryRegionalMapData = {
  country: string
  nb_of_users: number
  traffic_percentage: number
}

interface Goal {
  nb_conversions: number
  nb_visits_converted: number
  revenue: number
}

export interface ResponseRegionalMapData {
  label: string // Country name
  nb_visits: number // Number of visits
  nb_actions: number // Number of actions
  max_actions: number // Maximum actions in a single visit
  sum_visit_length: number // Total visit length in seconds
  bounce_count: number // Number of bounces
  nb_visits_converted: number // Number of visits that converted
  goals: Record<string, Goal> // Goals data, keyed by goal ID
  nb_conversions: number // Total number of conversions
  revenue: number // Total revenue
  sum_daily_nb_users: number // Total number of daily unique users
  code: string // Country code
  logo: string // URL to the country flag/logo
  segment: string // Segment information (e.g., filter condition)
  logoHeight: number
  number_of_unique_visitors: number
}

interface ScrollDepthPayload {
  site_id?: number
  period?: string
  device_type?: string
  user_segment?: string
  funnel_id?: number
  location_type?: string
  locations?: string[]
  traffic_source?: string
}

interface DailyScrollData {
  date: string
  day: string
  scroll_depth: number
  scroll_percentage: string
}

interface DeviceData {
  data: DailyScrollData[]
}

interface ScrollDepthResponse {
  cumulative_data: {
    [key in device_type]?: string
  }
  daily_data: {
    [key in device_type]?: DeviceData
  }
}

// For when device_type is in payload (single device)
export interface ResponseUserBehaviourScrollDepthSingle
  extends ScrollDepthResponse {
  cumulative_data: {
    [key in device_type]?: string
  }
  daily_data: {
    [key in device_type]?: DeviceData
  }
}

// For when device_type is not in payload (all devices)
export interface ResponseUserBehaviourScrollDepthAll
  extends ScrollDepthResponse {
  cumulative_data: {
    desktop: string
    tablet: string
    mobile: string
  }
  daily_data: {
    desktop: DeviceData
    tablet: DeviceData
    mobile: DeviceData
  }
}

// Union type for both responses
export type ResponseUserBehaviourScrollDepth =
  | ResponseUserBehaviourScrollDepthSingle
  | ResponseUserBehaviourScrollDepthAll

const handleApiError = (error: unknown): ApiResponse => {
  console.error('API Error:', error)
  return { detail: [] }
}

export interface TrafficSourceData {
  exit_rate: string
  exit_count: number
}

export interface TrafficSource {
  traffic_type: 'direct' | 'website' | 'search' | 'social' | 'campaign'
  data: TrafficSourceData
}

export interface ResponseDropOffByTrafficType {
  traffic_sources: TrafficSource[]
  total_exit_count: number
}

interface DropOffAnalysisByTrafficTypePayload {
  site_id?: number
  period?: string
  device_type?: string
}

export type VisitorType = 'new' | 'returning' | 'returningCustomer'

export interface VisitorTypeData {
  exit_rate: string
  exit_count: number
}

export interface VisitorTypeSource {
  visitor_type: VisitorType
  data: VisitorTypeData
}

export interface ResponseDropOffByVisitorType {
  visitor_types: VisitorTypeSource[]
  total_exit_count: number
}

interface DropOffAnalysisByVisitorTypePayload {
  site_id?: number
  period?: string
  device_type?: string
}

interface DropOffPercentagePayload {
  site_id: number
  funnel_id: number
  period: string
  device_type: string
  traffic_source: string
  user_segment: string
  kpi: string
}

interface DropOffPercentageStep {
  label: string
  step_proceeded_rate: string
  step_exited_rate: string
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
    const response = await api.post<CountryRegionalMapData[]>(
      'regional-map/top-five-countries',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return []
  }
}

export const getRegionalMapCountriesIframe = async (
  site_id: string | number,
  period: string = 'year',
  date: string = 'today'
): Promise<ResponseGetCountriesIframe | null> => {
  try {
    const response = await api.post<ResponseGetCountriesIframe>(
      'regional-map/countries-iframe',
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

export const getClickStreamVisitDetails = async ({
  date = 'today',
  expanded = 1,
  filter_limit = -1,
  period = 'last month',
  site_id = -1,
  type = 'page'
}: ClickStreamVisitDetailsPayload): Promise<ResponseClickStreams | null> => {
  try {
    const response = await api.post<ResponseClickStreams>(
      '/clickstream/visit-details',
      {
        site_id,
        period,
        date,
        filter_limit,
        expanded,
        type
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getPageSpeedPerformance = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = '',
  location_type = '',
  locations = []
}: PageSpeedPerformancepayload): Promise<ResponseSpeedPerformance | null> => {
  try {
    const response = await api.post<ResponseSpeedPerformance>(
      '/speed-performance/page-performance',
      {
        site_id,
        period,
        device_type,
        traffic_source,
        location_type,
        locations
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

interface ImpactOnUserEngagementResponse {
  countries: {
    world_wide: {
      [key: string]: {
        label: string
        cumulative_data: ImpactOnUserEngagementCumulativeData
        graph: Graph[]
      }
    }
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
    const response = await api.post<ImpactOnUserEngagementResponse>(
      '/speed-performance/user-engagement-impact',
      {
        site_id,
        period,
        device_type,
        traffic_source,
        location_type,
        locations,
        user_segment
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getPageUserEngagementImpact = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = '',
  location_type = '',
  locations = [],
  user_segment = ''
}: PageUserEngagementImpactPayload): Promise<
  ResponseUserBehaviourAnalysis[]
> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }
    const response = await api.post<ResponseUserBehaviourAnalysis[]>(
      '/user-behaviours-analysis/users-per-time',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return []
  }
}

export const getUserBehaviourAnalysis = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = '',
  location_type = '',
  locations = [],
  user_segment = ''
}: UserBehaviourAnalysispayload): Promise<
  ResponseUserBehaviourAnalysis[] | null
> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }
    const response = await api.post<ResponseUserBehaviourAnalysis[]>(
      '/user-behaviours-analysis/users-per-time',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getDropOffAnalysis = async ({
  site_id = -1,
  funnel_id = -1,
  period = 'last 7 days',
  device_type = 'desktop',
  traffic_source = '',
  user_segment = '',
  kpi = ''
}: DropOffAnalysisPayload): Promise<ResponseDropDownAnalysis[] | null> => {
  try {
    const payload = {
      site_id,
      funnel_id,
      period,
      device_type,
      ...(traffic_source && { traffic_source }),
      ...(user_segment && { user_segment }),
      ...(kpi && { kpi })
    }
    const response = await api.post<ResponseDropDownAnalysis[]>(
      '/drop-off-analysis/drop-off-percentage',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getRegionalMapData = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  location_type = '',
  location = '',
  user_segment = 'new',
  traffic_source = 'direct'
}: RegionalMapPayload): Promise<ResponseRegionalMapData[] | null> => {
  try {
    console.log('getRegionalMapData payload', {
      site_id,
      period,
      device_type,
      location_type,
      location,
      user_segment,
      traffic_source
    })

    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type ? { location_type } : { location_type: 'worldwide' }),
      ...(location && { location }),
      ...(user_segment ? { user_segment } : { user_segment: 'new' }),
      ...(traffic_source ? { traffic_source } : { traffic_source: 'direct' })
    }
    const response = await api.post<ResponseRegionalMapData[]>(
      '/regional-map/regional-map-data',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

interface Prediction {
  date: string
  value: number
}

interface RegionalPrediction {
  region: string
  predictions: Prediction[]
}

export type ResponsePredictiveModeling = RegionalPrediction[]

export interface PredictiveModelingResponse {
  historical_data: HistoricalDataPoint[]
  predicted_data: PredictedDataPoint[]
}

export interface HistoricalDataPoint {
  date: string
  value: number
}

export interface PredictedDataPoint {
  date: string
  value: number
}

export const getPredictiveModeling = async ({
  site_id = -1,
  // kpi = 'nb_visits',
  // forecast_days = 30,
  // date_range = 30,
  // region = '',
  // period = 'last month',
  // device_type = 'desktop',
  // traffic_source = 'direct',
  // location_type = '',
  // locations = []
  ...filters
}: PredictiveModelingPayload): Promise<PredictiveModelingResponse | null> => {
  try {
    const response = await api.post<PredictiveModelingResponse>(
      `/matomo/dropoff-ai/predict/nb_visits/${site_id}`,
      filters
      // {
      //   site_id,
      //   kpi,
      //   forecast_days,
      //   date_range,
      //   region,
      //   period,
      //   device_type,
      //   traffic_source,
      //   location_type,
      //   locations
      // }
    )

    // if (response.data && response.data.regional_data) {
    //   return response.data.regional_data
    // }

    // return null
    return response.data
  } catch (error) {
    console.error(error)
    // Return null structure matching the interface
    return null
  }
}
export const getUserBehaviourScrollDepth = async ({
  site_id = -1,
  period = 'last month',
  user_segment = 'new',
  location_type = '',
  locations = [],
  traffic_source = ''
}: ScrollDepthPayload): Promise<ResponseUserBehaviourScrollDepth | null> => {
  try {
    const payload = {
      site_id,
      period,
      funnel_id: 346,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }
    const response = await api.post<ResponseUserBehaviourScrollDepth>(
      '/user-behaviours-analysis/scroll-depth',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getUserBehaviourHoverEngagement = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  location_type = '',
  locations = [],
  user_segment = 'new',
  traffic_source = ''
}: UserBehaviourHoverEngagementPayload): Promise<ResponseUserBehaviourHoverEngagement | null> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }

    const response = await api.post<ResponseUserBehaviourHoverEngagement>(
      '/user-behaviours-analysis/hover-engagement-data',
      payload
    )
    return response.data
  } catch (error) {
    console.error('Error fetching hover engagement data:', error)
    return {
      nb_of_users: 0,
      avg_duration_on_page: 0,
      nb_of_actions: 0
    }
  }
}

export const getUserBehaviourHeatmap = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  location_type = '',
  locations = [],
  user_segment = 'new',
  traffic_source = ''
}: UserBehaviourAnalysispayload): Promise<ResponseUserBehaviourHeatmap | null> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }

    const response = await api.post<ResponseUserBehaviourHeatmap>(
      '/user-behaviours-analysis/most-clicked-elements',
      payload
    )
    return response.data
  } catch (error) {
    console.error('Error fetching most clicked elements data:', error)
    return null
  }
}
export const getUserBehaviourTimeOnPage = async ({
  site_id = -1,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = '',
  location_type = '',
  locations = [],
  user_segment = 'new'
}: UserBehaviourTimeOnPagePayload): Promise<ResponseUserBehaviourTimeOnPage | null> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(location_type && { location_type }),
      ...(locations?.length > 0 && { locations }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source })
    }

    const response = await api.post<ResponseUserBehaviourTimeOnPage>(
      '/user-behaviours-analysis/users-per-time',
      payload
    )
    return response.data
  } catch (error) {
    console.error(error)
    return null
  }
}

export const getDropOffAnalysisByTrafficType = async ({
  site_id = 267,
  period = 'last month',
  device_type = 'desktop'
}: DropOffAnalysisByTrafficTypePayload): Promise<ResponseDropOffByTrafficType | null> => {
  try {
    const payload = {
      site_id,
      period,
      device_type
    }
    const response = await api.post<ResponseDropOffByTrafficType>(
      '/drop-off-analysis/drop-off-by-traffic-type',
      payload
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getDropOffAnalysisByVisitorType = async ({
  site_id = 267,
  period = 'last 7 days',
  device_type = 'desktop'
}: DropOffAnalysisByVisitorTypePayload): Promise<ResponseDropOffByVisitorType | null> => {
  try {
    const response = await api.post<ResponseDropOffByVisitorType>(
      '/drop-off-analysis/drop-off-by-visitor-type',
      {
        site_id,
        period,
        device_type
      }
    )
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getDropOffOverTime = async ({
  site_id = 267,
  period = 'last 7 days',
  traffic_source = 'direct',
  user_segment = 'new',
  kpi = 'Traffic'
}: DropOffAnalysisPayload): Promise<DropOffAnalysisResponse | null> => {
  try {
    const payload = {
      site_id,
      period,
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source }),
      ...(kpi && { kpi })
    }
    const response = await api.post<DropOffAnalysisResponse>(
      '/drop-off-analysis/drop-off-over-time',
      payload
    )
    return response.data
  } catch (error) {
    console.error(error)
    return null
  }
}

export const getDropOffPercentage = async ({
  site_id = 267,
  funnel_id = 346,
  period = 'last month',
  device_type = 'desktop',
  traffic_source = 'direct',
  user_segment = 'new',
  kpi = 'Traffic'
}: DropOffPercentagePayload): Promise<DropOffPercentageStep[] | null> => {
  try {
    const payload = {
      site_id,
      period,
      device_type,
      ...(funnel_id && { funnel_id: funnel_id || 346 }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source }),
      ...(kpi && { kpi })
    }
    const response = await api.post<DropOffPercentageStep[]>(
      'drop-off-analysis/drop-off-percentage',
      payload
    )
    return response.data
  } catch (error) {
    console.error('Error fetching drop-off percentage:', error)
    return null
  }
}

export const SaveFormData = async (payload: saveFormPayload) => {
  try {
    await api.post('form/submit', {
      ...payload
    })
  } catch (error) {
    console.log(error)
  }
}
