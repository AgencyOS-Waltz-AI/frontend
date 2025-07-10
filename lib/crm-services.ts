'use client'

import {
  getAgencyUser,
  getCurrentAccessToken,
  getUserData
} from '@/app/(main)/agency/(auth)/helper'
import { ColumnMapping, TemplateType } from '@/context/crm-context/types'
import { EmailCampaignData } from '@/utils/interfaces'
import { handleApiError } from '@/utils/utils'
import axios from 'axios'
import { getAxiosApiClientByUser } from './axiosInstance'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MATOMO_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': true
  },
  timeout: 300000,
  withCredentials: true
})

api.interceptors.request.use(async config => {
  try {
    const token = await getCurrentAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  } catch (error) {
    console.error('Error setting Matomo API token:', error)
  }

  return config
})

// const showToast = (message: string, isSuccess: true | false) => {
//   // Create a toast container
//   const toast = document.createElement('div')
//   toast.textContent = message
//   toast.style.position = 'fixed'
//   toast.style.bottom = '20px'
//   toast.style.right = '20px'
//   toast.style.padding = '10px 20px'
//   toast.style.color = '#fff'
//   toast.style.borderRadius = '5px'
//   toast.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.3)'
//   toast.style.zIndex = '9999'
//   toast.style.backgroundColor = isSuccess ? '#4CAF50' : '#f44336' // Green for success, red for error
//   toast.style.fontSize = '14px'
//   toast.style.backgroundColor = '#fef2f2'
//   toast.style.borderLeft = '4px solid #fecaca'
//   toast.style.color = '#b91c1c'

//   // Append to body
//   document.body.appendChild(toast)

//   // Remove toast after 2 seconds
//   setTimeout(() => {
//     toast.remove()
//   }, 3000)
// }

