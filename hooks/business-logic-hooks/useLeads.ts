import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import { useCRM } from '@/context/crm-context/CRMContext'
import { createLeadForm, getFormLeads } from '@/lib/crm-services'
import { SortingState } from '@tanstack/react-table'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'

export type Lead = {
  leadsId: string
  agencyId: string
  userEmail: string
  firstName?: string | null
  lastName?: string | null
  phoneNumber?: string | null
  formName?: string | null
  typeOf: string

  completedNoConversion: boolean
  createdAt: string
  updatedAt?: string | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tagAndLeads: any // Assuming this is an array of objects with tag names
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

export const useLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([])
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<SortingState>([
    {
      desc: true,
      id: 'createdAt'
    }
  ])
  const { crmState } = useCRM()

  const fetchLeads = useCallback(async () => {
    try {
      const currentUser = await getAgencyUser()
      // console.log(currentUser?.agencyUserId?.id, 'currentUser.user')
      if (!currentUser?.agencyUserId?.id) {
        throw new Error('No agency user ID found')
      }
      setAgencyUserId(currentUser.agencyUserId.id)
      setIsLoading(true)

      const payload = {
        agency_user_id: currentUser?.agencyUserId?.id,
        page: currentPage,
        items_per_page: pageSize,
        sort_by: sortOrder[0]?.id || '',
        sort_order: sortOrder[0]?.desc ? 'desc' : 'asc',
        tags: [],
        export: false,
        start_date: crmState.isIntitalDateFilter
          ? moment(crmState?.datePicker?.dateRange[0]?.startDate).format(
              'YYYY-MM-DDTHH:mm:ss'
            )
          : '',
        end_date: crmState.isIntitalDateFilter
          ? moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
              'YYYY-MM-DDTHH:mm:ss'
            )
          : '',
        filter_field: crmState?.crm_columns_selected.map(item => item.key),
        filter_type: crmState?.crm_columns_selected[0]?.filter?.toLowerCase(),
        search: crmState?.crm_columns_selected.map(item => item.value)
      }
      const response = await getFormLeads(payload)
      console.log(response, 'response')
      setLeads(response.leads || [])
      setTotalPages(response.total_pages || 1)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(`Error fetching leads: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }, [
    pageSize,
    currentPage,
    sortOrder[0]?.desc,
    // crmState?.datePicker?.dateRange,
    crmState?.datePicker.isApplyFilter,
    crmState?.crm_columns_selected
  ])

  const createLead = useCallback(async (leadPayload: LeadPayload) => {
    try {
      const response = await createLeadForm(leadPayload)
      console.log(response, 'response')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(`Error creating lead: ${error.message}`)
    }
  }, [])

  useEffect(() => {
    fetchLeads()
  }, [
    currentPage,
    pageSize,
    sortOrder[0]?.desc,
    // crmState?.datePicker?.dateRange,
    crmState?.datePicker.isApplyFilter,
    crmState?.crm_columns_selected
  ])

  return {
    leads,
    createLead,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    agencyUserId,
    isLoading
  }
}
