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

interface EmailNotOpenedSettings {
  type: 'email_not_opened'
  emailCampaignId: string
  waitTime: number
  waitTimeUnit: 'hours' | 'days' | 'weeks'
}

interface EmailNotOpenedConfigProps {
  nodeId: string
  initialSettings?: EmailNotOpenedSettings
  onClose: () => void
}

export const EmailNotOpenedConfig: React.FC<EmailNotOpenedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<EmailNotOpenedSettings>(
    initialSettings || {
      type: 'email_not_opened',
      emailCampaignId: '',
      waitTime: 1,
      waitTimeUnit: 'hours'
    }
  )

  const handleCampaignChange = (emailCampaignId: string) => {
    const newSettings = { ...settings, emailCampaignId }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_not_opened',
      configuration: newSettings,
      nodeId
    })
  }

  const handleWaitTimeChange = (value: string) => {
    const waitTime = parseInt(value) || 1
    const newSettings = { ...settings, waitTime }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_not_opened',
      configuration: newSettings,
      nodeId
    })
  }

  const handleWaitTimeUnitChange = (
    waitTimeUnit: 'hours' | 'days' | 'weeks'
  ) => {
    const newSettings = { ...settings, waitTimeUnit }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_not_opened',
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
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M2 6C2 4.34315 3.34315 3 5 3H19C20.6569 3 22 4.34315 22 6V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V6ZM5 5C4.44772 5 4 5.44772 4 6V6.33105L12 11.4916L20 6.33105V6C20 5.44772 19.5523 5 19 5H5ZM20 8.99481L13.3994 13.6079C12.8819 13.9372 12.1181 13.9372 11.6006 13.6079L4 8.9948V18C4 18.5523 4.44772 19 5 19H19C19.5523 19 20 18.5523 20 18V8.99481Z'
                  fill='#9E1D4C'
                />
                <path
                  d='M20 4L5 19'
                  stroke='#9E1D4C'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Email not opened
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
          <div>
            <h3 className='text-base font-medium text-gray-900'>
              Unopened wait time
            </h3>
            <p className='text-base text-gray-600'>
              If a contact does not open the email before the wait time expires,
              they will promptly proceed to the next step in their journey.
            </p>
          </div>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Email campaign
              </label>
              <Select
                value={settings.emailCampaignId}
                onValueChange={handleCampaignChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='campaign1'>Welcome Series</SelectItem>
                  <SelectItem value='campaign2'>Newsletter</SelectItem>
                  <SelectItem value='campaign3'>Product Updates</SelectItem>
                </SelectContent>
              </Select>
              <p className='mt-1 text-sm text-gray-600'>
                The email campaign not opened
              </p>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Wait for
              </label>
              <div className='grid grid-cols-2 gap-4'>
                <input
                  type='number'
                  value={settings.waitTime}
                  onChange={e => handleWaitTimeChange(e.target.value)}
                  min={1}
                  className='rounded-md border border-gray-300 px-3 py-2'
                />
                <Select
                  value={settings.waitTimeUnit}
                  onValueChange={handleWaitTimeUnitChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='hours'>Hours</SelectItem>
                    <SelectItem value='days'>Days</SelectItem>
                    <SelectItem value='weeks'>Weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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
                    Set up filters for your email. Contacts matching these
                    filters will take the Yes branch. Everyone else will take
                    the No branch.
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