const showToast = (message: string, isSuccess: true | false) => {
  // Create a toast container
  const toast = document.createElement('div')
  toast.style.position = 'fixed'
  toast.style.bottom = '20px'
  toast.style.right = '20px'
  toast.style.padding = '16px 20px'
  toast.style.borderRadius = '8px'
  toast.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)'
  toast.style.zIndex = '9999'
  toast.style.display = 'flex'
  toast.style.alignItems = 'center'
  toast.style.gap = '12px'
  toast.style.width = 'auto'
  toast.style.maxWidth = '450px'
  toast.style.backgroundColor = '#ffffff'
  toast.style.borderLeft = isSuccess ? '4px solid #10b981' : '4px solid #ef4444'

  const icon = document.createElement('div')
  icon.style.width = '24px'
  icon.style.height = '24px'
  icon.style.borderRadius = '50%'
  icon.style.display = 'flex'
  icon.style.alignItems = 'center'
  icon.style.justifyContent = 'center'
  icon.style.backgroundColor = isSuccess ? '#10b981' : '#ef4444'

  if (isSuccess) {
    icon.innerHTML =
      '<svg fill="white" viewBox="0 0 24 24" width="16" height="16"><path d="M9.86 18a1 1 0 0 1-.73-.32l-4.86-5.17a1 1 0 1 1 1.46-1.37l4.12 4.39 8.41-9.2a1 1 0 1 1 1.48 1.34l-9.14 10a1 1 0 0 1-.73.33z"></path></svg>'
  } else {
    icon.innerHTML =
      '<svg fill="white" viewBox="0 0 24 24" width="16" height="16"><path d="M13.41 12l4.3-4.29a1 1 0 1 0-1.42-1.42L12 10.59l-4.29-4.3a1 1 0 0 0-1.42 1.42l4.3 4.29-4.3 4.29a1 1 0 0 0 0 1.42 1 1 0 0 0 1.42 0l4.29-4.3 4.29 4.3a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42z"></path></svg>'
  }

  const content = document.createElement('div')
  content.style.flex = '1'

  const messageElem = document.createElement('div')
  messageElem.textContent = message
  messageElem.style.fontWeight = '500'
  messageElem.style.color = '#111827'
  messageElem.style.fontSize = '14px'

  const closeBtn = document.createElement('button')
  closeBtn.innerHTML = '&times;'
  closeBtn.style.backgroundColor = 'transparent'
  closeBtn.style.border = 'none'
  closeBtn.style.color = '#6b7280'
  closeBtn.style.fontSize = '18px'
  closeBtn.style.cursor = 'pointer'
  closeBtn.style.marginLeft = '8px'
  closeBtn.addEventListener('click', () => toast.remove())

  content.appendChild(messageElem)
  toast.appendChild(icon)
  toast.appendChild(content)
  toast.appendChild(closeBtn)

  document.body.appendChild(toast)

  setTimeout(() => {
    toast.remove()
  }, 3000)
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const filterCache = new Map<string, { data: any; expiry: number }>()
const filterCacheTime = 1000 * 60 * 2 // 2 minutes

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const makeApiRequest = async (
  endpoint: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  payload: any,
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  customHeaders?: Record<string, string>
) => {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...customHeaders
    }
  }

  try {
    let response

    switch (method) {
      case 'get':
        response = await api.get(endpoint, { ...config, params: payload }) // Queries go in params
        break
      case 'post':
        response = await api.post(endpoint, payload, config)
        break
      case 'put':
        response = await api.put(endpoint, payload, config)
        break
      case 'patch':
        response = await api.patch(endpoint, payload, config)
        break
      case 'delete':
        response = await api.delete(endpoint, { ...config, data: payload }) // DELETE may need `data`
        break
      default:
        throw new Error(`Unsupported method: ${method}`)
    }

    return response.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error fetching data: ${error.message}`)
    showToast(
      error?.response?.data?.detail?.message
        ? error?.response?.data?.detail?.message
        : error?.response?.data?.detail || error.message,
      false
    )
    return null
  }
}

export const getFormLeads = async ({
  agency_user_id,
  page,
  items_per_page,
  sort_by,
  sort_order,
  tags,
  export: exportData,
  filter_field,
  filter_type,
  search,
  start_date,
  end_date
}: {
  agency_user_id: number | string
  page?: number
  items_per_page?: number
  sort_by?: string
  sort_order?: string
  tags?: string[]
  export?: boolean
  filter_field?: string[]
  filter_type?: string
  search?: string[]
  start_date?: string
  end_date?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  // Create query params dynamically
  const params = new URLSearchParams()

  if (page !== undefined) params.append('page', String(page))
  if (items_per_page !== undefined)
    params.append('items_per_page', String(items_per_page))
  // if (search !== undefined) params.append('search', search)
  if (sort_by) params.append('sort_by', sort_by)
  if (sort_order) params.append('sort_order', sort_order)
  if (exportData !== undefined)
    params.append('export', exportData ? 'true' : 'false')
  if (tags && tags.length > 0) params.append('tags', tags.join(','))
  if (filter_field && filter_field.length > 0) {
    filter_field.forEach(field => params.append('filter_field', field))
  }

  if (filter_type) params.append('filter_type', filter_type)

  if (search && search.length > 0) {
    search.forEach(term => params.append('search', term))
  }

  if (start_date) params.append('start_date', start_date)
  if (end_date) params.append('end_date', end_date)

  const queryString = params.toString() ? `?${params.toString()}` : ''

  const response = await makeApiRequest(
    `/form/leads/${agency_user_id}${queryString}`,
    {},
    'get'
  )

  return response
}

export const getEmailCampaignTemplates = async ({
  agency_user_id,
  page,
  items_per_page,
  search,
  sort_by,
  sort_order,
  template_type,
  tags
}: {
  agency_user_id: number | string // Required
  page?: number
  items_per_page?: number
  search?: string
  sort_by?: string
  sort_order?: string
  template_type: string
  tags?: string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  // Create query params dynamically
  const params = new URLSearchParams()

  if (page !== undefined) params.append('page', String(page))
  if (items_per_page !== undefined)
    params.append('items_per_page', String(items_per_page))
  if (search) {
    params.append('search', search)
    params.append('filter_field', 'name')
    params.append('filter_type', 'contains')
  }
  if (sort_by) params.append('sort_by', sort_by)
  if (sort_order) params.append('sort_order', sort_order)
  if (template_type !== 'all') params.append('template_type', template_type)
  if (tags && tags.length > 0) params.append('tags', tags.join(','))

  const queryString = params.toString() ? `&${params.toString()}` : ''
  // console.log(queryString,'queryString',params)
  return makeApiRequest(
    `/campaign-and-template/email-templates?agency_user_id=${agency_user_id}${queryString}`,
    {},
    'get'
  )
}

export const getSingleEmailCampaignTemplates = async ({
  id
}: {
  id: number | string // Required
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  return makeApiRequest(
    `/campaign-and-template/email-template/${id}`,
    {},
    'get'
  )
}

export const getEmailCampaigns = async ({
  agency_user_id,
  page,
  items_per_page,
  search,
  sort_by,
  sort_order,
  tags,
  filter_field,
  filter_type,
  start_date,
  end_date
}: {
  agency_user_id: number | string // Required
  page?: number
  items_per_page?: number
  sort_by?: string
  sort_order?: string
  tags?: string[]
  filter_field?: string[]
  filter_type?: string
  start_date?: string
  end_date?: string
  search?: string[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  // Create query params dynamically
  const params = new URLSearchParams()

  if (page !== undefined) params.append('page', String(page))
  if (items_per_page !== undefined)
    params.append('items_per_page', String(items_per_page))
  if (sort_by) params.append('sort_by', sort_by)
  if (sort_order) params.append('sort_order', sort_order)
  if (tags && tags.length > 0) params.append('tags', tags.join(','))
  if (agency_user_id) params.append('agency_user_id', String(agency_user_id))
  if (filter_field && filter_field.length > 0) {
    filter_field.forEach(field => params.append('filter_field', field))
  }

  if (filter_type) params.append('filter_type', filter_type)

  if (search && search?.length > 0) {
    search?.forEach(term => params.append('search', term))
  }

  if (start_date) params.append('start_date', start_date)
  if (end_date) params.append('end_date', end_date)

  const queryString = params.toString() ? `?${params.toString()}` : ''
  return makeApiRequest(
    `/campaign-and-template/email-campaigns${queryString}`,
    {},
    'get'
  )
}

interface TemplatePayload {
  agencyUserId: string
  name?: string
  subject?: string
  variables?: Record<string, unknown>
  content?: string | Record<string, unknown>
  type?: TemplateType
}

interface UpdateTemplatePayload {
  agencyUserId: string
  name?: string
  subject?: string
  variables?: Record<string, unknown>
  content?: string | Record<string, unknown>
  type?: TemplateType
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createTemplate = async (
  formData: TemplatePayload
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    return await makeApiRequest(
      '/campaign-and-template/create-template',
      formData,
      'post'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateTemplate = async (
  id: string | number,
  formData: UpdateTemplatePayload
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    return await makeApiRequest(
      `/campaign-and-template/email-template/${id}`,
      formData,
      'put'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createCampaignForm = async (
  formData: EmailCampaignData
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    return await makeApiRequest(
      '/campaign-and-template/create-campaign',
      formData,
      'post'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sendBulkEmails = async (data: any): Promise<any | null> => {
  try {
    return await makeApiRequest(
      '/campaign-and-template/send-bulk-email',
      data,
      'post'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

interface SendSingleEmail {
  senderEmail: string
  senderName: string
  subject: string
  toEmail: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variables?: Record<string, any>
  content: {
    html: string
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sendSingleEmails = async (
  data: SendSingleEmail
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    return await makeApiRequest(
      '/campaign-and-template/send-single-email',
      data,
      'post'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

interface LeadPayload {
  agencyUserId: string
  formData?: LeadFormData
  formName?: string
  landingPageId?: string
  sectionId?: string
  tagName?: string
  typeOf?: string
  userEmail?: string
}

interface LeadFormData {
  firstName?: string
  lastName?: string
  phoneNumber?: string
  email?: string
  city?: string
  companyName?: string
  country?: string
  state?: string
  streetAddress?: string
  zip?: string
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const createLeadForm = async (
  formData: LeadPayload
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    filterCache.clear()
    return await makeApiRequest('/form/submit', formData, 'post')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

export const createLeadFormBulk = async (
  formData: FormData
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    filterCache.clear()
    return await makeApiRequest('/form/submit/bulk', formData, 'post', {
      'Content-Type': ''
    })
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

export const getAgencyTagsList = async ({
  agency_user_id,
  page,
  items_per_page
}: {
  agency_user_id: number | string // Required
  page?: number // Optional
  items_per_page?: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  return makeApiRequest(
    `/email-campaign-tags/agency-user/${agency_user_id}?page=${page}&items_per_page=${items_per_page}`,
    {},
    'get'
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateEmailCampaign = async (
  {
    campaign_id,
    formData
  }: {
    campaign_id: number | string | undefined
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    formData: any
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any | null> => {
  try {
    return await makeApiRequest(
      `/campaign-and-template/email-campaign/${campaign_id}`,
      formData,
      'put'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

export const getSingleEmailCampaign = async ({
  campaign_id
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: {
  campaign_id: number | string
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  try {
    return await makeApiRequest(
      `/campaign-and-template/email-campaign/${campaign_id}`,
      {},
      'get'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

export const getSingleEmailCampaignStats = async ({
  filter_field,
  filter_type,
  search,
  start_date,
  end_date,
  campaign_id
}: {
  filter_field?: string[]
  filter_type?: string
  search?: string[]
  start_date?: string
  end_date?: string
  campaign_id: string | number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  // Create query params dynamically
  const params = new URLSearchParams()

  // console.log(filter_field, filter_type, search, start_date, end_date)

  // Append multiple filter fields separately
  if (filter_field && filter_field.length > 0) {
    filter_field.forEach(field => params.append('filter_field', field)) // ✅ Changed to separate params
  }

  if (filter_type) params.append('filter_type', filter_type)

  if (search && search.length > 0) {
    search.forEach(term => params.append('search', term)) // ✅ Supports multiple search terms
  }

  if (start_date) params.append('start_date', start_date)
  if (end_date) params.append('end_date', end_date)

  const queryString = params.toString() ? `?${params.toString()}` : ''

  return makeApiRequest(
    `/campaign-and-template/campaign-stats/${campaign_id}${queryString}`,
    {},
    'get'
  )
}
export const getFormLeadsStats = async ({
  agency_user_id,
  filter_field,
  filter_type,
  search,
  start_date,
  end_date
}: {
  agency_user_id: string // Required
  filter_field?: string[]
  filter_type?: string
  search?: string[]
  start_date?: string
  end_date?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  // Create query params dynamically
  const params = new URLSearchParams()

  // console.log(filter_field, filter_type, search, start_date, end_date)

  // Append multiple filter fields separately
  if (filter_field && filter_field.length > 0) {
    filter_field.forEach(field => params.append('filter_field', field)) // ✅ Changed to separate params
  }

  if (filter_type) params.append('filter_type', filter_type)

  if (search && search.length > 0) {
    search.forEach(term => params.append('search', term)) // ✅ Supports multiple search terms
  }

  if (start_date) params.append('start_date', start_date)
  if (end_date) params.append('end_date', end_date)

  const queryString = params.toString() ? `?${params.toString()}` : ''

  return makeApiRequest(
    `/form/leads/stats/${agency_user_id}${queryString}`,
    {},
    'get'
  )
}

export const deleteCampaign = async ({
  campaign_id
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: {
  campaign_id: number | string
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  try {
    return await makeApiRequest(
      `/campaign-and-template/email-campaign/${campaign_id}`,
      {},
      'delete'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

export const deleteTemplate = async ({
  template_id
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: {
  template_id: number | string
  // eslint-disable-next-line  @typescript-eslint/no-explicit-any
}): Promise<any | null> => {
  try {
    return await makeApiRequest(
      `/campaign-and-template/email-template/${template_id}`,
      {},
      'delete'
    )
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error submitting form: ${error.message}`)
    return null
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getSingleLead = async (leadId: string): Promise<any | null> => {
  try {
    return await makeApiRequest(`/form/leads/id/${leadId}`, {}, 'get')
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(`Error fetching lead: ${error.message}`)
    return null
  }
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const deleteLeads = async (leadIds: string[]): Promise<any> => {
  try {
    const payload = {
      leads: leadIds.map(id => ({ lead_id: id }))
    }
    filterCache.clear()
    return await makeApiRequest('/form/lead/delete', payload, 'post')
  } catch (error) {
    console.error('Error deleting leads:', error)
    throw error
  }
}
interface GetPaginatedTagsParams {
  agency_user_id: string
  page: number
  items_per_page: number
  search?: string
  sort_by?: string
  sort_order?: string
  start_date?: string
  end_date?: string
}

export const getPaginatedTags = async (params: GetPaginatedTagsParams) => {
  try {
    const {
      agency_user_id,
      page,
      items_per_page,
      search,
      sort_by,
      sort_order,
      start_date,
      end_date
    } = params
    const queryParams = new URLSearchParams()
    queryParams.append('page', String(page))
    queryParams.append('items_per_page', String(items_per_page))
    if (search) queryParams.append('search', search)
    if (sort_by) queryParams.append('sort_by', sort_by)
    if (sort_order) queryParams.append('sort_order', sort_order)
    if (start_date) queryParams.append('start_date', start_date)
    if (end_date) queryParams.append('end_date', end_date)

    const endpoint = `/email-campaign-tags/agency-user/${agency_user_id}?${queryParams.toString()}`
    const response = await makeApiRequest(endpoint, {}, 'get')
    return response
  } catch (error) {
    console.error('Error fetching paginated tags:', error)
    throw error
  }
}

interface CreateTagPayload {
  name: string
  description?: string
  agencyUserId?: string
  agencyId?: string
  emails?: string[]
}

export const createTagWithLeads = async (payload: CreateTagPayload) => {
  try {
    const response = await makeApiRequest(
      '/email-campaign-tags/',
      payload,
      'post'
    )
    return response
  } catch (error) {
    console.error('Error creating tag with leads:', error)
    throw error
  }
}

export const getLeadsByAgencyUser = async (agency_user_id: string) => {
  try {
    const endpoint = `/form/leads/${agency_user_id}`
    const response = await makeApiRequest(endpoint, {}, 'get')
    return response
  } catch (error) {
    console.error('Error fetching leads:', error)
    throw error
  }
}

export const deleteTags = async (tagIds: string[]) => {
  try {
    return await makeApiRequest(
      '/email-campaign-tags/',
      { tag_ids: tagIds },
      'delete'
    )
  } catch (error) {
    console.error('Error deleting tags:', error)
    throw error
  }
}

export const updateTag = async (tagId: string, data: { name: string }) => {
  try {
    return await makeApiRequest(`/email-campaign-tags/${tagId}`, data, 'put')
  } catch (error) {
    console.error('Error updating tag:', error)
    throw error
  }
}

export const getTagsByAgencyUser = async (agency_user_id: string) => {
  try {
    const endpoint = `/email-campaign-tags/agency-user/${agency_user_id}`
    const response = await makeApiRequest(endpoint, {}, 'get')
    return response
  } catch (error) {
    console.error('Error fetching tags:', error)
    throw error
  }
}

export async function bulkAssignTagsToLeads(payload: {
  tag_ids: string[]
  emails: string[]
  action: 'include' | 'exclude'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}): Promise<any> {
  const response = await api.post(
    '/email-campaign-tags/bulk-assign-multiple',
    payload
  )

  return { status: response?.status, ...response?.data }
}

export const getAudienceGrowth = async ({
  agency_user_id,
  start_date,
  end_date
}: {
  agency_user_id: string
  start_date?: string
  end_date?: string
}) => {
  try {
    const params = new URLSearchParams()
    if (start_date) params.append('start_date', start_date)
    if (end_date) params.append('end_date', end_date)

    const queryString = params.toString() ? `?${params.toString()}` : ''
    return await makeApiRequest(
      `/form/audience-growth/${agency_user_id}${queryString}`,
      {},
      'get'
    )
  } catch (error) {
    console.error('Error fetching audience growth:', error)
    throw error
  }
}

export const getSenderEmails = async () => {
  try {
    const currentUser = getUserData()

    const agencyId = currentUser?.agencyId

    if (!agencyId) {
      throw new Error('Agency ID not found for the current user')
    }

    const response = await makeApiRequest(
      `/sender/get_sender_emails`,
      { agencyId },
      'get'
    )

    return response
  } catch (error) {
    console.error('Error fetching sender emails:', error)
    throw error
  }
}

export const provisionDomain = async (data: {
  agency_id: string
  agency_user_id: string
  subdomain?: string
  selector?: string
}) => {
  try {
    return await makeApiRequest('/provisioning/domains', data, 'post')
  } catch (error) {
    console.error('Error provisioning domain:', error)
    throw error
  }
}

export const getEmailCredits = async () => {
  try {
    const currentUser = getAgencyUser()
    const agencyId = currentUser?.agencyUserId?.agencyId

    if (!agencyId) {
      throw new Error('Agency ID not found for the current user')
    }

    return await makeApiRequest('/credit/email-credits', { agencyId }, 'get')
  } catch (error) {
    console.error('Error fetching email credits:', error)
    throw error
  }
}

export const getTemplateVariables = async () => {
  try {
    return await makeApiRequest(
      '/campaign-and-template/template-variables',
      {},
      'get'
    )
  } catch (error) {
    console.error('Error fetching template variables:', error)
    throw error
  }
}

export const getSubdomainSuggestions = async (agencyId: string) => {
  try {
    return await makeApiRequest(
      '/provisioning/domains/suggestions',
      { agency_id: agencyId },
      'post'
    )
  } catch (error) {
    console.error('Error fetching subdomain suggestions:', error)
    throw error
  }
}

interface DomainOperationResponse {
  success: boolean
  taskId?: string
  error?: string
  status?: string
}

export const deleteDomain = async (data: {
  agency_id: string
  agency_user_id: string
}): Promise<DomainOperationResponse> => {
  try {
    const response = await makeApiRequest(
      '/provisioning/domains',
      data,
      'delete'
    )
    if (!response) {
      return {
        success: false,
        error: 'Failed to initiate domain deletion'
      }
    }
    return {
      success: true,
      taskId: response.task_id,
      status: response.status
    }
  } catch (error) {
    console.error('Error deleting domain:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete domain'
    }
  }
}

export const updateDomain = async (data: {
  agency_id: string
  agency_user_id: string
  new_subdomain: string
}): Promise<DomainOperationResponse> => {
  try {
    const response = await makeApiRequest('/provisioning/domains', data, 'put')
    if (!response) {
      return {
        success: false,
        error: 'Failed to initiate domain update'
      }
    }
    return {
      success: true,
      taskId: response.task_id,
      status: response.status
    }
  } catch (error) {
    console.error('Error updating domain:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to update domain'
    }
  }
}

export const getDomainOperationStatus = async (
  taskId: string
): Promise<DomainOperationResponse> => {
  try {
    const response = await makeApiRequest(
      `/provisioning/${taskId}/status`,
      {},
      'get'
    )
    if (!response) {
      return {
        success: false,
        error: 'Failed to get domain operation status'
      }
    }
    return {
      success: true,
      status: response.status,
      error: response.error
    }
  } catch (error) {
    console.error('Error getting domain operation status:', error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to get domain operation status'
    }
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const updateLead = async (leadId: string, data: any) => {
  try {
    filterCache.clear()
    return await makeApiRequest(`/form/leads/${leadId}`, data, 'put')
  } catch (error) {
    console.error('Error updating lead:', error)
    throw error
  }
}

export const checkExistingLead = async (
  email: string,
  agency_user_id: string
) => {
  try {
    const payload = { email, agency_user_id }

    const response = await makeApiRequest(
      '/landing-page/leads/check',
      payload,
      'post'
    )

    return response
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'checkExistingLead error:',
      error.response?.data?.detail?.replace(/401:|500:|404:/g, '') ||
        error.message ||
        'Check Lead Failed'
    )
    return
  }
}

// CREATE CUSTOM FIELD API -- POST API

interface CustomFieldPayload {
  type: string
  name: string
  description: string
}

export const createCustomField = async (
  payload: CustomFieldPayload,
  setIsLoading: (creating: boolean) => void
) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    setIsLoading(true)
    const response = await apiClient.post('/custom-fields/', payload)
    return response.data
  } catch (error) {
    handleApiError(error, 'Failed to create custom field')
  } finally {
    setIsLoading(false)
  }
}

