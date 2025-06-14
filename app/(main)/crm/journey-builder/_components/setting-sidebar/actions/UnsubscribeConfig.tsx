import React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Header } from './components/Header'

interface UnsubscribeSettings {
  type: 'unsubscribed'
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
      type: 'unsubscribed',
      action: 'unsubscribe'
    }
  )

  const handleSave = () => {
    updateNodeSettings(nodeId, {
      actionType: 'unsubscribed',
      nodeId,
      action: settings.action
    })
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Unsubscribe'
        icon='/images/mail-remove-action.svg'
        onClose={onClose}
      />

      {/* Content */}
      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Contacts will be unsubscribed from marketing emails after this
            journey point
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Action*
              </label>
              <Select value={settings.action} onValueChange={() => {}}>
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
