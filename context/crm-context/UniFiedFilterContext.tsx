'use client'

import { useLeads } from '@/hooks/business-logic-hooks/useLeads'
import {
  getStoredUniFiedFilters,
  getUniFiedFilters,
  setUniFiedFilters
} from '@/lib/crm-services'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from 'react'
import { useCRM } from './CRMContext'
import { usePathname } from 'next/navigation'

type FilterOperator =
  | 'equals'
  | 'not'
  | 'contains'
  | 'not_contains'
  | 'startsWith'
  | 'endsWith'
  | 'is_blank'

interface ActiveFilter {
  id: string
  label: string
  operator: FilterOperator
  value: string
}

interface FilterContextType {
  activeFilters: ActiveFilter[]
  selectedFilters: string[]
  addFilter: (filterId: string, label: string) => void
  removeFilter: (filterId: string) => void
  updateFilterOperator: (filterId: string, operator: FilterOperator) => void
  updateFilterValue: (filterId: string, value: string) => void
  clearAllFilters: () => void
  getFilterPayload: () => any
}

const FilterContext = createContext<FilterContextType | undefined>(undefined)

export function FilterProvider({ children }: { children: ReactNode }) {
  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>([])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { crmDispatch } = useCRM()
  const { fetchLeads } = useLeads()
  const pathname = usePathname()

  // Add function to load saved filters
  const loadSavedFilters = async () => {
    try {
      setIsLoading(true)
      let response = null
      if (
        pathname &&
        !(pathname.startsWith('/crm/email-campaigns') ||
        pathname.startsWith('/crm/tags'))
      ) {
        response = await getStoredUniFiedFilters()
      }

      if (response?.leadViewPreferences?.filters) {
        crmDispatch({
          type: 'SET_LEADS_FILTERS',
          payload: response?.leadViewPreferences?.filters || []
        })
        // Convert the saved filters to the format we need
        const savedActiveFilters: ActiveFilter[] =
          response.leadViewPreferences.filters.map((filter: any) => ({
            id: filter.column,
            label: filter.column, // You might want to map this to a proper label
            operator: filter.operator,
            value: filter.value
          }))

          fetchLeads(true,true,{
            filters: savedActiveFilters.map(filter => ({
              column: filter.id,
              operator: filter.operator,
              value: filter.value
            })),
          })
        // Update both states
        setActiveFilters(savedActiveFilters)
        setSelectedFilters(savedActiveFilters.map(filter => filter.id))
      }else{
        fetchLeads(true,true,{
          filters: []
        })
      }
    } catch (error) {
      console.error('Error loading saved filters:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Load saved filters when the provider mounts
  useEffect(() => {
    loadSavedFilters()
  }, [])

  const addFilter = (filterId: string, label: string) => {
    if (!selectedFilters.includes(filterId)) {
      setSelectedFilters(prev => [...prev, filterId])
      setActiveFilters(prev => [
        ...prev,
        {
          id: filterId,
          label,
          operator: 'equals',
          value: ''
        }
      ])
    }
  }

  const removeFilter = (filterId: string) => {
    setSelectedFilters(prev => prev.filter(id => id !== filterId))
    setActiveFilters(prev => prev.filter(filter => filter.id !== filterId))
  }

  const updateFilterOperator = (filterId: string, operator: FilterOperator) => {
    setActiveFilters(prev =>
      prev.map(filter =>
        filter.id === filterId ? { ...filter, operator } : filter
      )
    )
  }

  const updateFilterValue = (filterId: string, value: string) => {
    setActiveFilters(prev =>
      prev.map(filter =>
        filter.id === filterId ? { ...filter, value } : filter
      )
    )
  }

  const clearAllFilters = async () => {
    try {
      // Set loading state to true
      crmDispatch({
        type: 'SET_TABLE_LOADING',
        payload: true
      })
      // Clear filters in the UI
      setSelectedFilters([])
      setActiveFilters([])

      // Clear filters in the database by sending an empty filters array
      await setUniFiedFilters({
        filters: []
      })

      // After clearing filters, fetch leads with no filters
      // const response = await getUniFiedFilters({ filters: [],page:1,pageSize:5 })

      // // Dispatch the new leads to CRM context
      // if (response?.leads) {
      //   crmDispatch({
      //     type: 'SET_LEADS',
      //     payload: response.leads
      //   })
      // }
    } catch (error) {
      console.error('Error clearing filters from database:', error)
    } finally {
      // Set loading state to true
      crmDispatch({
        type: 'SET_TABLE_LOADING',
        payload: false
      })
    }
  }

  const getFilterPayload = () => {
    const validFilters = activeFilters.filter(
      filter => filter.value.trim() !== ''
    )

    return {
      filters: validFilters.map(filter => ({
        column: filter.id,
        operator: filter.operator,
        value: filter.value
      }))
    }
  }

  const contextValue: FilterContextType = {
    activeFilters,
    selectedFilters,
    addFilter,
    removeFilter,
    updateFilterOperator,
    updateFilterValue,
    clearAllFilters,
    getFilterPayload
  }

  return (
    <FilterContext.Provider value={contextValue}>
      {children}
    </FilterContext.Provider>
  )
}

export function useFilter() {
  const context = useContext(FilterContext)
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider')
  }
  return context
}
