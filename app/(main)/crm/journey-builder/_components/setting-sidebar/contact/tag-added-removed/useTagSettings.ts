import { useState, useEffect } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { TagSettings } from './types'
import { FilterGroup } from '../../modals/contact-filters/types'

export const useTagSettings = (
  nodeId: string,
  initialSettings?: TagSettings
) => {
  const { updateNodeSettings } = useJourney()
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)

  const [settings, setSettings] = useState<TagSettings>(
    initialSettings || {
      type: 'tag_added_removed',
      tagId: '',
      action: 'added',
      filterGroups: []
    }
  )

  const [tempSettings, setTempSettings] = useState<TagSettings>(settings)

  // Add this useEffect to debug state changes
  useEffect(() => {
    console.log('tempSettings updated:', tempSettings)
  }, [tempSettings])

  const handleTagChange = (tagId: string) => {
    setTempSettings(prev => ({ ...prev, tagId }))
  }

  const handleActionChange = (action: 'added' | 'removed') => {
    setTempSettings(prev => ({ ...prev, action }))
  }

  const handleFiltersApply = (filters: FilterGroup[]) => {
    const newSettings = {
      ...tempSettings,
      filterGroups: filters
    }
    setTempSettings(newSettings)
    setIsFiltersModalOpen(false)
  }

  const handleDeleteFilters = () => {
    // Clear all filters
    setTempSettings(prev => ({ ...prev, filterGroups: [] }))
  }

  const handleSave = () => {
    setSettings(tempSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      nodeId,
      tagId: tempSettings.tagId,
      action: tempSettings.action,
      filterGroups: tempSettings.filterGroups
    })
  }

  const handleCancel = () => {
    setTempSettings(settings)
  }

  return {
    settings: tempSettings,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleTagChange,
    handleActionChange,
    handleFiltersApply,
    handleDeleteFilters,
    handleSave,
    handleCancel
  }
}
