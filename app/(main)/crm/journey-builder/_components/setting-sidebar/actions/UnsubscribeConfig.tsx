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

interface UnsubscribeSettings {
  type: 'unsubscribe'
  action: 'unsubscribe'
}

interface UnsubscribeConfigProps {
  nodeId: string
  initialSettings?: UnsubscribeSettings
  onClose: () => void
}

export const UnsubscribeConfig: React.FC<UnsubscribeConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings] = React.useState<UnsubscribeSettings>(
    initialSettings || {
      type: 'unsubscribe',
      action: 'unsubscribe'
    }
  )

  const handleSave = () => {
    updateNodeSettings(nodeId, {
      actionType: 'unsubscribe',
      nodeId,
      action: settings.action
    })
    onClose()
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
                  d="M2 6C2 4.34315 3.34315 3 5 3H19C20.6569 3 22 4.34315 22 6V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V6ZM5 5C4.44772 5 4 5.44772 4 6V6.33105L12 11.4916L20 6.33105V6C20 5.44772 19.5523 5 19 5H5ZM20 8.99481L13.3994 13.6079C12.8819 13.9372 12.1181 13.9372 11.6006 13.6079L4 8.9948V18C4 18.5523 4.44772 19 5 19H19C19.5523 19 20 18.5523 20 18V8.99481Z"
                  fill="#1D4ED8"
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Unsubscribe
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
            Contacts will be unsubscribed from marketing emails after this journey point
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Action*
              </label>
              <Select 
                value={settings.action} 
                onValueChange={() => {}}
                disabled
              >
                <SelectTrigger>
                  <SelectValue placeholder='Unsubscribe' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='unsubscribe'>Unsubscribe</SelectItem>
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
            onClick={handleSave}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}