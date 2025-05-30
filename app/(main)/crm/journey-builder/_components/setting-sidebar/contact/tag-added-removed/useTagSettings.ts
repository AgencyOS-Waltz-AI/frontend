import { useState } from 'react'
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

  const handleTagChange = (tagId: string) => {
    const newSettings = { ...settings, tagId }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      nodeId,
      tagId: newSettings.tagId,
      tagAction: newSettings.action
    })
  }

  const handleActionChange = (action: 'added' | 'removed') => {
    const newSettings = { ...settings, action }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      nodeId,
      tagId: newSettings.tagId,
      tagAction: action
    })
  }

  const handleFiltersApply = (filters: FilterGroup[]) => {
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      nodeId,
      tagId: newSettings.tagId,
      tagAction: newSettings.action
    })
    setIsFiltersModalOpen(false)
  }

  return {
    settings,
    isFiltersModalOpen,
    setIsFiltersModalOpen,
    handleTagChange,
    handleActionChange,
    handleFiltersApply
  }
}
