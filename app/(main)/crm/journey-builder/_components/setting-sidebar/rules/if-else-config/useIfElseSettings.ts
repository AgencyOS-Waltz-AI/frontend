// useIfElseSettings.ts
import { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { FilterGroup, IfElseSettings } from './types'

export const useIfElseSettings = (
  nodeId: string,
  initialSettings?: IfElseSettings,
  onClose?: () => void
) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<IfElseSettings>(
    initialSettings || {
      type: 'if_else',
      filterGroups: []
    }
  )
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSave = () => {
    const flattenedConditions = settings.filterGroups.flatMap(group =>
      group.conditions.map(condition => ({
        field: condition.field,
        operator: condition.operator,
        value: condition.values.map(v => v.value),
        timeOperator: condition.timeOperator,
        timeValue: condition.timeValue,
        numberValue: condition.numberValue
      }))
    )

    updateNodeSettings(nodeId, {
      actionType: 'if_else',
      configuration: {
        type: 'if_else',
        conditions: flattenedConditions
      }
    })
    onClose?.()
  }

  const handleSaveFilters = (newFilterGroups: FilterGroup[]) => {
    console.log('hi')
    setSettings(prev => ({
      ...prev,
      filterGroups: newFilterGroups
    }))
    setIsModalOpen(false)
  }

  return {
    settings,
    isModalOpen,
    setIsModalOpen,
    handleSave,
    handleSaveFilters,
    filterGroups: settings.filterGroups
  }
}
