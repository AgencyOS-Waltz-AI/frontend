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
import { getStripeCustomerId, setStripeCustomerId } from './queries'
import { IContactUsFormData } from '@/hooks/forms/useContactUsForm'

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

export interface LocationData {
  code: string
  name: string
}

type Countries = LocationData
type States = LocationData
type Cities = LocationData

export interface ResponseGetBillingInfo {
  status: string
  data: ResponseGetBillingInfoData
}

export interface ResponseCancelSubscription {
  status: string
  message: string
  subscription_id: 'string'
}

export interface ResponseSendContactUsData {
  message: string
}

export interface ResponseProvideSubscriptionCancellationReason {
  status: string
  message: string
}

export interface ResponseGetBillingInfoData {
  first_name: string
  last_name: string
  zip_code: string
  country: string
  state: string
  city: string
  street_address: string
  street_address_2: string
}

interface ResponseCreateStripeCustomer {
  customerId: string
}

interface ResponseGetUserPlan {
  status: string
  data:
    | ResponseGetUserPlanData
    | {
        has_subscription: boolean
      }
}

interface ResponseGetPlanUpdate {
  status: boolean
  message: string
  data: {
    subscription_id: string
    plan_type: string
    period: string
    current_period_end: string
  }
}

interface ResponseGetUserInovicesData {
  invoice_number: string
  date: string
  product_name: string
  amount: number
  pdf_url: string
}

interface ResponseGetUserInovicesPagination {
  current_page: number
  items_per_page: number
  total_pages: number
  has_more: boolean
}

interface ResponseGetUserInovices {
  status: string
  data: ResponseGetUserInovicesData[]
  pagination: ResponseGetUserInovicesPagination
}

export interface ResponseGetUserPlanData {
  plan: string
  price: number
  billing_frequency: string
  next_charge: string
  payment_method: {
    brand: string
    last4: string
    exp_month: number
    exp_year: number
  }
  status: string
  auto_renews: boolean
  cancel_at: string | number | null
  hasSubscription: boolean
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
  metric: string
  forecast_days: number
  date_range: string
  region: string
  period: string
  device_type: string
  traffic_source: string
  location_type: string
  locations: string[]
}

