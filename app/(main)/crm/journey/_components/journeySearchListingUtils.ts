import { useCallback, useState, useEffect } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'

/**
 * Custom hook for handling search functionality with URL parameters
 *
 * @param paramName - The name of the URL parameter to use
 * @param minChars - Minimum characters required for search (default: 2)
 * @param debounceTime - Debounce time in milliseconds (default: 800)
 */
export const useSearchWithParams = (
  paramName: string,
  minChars: number = 2,
  debounceTime: number = 800
) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Local state for search term
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get(paramName) || ''
  )
  const [isSearching, setIsSearching] = useState(false)

  // Debounced search function
  const debouncedSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams)

    if (term && term.trim().length >= minChars) {
      params.set(paramName, term)
    } else {
      params.delete(paramName)
    }

    router.push(`${pathname}?${params.toString()}`)
    setIsSearching(false)
  }, debounceTime)

  // Handler for input change
  const handleSearchInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setSearchTerm(value)
      setIsSearching(true)
      debouncedSearch(value)
    },
    [debouncedSearch]
  )

  // Sync local state with URL params
  useEffect(() => {
    setSearchTerm(searchParams.get(paramName) || '')
  }, [searchParams, paramName])

  return {
    searchTerm,
    isSearching,
    handleSearchInputChange,
    setSearchTerm
  }
}

/**
 * Utility function for handling status filter changes
 */
export const updateStatusParam = (
  status: string,
  router: ReturnType<typeof useRouter>,
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>
) => {
  const params = new URLSearchParams(searchParams)

  if (status === 'all') {
    params.delete('status')
  } else {
    params.set('status', status.toUpperCase())
  }

  router.push(`${pathname}?${params.toString()}`)
}