interface CustomField {
  id: string
  type: string
  name: string
  description: string
  isActive: boolean
  createdMethod: string
  validation: Record<string, unknown>
  // add other fields as per your API response
}

export interface CustomFieldsResponse {
  data: CustomField[]
  total: number
  page: number
  items_per_page: number
  meta: {
    current_page : number
    limit : number
    total : number
    total_pages : number
  }
}

// GET CUSTOM FIELDS

export const getCustomFields = async (
  params: {
    page: number
    items_per_page: number
    sort_order?: 'asc' | 'desc'
    filters?: string
  },
  setIsLoading: (loading: boolean) => void
) => {
  try {
    setIsLoading(true)
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.get<CustomFieldsResponse>(
      '/custom-fields/',
      { params }
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Failed to fetch custom fields')
    return null
  } finally {
    setIsLoading(false)
  }
}

export const ImportContacts = async (
  file: File,
  columnMappings: ColumnMapping[],
  update_existing: boolean,
  setIsLoading: (importing: boolean) => void
) => {
  try {
    setIsLoading(true)
    const formData = new FormData()
    formData.append('file', file)

    const payload = {
      column_mappings: columnMappings.map(column => ({
        columnName: column.columnName,
        mappedTo: column.mappedTo,
        skipped: column.status === 'skipped'
      }))
    }

    formData.append('mappings', JSON.stringify(payload))
    if (update_existing) {
      formData.append('update_existing', 'true')
    }

    const endpoint = update_existing
      ? '/form/contacts/update-from-csv'
      : '/form/submit/bulk/mapped'

    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      timeout: 300000
    })

    return response.data
  } catch (error) {
    handleApiError(error, 'Failed to import contacts')
    return null
  } finally {
    setIsLoading(false)
  }
}

