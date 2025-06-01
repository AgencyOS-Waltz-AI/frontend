import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { X } from 'lucide-react'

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
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.28 20.25H17C19.76 20.25 22 18.01 22 15.25V8.75C22 5.99 19.76 3.75 17 3.75H10.28C8.86999 3.75 7.52999 4.34 6.57999 5.39L3.04999 9.27C1.63999 10.82 1.63999 13.18 3.04999 14.73L6.57999 18.61C7.52999 19.66 8.86999 20.25 10.28 20.25Z"
                  stroke="#1D4ED8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Tag added/removed
              </h2>
              <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className='rounded-full bg-gray-100 p-2 hover:bg-gray-200'
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Applies or removes one or more tags on a contact to update their profile.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Tag*
              </label>
              <Select 
                value={settings.tagId} 
                onValueChange={(value) => handleSettingsChange({ tagId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select tag or create new one' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='tag1'>Customer</SelectItem>
                  <SelectItem value='tag2'>VIP</SelectItem>
                  <SelectItem value='tag3'>Newsletter Subscriber</SelectItem>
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

      {/* Footer */}
      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}