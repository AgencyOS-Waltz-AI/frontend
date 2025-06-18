import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import Footer from './components/Footer'
import { Header } from './components/Header'
import { useTags } from '@/hooks/business-logic-hooks/useTags'
import SidebarLoader from '../Loader'

interface TagUntagSettings {
  type: 'tag_untag'
  tagId: string
  action: 'added' | 'removed'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filterGroups: any
}

interface TagUntagConfigProps {
  nodeId: string
  initialSettings?: TagUntagSettings
  onClose: () => void
}

export const TagUntagConfig: React.FC<TagUntagConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const { tags, isLoading } = useTags(true)
  const [settings, setSettings] = React.useState<TagUntagSettings>(
    initialSettings || {
      type: 'tag_untag',
      tagId: '',
      action: 'added',
      filterGroups: []
    }
  )

  const handleSettingsChange = (newSettings: Partial<TagUntagSettings>) => {
    const updatedSettings = {
      ...settings,
      ...newSettings
    }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      actionType: 'tag_untag',
      nodeId,
      tagId: updatedSettings.tagId,
      action: updatedSettings.action
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Tag/Untag'
        icon='/images/tag-action.svg'
        onClose={onClose}
      />

      {isLoading ? (
        <div className='flex-1'>
          <SidebarLoader message='Loading tags...' />
        </div>
      ) : (
        <>
          {/* Content */}
          <div className='flex-1 overflow-y-auto p-6'>
            <div className='space-y-6'>
              <p className='text-base text-gray-600'>
                Applies or removes one or more tags on a contact to update their
                profile.
              </p>

              <div className='space-y-4'>
                <div>
                  <label className='mb-2 block text-base font-medium text-gray-700'>
                    Tag*
                  </label>
                  <Select
                    value={settings.tagId}
                    onValueChange={value =>
                      handleSettingsChange({ tagId: value })
                    }
                    disabled={isLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select tag or create new one' />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value='loading' disabled>
                          Loading tags...
                        </SelectItem>
                      ) : (
                        tags?.map(tag => (
                          <SelectItem key={tag.id} value={tag.id}>
                            {tag.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className='mb-2 block text-base font-medium text-gray-700'>
                    Action*
                  </label>
                  <Select
                    value={settings.action}
                    onValueChange={(value: 'added' | 'removed') =>
                      handleSettingsChange({ action: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='added'>Add tag</SelectItem>
                      <SelectItem value='removed'>Remove tag</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          <Footer onClose={onClose} />
        </>
      )}
    </div>
  )
}
