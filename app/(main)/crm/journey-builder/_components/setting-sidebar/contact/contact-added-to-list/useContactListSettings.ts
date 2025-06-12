import { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { ContactAddedToListSettings } from '@/types/journeyNodeConfigs'

export const useContactListSettings = (
  nodeId: string,
  initialSettings?: ContactAddedToListSettings
) => {
  const { updateNodeSettings } = useJourney()

  // Permanent state that reflects the actual node settings
  const [settings, setSettings] = useState<ContactAddedToListSettings>(
    initialSettings || {
      type: 'contact_added',
      listIds: []
    }
  )

  // Temporary state for handling unsaved changes
  const [tempSettings, setTempSettings] = useState<ContactAddedToListSettings>(
    initialSettings || {
      type: 'contact_added',
      listIds: []
    }
  )

  const handleListChange = (listIds: string[]) => {
    setTempSettings(prev => ({
      ...prev,
      listIds
    }))
  }

  const handleSave = () => {
    setSettings(tempSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'CONTACT_ADDED',
      listIds: tempSettings.listIds
    })
  }

  const handleCancel = () => {
    // Reset temporary settings to match current settings
    setTempSettings(settings)
  }

  return {
    settings: tempSettings, // Use temporary settings for display
    handleListChange,
    handleSave,
    handleCancel
  }
}
