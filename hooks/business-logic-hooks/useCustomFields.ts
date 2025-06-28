import { useState, useEffect, useCallback } from 'react'
import { getPaginatedCustomFields } from '@/lib/crm-services'
import { FieldType } from '@/context/crm-context/types'

export interface ICustomField {
  fieldId?: string
  id: string
  name: string
  description: string
  type: string
  createdMethod: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  validation: Record<string, unknown>
}

export const useCustomFields = () => {
  const [customFields, setCustomFields] = useState<ICustomField[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [totalPages, setTotalPages] = useState<number>(1)
  const [searchName, setSearchName] = useState<string>('')
  const [searchType, setSearchType] = useState<string>('')
  const [searchCreatedMethod, setSearchCreatedMethod] = useState<string>('')
  const [sortOrder, setSortOrder] = useState<{ id: string; desc: boolean }[]>([
    { id: 'createdAt', desc: false }
  ])

  const fetchCustomFields = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const sort_by = sortOrder[0]?.id || 'createdAt'

      const sort_order = sortOrder[0]?.desc ? 'desc' : 'asc'

      const response = await getPaginatedCustomFields({
        page: currentPage,
        items_per_page: pageSize,
        name: searchName,
        type: searchType,
        created_method: searchCreatedMethod,
        sort_by,
        sort_order
      })

      if(response?.data) {
        setCustomFields(response.data)
        setTotalPages(response.meta.total_pages)
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [
    currentPage,
    pageSize,
    searchName,
    searchType,
    searchCreatedMethod,
    sortOrder
  ])

  useEffect(() => {
    fetchCustomFields()
  }, [fetchCustomFields])

  return {
    customFields,
    isLoading,
    error,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    sortOrder,
    setSortOrder,
    setSearchName,
    setSearchType,
    setSearchCreatedMethod,
    refetchCustomFields: fetchCustomFields
  }
}