export const getBackgroundTaskProgress = async (taskId: string) => {
  try {
    const apiClient = await getAxiosApiClientByUser()
    const response = await apiClient.get(
      `/form/background-task/${taskId}/progress`
    )
    return response.data
  } catch (error) {
    handleApiError(error, 'Failed to get task progress')
    return null
  }
}

interface GetPaginatedCustomFieldsParams {
  page: number
  items_per_page: number
  name?: string
  type?: string
  created_method?: string
  sort_by?: string
  sort_order?: string
}

export const getPaginatedCustomFields = async (
  params: GetPaginatedCustomFieldsParams
) => {
  try {
    const {
      page,
      items_per_page,
      name,
      type,
      created_method,
      sort_by,
      sort_order
    } = params
    const queryParams = new URLSearchParams()
    queryParams.append('page', String(page))
    queryParams.append('items_per_page', String(items_per_page))
    if (name) queryParams.append('name', name)
    if (type && type !== 'all') queryParams.append('type', type)
    if (created_method && created_method !== 'all')
      queryParams.append('created_method', created_method)
    if (sort_by) queryParams.append('sort_by', sort_by)
    if (sort_order) queryParams.append('sort_order', sort_order)

    const endpoint = `/custom-fields/?${queryParams.toString()}`
    const response = await makeApiRequest(endpoint, {}, 'get')
    return response
  } catch (error) {
    console.error('Error fetching paginated tags:', error)
    throw error
  }
}