export interface ResponseRenewSubscription {
  status: string
  message: string
  subscription_id: string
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
  states: {
    [key: string]: {
      [pageName: string]: {
        'cumulative-data': CumulativeData
        'datewise-data': DatewiseData[]
      }
    }
  }
  cities: {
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

interface StripeSubscriptionResponse {
  url: string
  error?: string
}

interface Folder {
  folder_name: string
  path: string
}

interface FolderResponse {
  folders: Folder[]
  total_folders: number
}

export interface ListObjectsResponse {
  bucket_name: string
  folder_name: string
  path: string
  next_continuation_token?: string
  total_objects?: number
  total_pages?: number
  is_truncated?: boolean
  content: Array<{
    total_files: number
    files: Array<{
      name: string
      key: string
      url: string
      size: number
      last_modified: string
      type: string
      extension: string
      alt_text?: string
    }>
  }>
}

export interface AllFilesResponse {
  bucket_name: string
  folders: {
    folder_name: string
    path: string
  }[]
  content: {
    total_files: number
    files: {
      name: string
      key: string
      url: string
      size: number
      last_modified: string
      type: string
      extension: string
    }[]
  }[]
  total_folders: number
  total_objects: number
  next_continuation_token?: string | null
}

interface Tag {
  id: string
  name: string
  leadsCount: number
  createdAt: string
}

interface TagsResponse {
  tags: Tag[]
  total: number
  page: number
  total_pages: number
}

export const getAgencyUserTags = async (
  agencyUserId: string
): Promise<TagsResponse | null> => {
  try {
    const response = await api.get<TagsResponse>(
      `${process.env.NEXT_PUBLIC_MATOMO_API_URL}/email-campaign-tags/agency-user/${agencyUserId}`
    )
    return response.data
  } catch (error) {
    console.error('Error fetching tags:', error)
    return null
  }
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

export const createStripeCustomer = async (
  userId: string,
  userEmail: string
): Promise<ResponseCreateStripeCustomer | null> => {
  try {
    const response = await api.post<ResponseCreateStripeCustomer>(
      `/stripe/create-customer`,
      {
        user_id: userId,
        user_email: userEmail
      }
    )
    return response.data
  } catch (error) {
    // console.log('error creating stripe customer', error)
    throw new Error(`Error creating customer: ${error}`)
  }
}

export const updatePaymentDetails = async (
  userId: string,
  paymentMethodId: string
): Promise<ResponseCreateStripeCustomer | null> => {
  try {
    const response = await api.post<ResponseCreateStripeCustomer>(
      `/stripe/update-payment-details/${userId}`,
      {
        payment_method_id: paymentMethodId
      }
    )
    return response.data
  } catch (error) {
    console.error('Updating payment details error: ', error)
    throw new Error(`Updating payment details error: ${error}`)
  }
}

export const getUserPlan = async (userId: string) => {
  try {
    const response = await api.get<ResponseGetUserPlan>(
      `/stripe/plan/${userId}`
    )
    return response.data
  } catch (error) {
    throw new Error(`Getting user plan error: ${error}`)
  }
}

export const updateUserPlan = async (
  userId: string,
  planType: string,
  period: string
) => {
  try {
    const response = await api.get<ResponseGetPlanUpdate>(
      `/stripe/update-plan/${userId}`,
      {
        params: {
          plan_type: planType,
          period
        }
      }
    )
    return response.data
  } catch (error) {
    throw new Error(`Update plan error: ${error}`)
  }
}

export const getUserInvoices = async (
  userId: string,
  page: number = 1,
  limit: number = 10
) => {
  try {
    const response = await api.get<ResponseGetUserInovices>(
      `/stripe/invoices/${userId}`,
      {
        params: { page, limit }
      }
    )
    return response.data
  } catch (error) {
    throw new Error(`Getting user invoices error: ${error}`)
  }
}

export const getBillingInfo = async (
  userId: string,
  email: string
): Promise<ResponseGetBillingInfo | undefined | null> => {
  try {
    const getStripeCustomerIdResponse = await getStripeCustomerId()
    if (!getStripeCustomerIdResponse.success) {
      const stripeCustomerResponse = await createStripeCustomer(userId, email)

      if (!stripeCustomerResponse) {
        console.error("Couldn't create Stripe customer")
        return null
      }

      const { customerId } = stripeCustomerResponse
      const updateStripeCustomerIdResponse =
        await setStripeCustomerId(customerId)

      if (updateStripeCustomerIdResponse.success) {
        const response = await api.get<ResponseGetBillingInfo>(
          `/stripe/billing-info/${userId}`
        )
        return response.data
      } else {
        throw new Error(updateStripeCustomerIdResponse.error)
      }
    } else if (
      getStripeCustomerIdResponse.success &&
      getStripeCustomerIdResponse.stripeCustomerId
    ) {
      const response = await api.get<ResponseGetBillingInfo>(
        `/stripe/billing-info/${userId}`
      )
      return response.data
    } else {
      throw new Error(
        getStripeCustomerIdResponse?.error || 'Something went wrong'
      )
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error('Getting billing info error:', error)
  }
}

export const updateBillingInfo = async (
  userId: string,
  {
    first_name,
    last_name,
    zip_code,
    country,
    state,
    city,
    street_address,
    street_address_2
  }: ResponseGetBillingInfoData
): Promise<ResponseGetBillingInfo | null> => {
  try {
    const response = await api.post<ResponseGetBillingInfo>(
      `/stripe/update-billing-info/${userId}`,
      {
        first_name,
        last_name,
        zip_code,
        country,
        state,
        city,
        street_address,
        street_address_2
      }
    )
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error('Updating billing info error:', error)
  }
}

export const cancelSubscription = async (
  userId: string
): Promise<ResponseCancelSubscription | null> => {
  try {
    const response = await api.post<ResponseCancelSubscription>(
      `/stripe/cancel-subscription/${userId}`
    )
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error('Cancelling subscription error:', error)
  }
}

export const sendContactUsData = async (
  userId: string,
  data: IContactUsFormData
): Promise<ResponseSendContactUsData | null> => {
  try {
    const response = await api.post<ResponseSendContactUsData>(
      `/settings/contact-us-form`,
      {
        user_id: userId,
        email: data.email,
        first_name: data.firstName,
        last_name: data.lastName,
        phone_number: data.phoneNumber,
        company_name: data.companyName,
        number_of_employees: data.employees,
        country: data.country,
        role: data.roleInCompany
      }
    )
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error('Sending contact us data error:', error)
  }
}

export const provideSubscriptionCancellationReason = async (
  subscriptionId: string,
  reason: string
): Promise<ResponseProvideSubscriptionCancellationReason | null> => {
  try {
    const response = await api.put<ResponseCancelSubscription>(
      `/stripe/update-cancellation-reason/${subscriptionId}`,
      { reason }
    )
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    throw new Error('Updating cancellation reason error:', error)
  }
}

export const subscribeToPlan = async (
  planName: string,
  userId: string,
  agencyId: string,
  isComingFromGrapes: boolean
): Promise<StripeSubscriptionResponse> => {
  try {
    if (!planName || !userId || !agencyId) {
      throw new Error(
        'Missing required parameters: planName, userId, or agencyId'
      )
    }

    const normalizedPlanName = planName.toLowerCase()

    const baseUrl = '/stripe'
    const queryParams = new URLSearchParams({
      user_id: userId,
      agency_id: agencyId,
      isComingFromGrapes: String(isComingFromGrapes)
    })

    const endpoint =
      normalizedPlanName === 'promo'
        ? `${baseUrl}/promo-subscribe?${queryParams}`
        : `${baseUrl}/subscribe?${queryParams}&plan=${normalizedPlanName}`

    const response = await api.get(endpoint)
    return response.data
  } catch (error) {
    const errorResponse: StripeSubscriptionResponse = {
      url: '',
      error:
        error instanceof Error
          ? error.message
          : typeof error === 'object' && error !== null && 'response' in error
            ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (error.response as any)?.data?.error || 'Unknown API error'
            : 'Failed to subscribe to plan'
    }

    return errorResponse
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
    // console.log('matomo response ===>', response.data)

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
  period: string,
  date: string = 'today'
): Promise<ResponseGetCountriesIframe | null> => {
  try {
    // console.log('getRegionalMapCountriesIframe params:', {
    //   site_id,
    //   period,
    //   date
    // })
    const response = await api.post<ResponseGetCountriesIframe>(
      'regional-map/countries-iframe',
      {
        site_id,
        period,
        date
      }
    )
    // console.log('response', response.data)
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
    // console.log('get Heat map', response.data)
    return response.data
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    console.log(error)
    return null
  }
}

export const createHeatMap = async (
  idSite: string | number,
  name: string,
  url: string,
  pageId: string
): Promise<ResponseCreateHeatMap | null> => {
  try {
    const response = await api.post<ResponseCreateHeatMap>(
      'heatmap/create-heatmap',
      {
        site_id: idSite,
        name,
        url,
        page_id: pageId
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
  type = 'section'
}: ClickStreamVisitDetailsPayload): Promise<ResponseClickStreams | null> => {
  try {
    // const payload = {
    //   site_id,
    //   period,
    //   date,
    //   filter_limit,
    //   expanded,
    //   type
    // }
    // console.log('getClickStreamVisitDetails payload:', payload)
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
    // console.log('getClickStreamVisitDetails payload:', response.data)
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
    // console.log(
    //   {
    //     site_id,
    //     period,
    //     device_type,
    //     traffic_source,
    //     location_type,
    //     locations
    //   },
    //   'speed_performance',
    //   response?.data
    // )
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
    // return null
    throw error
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
    // console.log('getRegionalMapData payload', {
    //   site_id,
    //   period,
    //   device_type,
    //   location_type,
    //   location,
    //   user_segment,
    //   traffic_source
    // })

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
    // console.log('response', response)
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
    // console.log('Predictive Modeling Request Payload:', {
    //   site_id,
    //   filters
    // })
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
    // console.log('predictivess modelling response', response.data)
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
  user_segment = '',
  location_type = '',
  locations = [],
  traffic_source = '',
  funnel_id = -1
}: ScrollDepthPayload): Promise<ResponseUserBehaviourScrollDepth | null> => {
  try {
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
    const response = await api.post<ResponseUserBehaviourScrollDepth>(
      '/user-behaviours-analysis/scroll-depth',
      payload
    )
    // console.log('response.data', response.data)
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
  user_segment = ''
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
  funnel_id = -1,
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
      ...(funnel_id && { funnel_id: funnel_id }),
      ...(user_segment && { user_segment }),
      ...(traffic_source && { traffic_source }),
      ...(kpi && { kpi })
    }
    // console.log('payload in drop off percent', payload)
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

export const getAllCountries = async (): Promise<Countries[] | null> => {
  try {
    const response = await api.get<Countries[]>(`/filter/countries`)
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getAllStates = async (): Promise<States[] | null> => {
  try {
    const response = await api.get<States[]>(`/filter/states`)
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const getAllCities = async (): Promise<Cities[] | null> => {
  try {
    const response = await api.get<Cities[]>(`/filter/cities`)
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}

export const createAgencyFolder = async (agency_id: string): Promise<void> => {
  try {
    await api.post('/image-generation/create-agency-folder', {
      agency_id
    })
  } catch (error) {
    console.error('Error creating agency folder:', error)
    throw error
  }
}

export const createFolderInS3 = async (
  agency_id: string,
  folder_name: string
): Promise<void> => {
  // console.log('agency_id createFolderInS3', agency_id)
  try {
    await api.post('/image-generation/create-folder-in-s3', {
      agency_id,
      folder_name
    })
  } catch (error) {
    console.error('Error creating folder in S3:', error)
    throw error
  }
}

export const listAgencyFolders = async (
  agency_id: string
): Promise<FolderResponse | null> => {
  try {
    const response = await api.post<FolderResponse>(
      '/image-generation/list-folders',
      {
        agency_id
      }
    )
    return response.data
  } catch (error) {
    console.error('Error listing folders:', error)
    return null
  }
}

export const getUserUsage = async () => {
  try {
    const response = await api.get('/api/my-usage')
    return response.data
  } catch (error) {
    console.error('Error fetching user usage:', error)
    return null
  }
}

// lib/api/provisionDomain.ts

interface ProvisionDomainPayload {
  agency_id: string
  agency_user_id: string
  subdomain: string
  selector?: string
}

interface ProvisionDomainResponse {
  // Adjust based on actual response shape
  success: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any
  message?: string
}

export const provisionDomain = async (
  payload: ProvisionDomainPayload
): Promise<ProvisionDomainResponse | null> => {
  try {
    const response = await api.post<ProvisionDomainResponse>(
      `/provisioning/domains`,
      payload,
      {
        headers: {
          accept: 'application/json',
          'Content-Type': 'application/json'
        }
      }
    )
    return response.data
  } catch (error) {
    console.error('Error provisioning domain:', error)
    return null
  }
}

export const renewSubscription = async (
  userId: string
): Promise<ResponseRenewSubscription | null> => {
  try {
    const response = await api.post<ResponseRenewSubscription>(
      `/stripe/renew-subscription/${userId}`
    )
    return response.data
  } catch (error) {
    console.error('Error renewing subscription:', error)
    throw error
  }
}
