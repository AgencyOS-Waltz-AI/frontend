export interface FilterValue {
  value: string
  label: string
}

export interface FilterCondition {
  [key: string]: string | number | FilterValue[] | undefined
  field: string
  operator: string
  values: FilterValue[]
  timeOperator?: string
  timeValue?: string
  numberValue?: number
}

export interface FilterGroup {
  operator: 'AND' | 'OR'
  conditions: FilterCondition[]
}

export interface IfElseSettings {
  type: 'if_else'
  filterGroups: FilterGroup[]
}

export interface IfElseConfigProps {
  nodeId: string
  initialSettings?: IfElseSettings
  onClose: () => void
}

export interface IfElseConditionsModalProps {
  isOpen: boolean
  onClose: () => void
  onSaveCondition: (conditions: FilterGroup[]) => void
  initialConditions?: FilterGroup[]
}