interface CreateCustomFieldPayload {
  name: string
  description?: string
  type: string
  created_method: string
  isActive: boolean
  validation: unknown
}

export interface UpdateCustomFieldPayload {
  name?: string
  description?: string
  type?: string
  created_method?: string
  isActive?: boolean
  validation: {
    options?: string[]
  }
}

export const createCustomFields = async (payload: CreateCustomFieldPayload) => {
  try {
    const response = await makeApiRequest('/custom-fields/', payload, 'post')
    return response
  } catch (error) {
    console.error('Error creating tag with leads:', error)
    throw error
  }
}

export const updateCustomFields = async (
  customFieldId: string,
  data: UpdateCustomFieldPayload
) => {
  try {
    return await makeApiRequest(
      `/custom-fields/${customFieldId}`,
      data,
      'patch'
    )
  } catch (error) {
    console.error('Error updating tag:', error)
    throw error
  }
}

export const deleteCustomFields = async (customFieldId: string) => {
  try {
    return await makeApiRequest(`/custom-fields/${customFieldId}`, {}, 'delete')
  } catch (error) {
    console.error('Error deleting tags:', error)
    throw error
  }
}

interface FilterItem {
  column: string
  operator: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any
}

type SortOrder = 'asc' | 'desc'

interface ExtendedFilterRequest {
  filters: FilterItem[]
  sortBy?: string
  sortOrder?: SortOrder
  page?: number
  pageSize?: number
}

