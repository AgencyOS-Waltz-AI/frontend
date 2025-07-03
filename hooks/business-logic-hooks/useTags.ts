import { useState, useEffect, useCallback } from 'react'
import { getPaginatedTags } from '@/lib/crm-services'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

export interface ITag {
  id: string
  name: string
  leadsCount: number
  createdAt: string
}

export const useTags = (fetchAll: boolean = false, fromTagScreen: boolean = false) => {
  const [tags, setTags] = useState<ITag[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [totalResults, setTotalResults] = useState<number>(5)
  const [sortOrder, setSortOrder] = useState<{ id: string; desc: boolean }[]>([
    { id: 'createdAt', desc: false }
  ])

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [formattedDateRange, setFormattedDateRange] = useState('')

  const parseDateRange = (range: string) => {
    if (!range) return { startDate: '', endDate: '' }
    const [start, end] = range.split(' - ')
    return {
      startDate: start.trim(),
      endDate: end.trim()
    }
  }

  const fetchTags = useCallback(async (isDeleteOccur: boolean = false) => {
    try {
      setIsLoading(true)
      setError(null)
      const agencyUser = getAgencyUserData()
      const agencyUserId =
        agencyUser?.id || '3d0b971c-fcf9-49a1-b90a-66cf092ac189'

      // console.log(currentUser, agencyUserId)
      const sort_by = sortOrder[0]?.id || 'createdAt'
      const adjustedSortBy = sort_by === 'createdDate' ? 'createdAt' : sort_by

      const sort_order = sortOrder[0]?.desc ? 'desc' : 'asc'
      const { startDate, endDate } = parseDateRange(formattedDateRange)

      const response = await getPaginatedTags({
        agency_user_id: agencyUserId,
        page: isDeleteOccur ? currentPage > 1 ? currentPage - 1 : 1 : currentPage,
        items_per_page: fetchAll ? 60 : pageSize,
        search: searchTerm,
        sort_by: adjustedSortBy,
        sort_order,
        start_date: !fromTagScreen ? startDate : undefined,
        end_date: !fromTagScreen ? endDate : undefined
      })
      setTags(response.tags)
      setTotalPages(response.total_pages)
      setTotalResults(response.total)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [currentPage, pageSize, searchTerm, sortOrder, formattedDateRange])

  useEffect(() => {
    fetchTags()
  }, [fetchTags])

  return {
    tags,
    isLoading,
    error,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    sortOrder,
    setSortOrder,
    setSearchTerm,
    refetchTags: fetchTags,
    setFormattedDateRange,
    totalResults
  }
}
