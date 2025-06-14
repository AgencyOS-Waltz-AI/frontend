// app/(main)/crm/journey-builder/_components/setting-sidebar/modals/if-else-filters-modal/useFilters.ts
import { useState } from 'react'
import { FilterGroup } from './types'

const defaultCondition = {
  field: '',
  operator: '',
  values: [],
  timeOperator: '',
  timeValue: '',
  numberValue: 0
}

export const useFilters = (initialFilters: FilterGroup[] = []) => {
  const [filterGroups, setFilterGroups] = useState<FilterGroup[]>(
    initialFilters.length > 0
      ? initialFilters
      : [
          {
            operator: 'AND',
            conditions: [{ ...defaultCondition }]
          }
        ]
  )

  const addFilterGroup = () => {
    setFilterGroups([
      ...filterGroups,
      {
        operator: 'AND',
        conditions: [{ ...defaultCondition }]
      }
    ])
  }

  const addCondition = (groupIndex: number) => {
    const newGroups = [...filterGroups]
    newGroups[groupIndex].conditions.push({ ...defaultCondition })
    setFilterGroups(newGroups)
  }

  const removeFilterGroup = (groupIndex: number) => {
    setFilterGroups(filterGroups.filter((_, index) => index !== groupIndex))
  }

  const removeCondition = (groupIndex: number, conditionIndex: number) => {
    const newGroups = [...filterGroups]
    if (newGroups[groupIndex].conditions.length > 1) {
      newGroups[groupIndex].conditions.splice(conditionIndex, 1)
      setFilterGroups(newGroups)
    }
  }

  const updateCondition = (
    groupIndex: number,
    conditionIndex: number,
    field: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value: any
  ) => {
    const newGroups = [...filterGroups]
    const condition = newGroups[groupIndex].conditions[conditionIndex]

    // Reset condition when field changes
    if (field === 'field') {
      newGroups[groupIndex].conditions[conditionIndex] = {
        ...defaultCondition,
        field: value
      }
    } else {
      condition[field] = value
    }

    setFilterGroups(newGroups)
  }

  return {
    filterGroups,
    addFilterGroup,
    addCondition,
    removeFilterGroup,
    removeCondition,
    updateCondition
  }
}