// unified filters

export const getUniFiedFilters = async (payload: ExtendedFilterRequest) => {
  const currentUser = getAgencyUser()
  const agencyUser = currentUser?.agencyUserId?.id
  if (!agencyUser) throw new Error('No agency user ID found')

  const cacheKey = JSON.stringify({ ...payload, agencyUserId: agencyUser })
  if (filterCache.has(cacheKey)) {
    const cachedData = filterCache.get(cacheKey)
    return cachedData?.data
  }

  try {
    const response = await makeApiRequest(
      '/form/contacts/filters',
      payload,
      'post'
    )
    filterCache.clear()
    filterCache.set(cacheKey, {
      data: response,
      expiry: Date.now() + filterCacheTime
    })
    return response
  } catch (error) {
    console.error('Error creating tag with leads:', error)
    throw error
  }
}

export const setUniFiedFilters = async (payload: ExtendedFilterRequest) => {
  try {
    const response = await makeApiRequest(
      '/user/agency-user/lead-view-preferences',
      payload,
      'patch'
    )
    return response
  } catch (error) {
    console.error('Error creating tag with leads:', error)
    throw error
  }
}

export const getStoredUniFiedFilters = async () => {
  try {
    const response = await makeApiRequest(
      '/user/agency-user/lead-view-preferences',
      {},
      'get'
    )
    return response
  } catch (error) {
    console.error('Error creating tag with leads:', error)
    throw error
  }
}
