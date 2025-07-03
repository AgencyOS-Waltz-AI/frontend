import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import { useCRM } from '@/context/crm-context/CRMContext'
import { SortOrder } from '@/context/crm-context/types'
import {
  createLeadForm,
  getFormLeads,
  getUniFiedFilters
} from '@/lib/crm-services'
import { SortingState } from '@tanstack/react-table'
import moment from 'moment'
import { useCallback, useEffect, useState } from 'react'

export type Lead = {
  leadsId: string
  LeadsId?: string
  agencyId: string
  userEmail: string
  firstName?: string | null
  lastName?: string | null
  phoneNumber?: string | null
  areaCode?: string | null
  formName?: string | null
  typeOf: string
  companyName?: string | null
  zip?: string | null
  country?: string | null
  state?: string | null
  city?: string | null
  streetAddress?: string | null
  completedNoConversion: boolean
  createdAt: string
  updatedAt?: string | null
  fields?: any[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tagAndLeads: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  leadToTag: any
  open_rate?: number
  click_rate?: number
  email_activity_timeline?: Array<{
    event_type: string
    campaign_id: string
    timestamp: string
    subject: string
    campaign_name: string
  }>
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
  const [pageSize, setPageSize] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('crmPageSize')
      return stored ? parseInt(stored) : 5
    }
    return 5
  })
  const [totalPages, setTotalPages] = useState<number>(1)
  const [searchCurrentPage, setSearchCurrentPage] = useState<number>(1)
  const [isPaginationClicked, setIsPaginationClicked] = useState<boolean>(false)

  const [total, setTotal] = useState<number>(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterField, setFilterField] = useState('')
  const [searchLoading, setSearchLoading] = useState<boolean>(false)
  const [loadMorePopover, setLoadMorePopover] = useState<boolean>(false)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [isShowMoreClicked, setIsShowMoreClicked] = useState(false)
  const [paginationLoading, setPaginationLoading] = useState(false)
  const [searchLeadsResult, setSearchLeadsResult] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [agencyUserId, setAgencyUserId] = useState<string>('')
  const [isExporting, setIsExporting] = useState<boolean>(false)
  const [totalResults, setTotalResults] = useState<number>(0)
  const [isSearchingInPopover, setIsSearchingInPopover] = useState(false)
  const [sortOrder, setSortOrder] = useState<SortingState>([
    {
      desc: true,
      id: 'createdAt'
    }
  ])
  const { crmState, crmDispatch } = useCRM()

  useEffect(() => {
    const trimmed = searchTerm.trim()

    if (trimmed.length > 0) {
      setSearchLoading(true)
    } else {
      setSearchLoading(false)
    }

    const handler = setTimeout(() => {
      setSearchCurrentPage(1)
      setCurrentPage(1)
      setDebouncedSearchTerm(trimmed)
    }, 1000)

    return () => clearTimeout(handler)
  }, [searchTerm])

  const fetchLeads = useCallback(
    async (
      isFilters?: boolean,
      defaultPage?: boolean,
      filtersPayload?: any
    ) => {
      try {
        crmDispatch({
          type: 'SET_IS_LOADING_LEADS_TABLE',
          payload: true
        })

        const currentUser = getAgencyUser()
        const agencyUser = currentUser?.agencyUserId?.id
        if (!agencyUser) throw new Error('No agency user ID found')
        setAgencyUserId(agencyUser)

        const page1 = isPaginationClicked ? currentPage : searchCurrentPage
        const page2 =
          debouncedSearchTerm.length > 0 ? searchCurrentPage : currentPage
        const search = crmState?.crm_columns_selected.map(item => item.value)
        const filter_field = crmState?.crm_columns_selected.map(
          item => item.key
        )

        const payload = {
          agency_user_id: agencyUser,
          page: currentPage,
          items_per_page: pageSize,
          sort_by: sortOrder[0]?.id || '',
          sort_order: sortOrder[0]?.desc ? 'desc' : 'asc',
          tags: [],
          export: false,
          start_date: moment(
            crmState?.datePicker?.dateRange[0]?.startDate
          ).format('YYYY-MM-DDTHH:mm:ss'),
          end_date: moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
            'YYYY-MM-DDTHH:mm:ss'
          ),
          filter_field: filterField
            ? [filterField]
            : debouncedSearchTerm
              ? ['userEmail']
              : [],
          filter_type:
            crmState?.crm_columns_selected[0]?.filter?.toLowerCase() ||
            'contains',
          search:
            search?.length > 0
              ? search
              : debouncedSearchTerm
                ? [debouncedSearchTerm]
                : []
        }

        if (
          !debouncedSearchTerm &&
          !isPaginationClicked &&
          !paginationLoading
        ) {
          setIsLoading(true)
        }

        let response
        const modifiedPayloadFilters = {
          filters: filtersPayload?.filters || crmState?.leadsFilters || [],
          page: defaultPage ? 1 : currentPage || 1,
          pageSize: filtersPayload?.pageSize || pageSize || 5,
          sortBy: filtersPayload?.sortBy || undefined,
          sortOrder: filtersPayload?.sortOrder || undefined
        }

        response = await getUniFiedFilters(modifiedPayloadFilters)

        response = {
          leads: response.leads,
          total: response.meta.total,
          total_pages: response.meta.total_pages,
          pageSize: response.meta.limit
        }

        if (defaultPage) {
          localStorage.removeItem('selectedEmails')
        }

        setLeads(response.leads || [])

        crmDispatch({
          type: 'SET_LEADS',
          payload: response.leads || []
        })
        crmDispatch({
          type: 'SET_LEADS_PAGINATION_META',
          payload: {
            total: response.total,
            totalPages: response.total_pages,
            page: currentPage || 1,
            pageSize: pageSize || 5
          }
        })

        if (
          isPaginationClicked ||
          searchTerm?.length == 0 ||
          debouncedSearchTerm.length > 0
        ) {
          setLeads(response.leads || [])
          setTotalPages(response.total_pages || 1)
        }

        setTotal(response.total || 0)
        setTotalPages(response.total_pages || 1)
        setTotalResults(response.total || 0)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error(`Error fetching leads: ${err.message}`)
      } finally {
        setPaginationLoading(false)
        setIsLoading(false)
        crmDispatch({
          type: 'SET_IS_LOADING_LEADS_TABLE',
          payload: false
        })
      }
    },
    [
      debouncedSearchTerm,
      currentPage,
      pageSize,
      sortOrder,
      crmState?.datePicker.isApplyFilter,
      crmState?.crm_columns_selected,
      crmState?.leadsFilters,
      isPaginationClicked
    ]
  )

  const fetchLeadsForPopover = useCallback(
    async (append = false) => {
      try {
        const currentUser = getAgencyUser()
        const agencyUser = currentUser?.agencyUserId?.id
        if (!agencyUser) throw new Error('No agency user ID found')
        setAgencyUserId(agencyUser)

        const page1 = isPaginationClicked ? currentPage : searchCurrentPage
        const page2 =
          debouncedSearchTerm.length > 0 ? searchCurrentPage : currentPage
        const search = crmState?.crm_columns_selected.map(item => item.value)
        const filter_field = crmState?.crm_columns_selected.map(
          item => item.key
        )

        const payload = {
          agency_user_id: agencyUser,
          page: searchCurrentPage,
          items_per_page: pageSize,
          sort_by: sortOrder[0]?.id || '',
          sort_order: sortOrder[0]?.desc ? 'desc' : 'asc',
          tags: [],
          export: false,
          start_date: moment(
            crmState?.datePicker?.dateRange[0]?.startDate
          ).format('YYYY-MM-DDTHH:mm:ss'),
          end_date: moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
            'YYYY-MM-DDTHH:mm:ss'
          ),
          filter_field: filterField
            ? [filterField]
            : debouncedSearchTerm
              ? ['userEmail']
              : [],
          filter_type:
            crmState?.crm_columns_selected[0]?.filter?.toLowerCase() ||
            'contains',
          search:
            search?.length > 0
              ? search
              : debouncedSearchTerm
                ? [debouncedSearchTerm]
                : []
        }

        if (
          !debouncedSearchTerm &&
          !isPaginationClicked &&
          !paginationLoading
        ) {
          setIsLoading(true)
        }

        const response = await getFormLeads(payload)

        setSearchLeadsResult(prev =>
          append ? [...prev, ...(response?.leads || [])] : response?.leads || []
        )

        setTotal(response?.total || 0)
        setTotalPages(response?.total_pages || 1)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.error(`Error fetching leads: ${err.message}`)
      } finally {
        setIsShowMoreClicked(false)
        setPaginationLoading(false)
        setLoadMorePopover(false)
        if (debouncedSearchTerm.length > 0) {
          setSearchLoading(false)
        } else {
          setIsLoading(false)
        }
      }
    },
    [debouncedSearchTerm, searchCurrentPage, pageSize]
  )

 

  useEffect(() => {
    if (crmState?.pageType !== 'leads') return
    if (
      crmState?.leadsPaginationMeta.page !== currentPage ||
      crmState?.leadsPaginationMeta.pageSize !== pageSize
    ) {
      fetchLeads(true)
    }
    if (debouncedSearchTerm === '') {
      setIsLoading(true)
      fetchLeads()
      setSearchLoading(false)
      setSearchLeadsResult([])
    }
  }, [currentPage, pageSize, crmState?.pageType])

  // For search
  useEffect(() => {
    if (debouncedSearchTerm.length > 0) {
      fetchLeads()
      fetchLeadsForPopover(searchCurrentPage > 1)
    }
  }, [debouncedSearchTerm, searchCurrentPage])

  useEffect(() => {
    if (debouncedSearchTerm === '') {
      setIsLoading(true)
      fetchLeads()
      setSearchLoading(false)
      setSearchLeadsResult([])
    }
  }, [debouncedSearchTerm])



  const onShowMore = useCallback(() => {
    if (debouncedSearchTerm.length > 0) {
      setIsShowMoreClicked(true)
      setIsPaginationClicked(false)
      setLoadMorePopover(true)
      setSearchCurrentPage(prev => prev + 1)
    }
  }, [debouncedSearchTerm])

  const createLead = useCallback(async (leadPayload: LeadPayload) => {
    try {
      const response = await createLeadForm(leadPayload)

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(`Error creating lead: ${error.message}`)
    }
  }, [])

  const exportLeads = useCallback(
    async (selectedEmails: string[] = []) => {
      console.log(selectedEmails)
      try {
        setIsLoading(true)
        setIsExporting(true)
        crmDispatch({
          type: 'SET_EXPORT_IN_PROGRESS',
          payload: true
        })
        const currentUser = getAgencyUser()
        if (!currentUser?.agencyUserId?.id) {
          throw new Error('No agency user ID found')
        }

        const payload = {
          agency_user_id: currentUser?.agencyUserId?.id,
          export: true,
          sort_by: sortOrder[0]?.id || '',
          sort_order: sortOrder[0]?.desc ? 'desc' : 'asc',
          start_date: moment(
            crmState?.datePicker?.dateRange[0]?.startDate
          ).format('YYYY-MM-DDTHH:mm:ss'),
          end_date: moment(crmState?.datePicker?.dateRange[0]?.endDate).format(
            'YYYY-MM-DDTHH:mm:ss'
          ),
          // filter_field: [],
          // filter_type: undefined,
          // search: []
          filter_field: crmState?.crm_columns_selected.map(item => item.key),
          filter_type: crmState?.crm_columns_selected[0]?.filter?.toLowerCase(),
          search: crmState?.crm_columns_selected.map(item => item.value)
        }
        if (selectedEmails && selectedEmails.length > 0) {
          payload.search = selectedEmails
          payload.filter_field = ['userEmail']
          payload.filter_type = 'equals'
        }
        console.log('payload: ', payload)

        const response = await getFormLeads(payload)

        // Handle the CSV response
        if (response) {
          // Create a Blob with the CSV content
          const blob = new Blob([response], { type: 'text/csv' })

          // Create a download link and trigger download
          const url = window.URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url
          a.download = `leads_export_${new Date().toISOString().split('T')[0]}.csv`
          document.body.appendChild(a)
          a.click()
          window.URL.revokeObjectURL(url)
          document.body.removeChild(a)
        }
        crmDispatch({
          type: 'SET_EXPORT_SUCCESS',
          payload: true
        })

        setTimeout(() => {
          crmDispatch({
            type: 'SET_EXPORT_SUCCESS',
            payload: false
          })
        }, 3000)

        return response
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        console.error(`Error exporting leads:`, error)

        crmDispatch({
          type: 'SET_EXPORT_ERROR',
          payload: 'Failed to export data'
        })

        setTimeout(() => {
          crmDispatch({
            type: 'SET_EXPORT_ERROR',
            payload: null
          })
        }, 5000)
      } finally {
        setIsLoading(false)
        setIsExporting(false)

        crmDispatch({
          type: 'SET_EXPORT_IN_PROGRESS',
          payload: false
        })
      }
    },
    [sortOrder, crmState, crmDispatch]
  )

  return {
    leads,
    total,
    searchLeadsResult,
    setSearchTerm,
    setFilterField,
    searchTerm,
    onShowMore,
    searchLoading,
    loadMorePopover,
    setIsPaginationClicked,
    isPaginationClicked,
    setPaginationLoading,
    paginationLoading,
    createLead,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    agencyUserId,
    isLoading,
    setTotalPages,
    exportLeads,
    isExporting,
    fetchLeads,
    setIsSearchingInPopover,
    setSearchLeadsResult,
    totalResults
  }
}
