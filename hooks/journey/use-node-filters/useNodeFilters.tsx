import { useState } from 'react'
import { FilterGroup } from '@/app/(main)/crm/journey-builder/_components/setting-sidebar/modals/contact-filters/types'

export const useNodeFilters = (
  nodeId: string,
  initialFilters: FilterGroup[] = []
) => {
  const [nodeFilters, setNodeFilters] = useState<Record<string, FilterGroup[]>>(
    {
      [nodeId]: initialFilters
    }
  )

  const getFiltersForNode = (id: string) => {
    return nodeFilters[id] || []
  }

  const updateFiltersForNode = (id: string, filters: FilterGroup[]) => {
    setNodeFilters(prev => ({
      ...prev,
      [id]: filters
    }))
  }

  return {
    getFiltersForNode,
    updateFiltersForNode
  }
}
