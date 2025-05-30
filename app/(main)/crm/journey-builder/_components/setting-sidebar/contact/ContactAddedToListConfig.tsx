import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { ContactAddedToListSettings } from '@/types/journeyNodeConfigs'
import { Info, X } from 'lucide-react'

interface ContactAddedToListConfigProps {
  nodeId: string
  initialSettings?: ContactAddedToListSettings
  onClose: () => void
}

export const ContactAddedToListConfig: React.FC<
  ContactAddedToListConfigProps
> = ({ nodeId, initialSettings, onClose }) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<ContactAddedToListSettings>(
    initialSettings || {
      type: 'contact_added_to_list',
      listId: ''
    }
  )

  const handleListChange = (listId: string) => {
    const newSettings = {
      ...settings,
      listId
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'contact_added_to_list',
      listId: newSettings.listId
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
              <svg width='24' height='24' viewBox='0 0 24 24' fill='none'>
                <path
                  d='M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z'
                  fill='#9E1D4C'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Contact added to list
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
            Kick off this journey whenever a contact is added to a specific
            list.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                List
              </label>
              <Select value={settings.listId} onValueChange={handleListChange}>
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='list1'>Marketing Contacts</SelectItem>
                  <SelectItem value='list2'>Newsletter Subscribers</SelectItem>
                  <SelectItem value='list3'>Trial Users</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className='rounded-md bg-blue-50 p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <Info className='h-5 w-5 text-blue-400' />
                </div>
                <div className='ml-3'>
                  <p className='text-sm text-blue-700'>
                    This trigger only considers the contacts added to the list
                    after the Journey is activated.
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
              // Handle save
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
