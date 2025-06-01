import { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { FormSubmissionSettings } from './types'
import { FilterGroup } from '../../modals/contact-filters/types'

export const useFormSubmission = (
  nodeId: string,
  initialSettings?: FormSubmissionSettings
) => {
  const { updateNodeSettings } = useJourney()
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const [settings, setSettings] = useState({
    ...initialSettings,
    formId: initialSettings?.formId || '',
    filterGroups: initialSettings?.filterGroups || []
  })

  const handleFormChange = (formId: string) => {
    const newSettings = {
      ...settings,
      type: 'form_submission' as const,
      formId
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'form_submission',
      nodeId,
      formId: newSettings.formId,
      filterGroups: newSettings.filterGroups
    })
  }

  const handleFiltersApply = (filterGroups: FilterGroup[]) => {
    setSettings({
      ...settings,
      filterGroups
    })
    setIsFiltersModalOpen(false)
  }

  return {
    settings,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleFormChange,
    handleFiltersApply
  }
}
