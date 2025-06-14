// app/(main)/crm/journey-builder/_components/setting-sidebar/modals/if-else-filters-modal/types.ts
export interface FilterValue {
    value: string
    label: string
  }
  
  export type FieldType = 'contact' | 'email'
  
  export interface FieldOption {
    value: string
    label: string
    type: FieldType
    group: string
  }
  
  export interface FilterCondition {
    [key: string]: string | number | FilterValue[] | undefined
    field: string
    operator: string
    values?: FilterValue[]
    timeOperator?: string
    timeValue?: string
    timeUnit?: string
    numberValue?: number
  }
  
  export interface FilterGroup {
    operator: 'AND' | 'OR'
    conditions: FilterCondition[]
  }
  
  export interface IfElseFiltersModalProps {
    isOpen: boolean
    onClose: () => void
    onApply: (filterGroups: FilterGroup[]) => void
    initialFilters?: FilterGroup[]
  }