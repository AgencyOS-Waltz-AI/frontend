import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Info, X } from 'lucide-react'

interface TagAddedRemovedConfigProps {
  nodeId: string
  initialSettings?: {
    type: 'tag_added_removed'
    tagId: string
    action: 'added' | 'removed'
  }
  onClose: () => void
}

export const TagAddedRemovedConfig: React.FC<TagAddedRemovedConfigProps> = ({
  nodeId,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<{
    type: 'tag_added_removed'
    tagId: string
    action: 'added' | 'removed'
  }>({
    type: 'tag_added_removed',
    tagId: '',
    action: 'added'
  })

  const handleTagChange = (tagId: string) => {
    const newSettings = {
      ...settings,
      tagId
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      configuration: newSettings,
      nodeId
    })
  }

  const handleActionChange = (action: 'added' | 'removed') => {
    const newSettings = {
      ...settings,
      action
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'tag_added_removed',
      configuration: newSettings,
      nodeId
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
              <svg
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M3 8.25V15.75C3 16.9926 4.00736 18 5.25 18H14.25C15.4926 18 16.5 16.9926 16.5 15.75V8.25C16.5 7.00736 15.4926 6 14.25 6H5.25C4.00736 6 3 7.00736 3 8.25Z'
                  fill='#9E1D4C'
                />
                <path
                  d='M18 8.25V15.75C18 17.8211 16.3211 19.5 14.25 19.5H5.25C3.17893 19.5 1.5 17.8211 1.5 15.75V8.25C1.5 6.17893 3.17893 4.5 5.25 4.5H14.25C16.3211 4.5 18 6.17893 18 8.25Z'
                  stroke='#9E1D4C'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
                <path
                  d='M22.5 9L22.5 15'
                  stroke='#9E1D4C'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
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
            Starts this journey whenever a specific tag is applied to / removed
            from a contact
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Tag
              </label>
              <Select value={settings.tagId} onValueChange={handleTagChange}>
                <SelectTrigger>
                  <SelectValue placeholder='Select tag or create new one' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='tag1'>VIP Customer</SelectItem>
                  <SelectItem value='tag2'>Newsletter Subscriber</SelectItem>
                  <SelectItem value='tag3'>High Value</SelectItem>
                </SelectContent>
              </Select>
              <p className='mt-1 text-sm text-gray-600'>
                The tag added to a contact
              </p>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Action
              </label>
              <Select
                value={settings.action}
                onValueChange={handleActionChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='added'>Tag is added</SelectItem>
                  <SelectItem value='removed'>Tag is removed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Contact Filters Section */}
            <div className='rounded-lg border border-gray-200 p-4'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <svg width='20' height='20' viewBox='0 0 20 20' fill='none'>
                    <path
                      d='M2.5 6.66667H17.5M6.66667 10H13.3333M9.16667 13.3333H10.8333'
                      stroke='currentColor'
                      strokeWidth='1.67'
                      strokeLinecap='round'
                    />
                  </svg>
                  <span className='font-medium text-gray-900'>
                    Contact filters
                  </span>
                </div>
                <button className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'>
                  Add
                </button>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>
            </div>

            {/* Info Box */}
            <div className='rounded-md bg-blue-50 p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <Info className='h-5 w-5 text-blue-400' />
                </div>
                <div className='ml-3'>
                  <p className='text-sm text-blue-700'>
                    Set up filters for your tag. Contacts matching these filters
                    will take the Yes branch. Everyone else will take the No
                    branch.
                  </p>
                </div>
              </div>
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
            onClick={() => {
              onClose()
            }}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
