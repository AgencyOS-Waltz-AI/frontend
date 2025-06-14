import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Info, X } from 'lucide-react'
import { WaitForTriggerSettings } from '@/types/journeyNodeConfigs'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

interface WaitForTriggerConfigProps {
  nodeId: string
  initialSettings?: WaitForTriggerSettings
  onClose: () => void
}

export const WaitForTriggerConfig: React.FC<WaitForTriggerConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  // Use a separate tempSettings state to hold changes until saved
  const [tempSettings, setTempSettings] = useState<WaitForTriggerSettings>(
    initialSettings || {
      type: 'wait_for_trigger',
      triggerType: '',
      timeLimit: {
        enabled: false,
        duration: 2,
        unit: 'days'
      }
    }
  )

  const timeUnitOptions = [
    { value: 'minutes', label: 'Minutes' },
    { value: 'hours', label: 'Hours' },
    { value: 'days', label: 'Days' }
  ]

  const triggerOptions = [
    { value: 'CONTACT_ADDED', label: 'Contact Added' },
    { value: 'TAG_ADDED_REMOVED', label: 'Tag Added and Removed' },
    { value: 'EMAIL_OPENED', label: 'Email Opened' },
    // { value: 'EMAIL_NOT_OPENED', label: 'Email Not Opened' },
    { value: 'LINK_CLICKED', label: 'Link Clicked in an Email' },
    // { value: 'EMAIL_REPLIED', label: 'Email Replied' },
    { value: 'EMAIL_BOUNCED', label: 'Email Not Delivered' },
    { value: 'EMAIL_UNSUBSCRIBED', label: 'Unsubscribe from Emails' },
    // Add more trigger options as needed
  ]

  // Handle saving settings
  const handleSave = () => {
    // Save settings to the node
    updateNodeSettings(nodeId, {
      ...tempSettings,
      nodeId,
      ruleType: 'wait_for_trigger'
    })
    onClose()
  }

  // Handle canceling changes
  const handleCancel = () => {
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
              <svg width='24' height='24' viewBox='0 0 24 24' fill='none'>
                <path
                  d='M12 6v6l4 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z'
                  stroke='#C2410C'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Wait for trigger
              </h2>
              <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
            </div>
          </div>
          <button
            onClick={handleCancel}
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
            Holds contact at this step until they fire a specific event (your
            chosen trigger) or until a timeout expires.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Trigger<span className='text-red-500'>*</span>
              </label>
              <Select
                value={tempSettings.triggerType}
                onValueChange={value =>
                  setTempSettings({ ...tempSettings, triggerType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  {triggerOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className='mb-4 flex items-center justify-between'>
                <label className='text-base font-medium text-gray-700'>
                  Set a time limit
                </label>
                <Switch
                  checked={tempSettings.timeLimit.enabled}
                  onCheckedChange={checked =>
                    setTempSettings({
                      ...tempSettings,
                      timeLimit: { ...tempSettings.timeLimit, enabled: checked }
                    })
                  }
                />
              </div>

              {tempSettings.timeLimit.enabled && (
                <>
                  <div className='mb-4 flex gap-4'>
                    <div className='flex-1'>
                      <label className='mb-2 block text-base font-medium text-gray-700'>
                        Wait time<span className='text-red-500'>*</span>
                      </label>
                      <div className='relative rounded-lg bg-gray-50'>
                        <input
                          type='number'
                          value={tempSettings.timeLimit.duration}
                          onChange={e =>
                            setTempSettings({
                              ...tempSettings,
                              timeLimit: {
                                ...tempSettings.timeLimit,
                                duration: parseInt(e.target.value) || 1
                              }
                            })
                          }
                          className='w-full rounded-lg bg-gray-50 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                      </div>
                    </div>
                    <div className='flex-1'>
                      <label className='mb-2 block text-base font-medium text-gray-700'>
                        Unit
                      </label>
                      <Select
                        value={tempSettings.timeLimit.unit}
                        onValueChange={value =>
                          setTempSettings({
                            ...tempSettings,
                            timeLimit: {
                              ...tempSettings.timeLimit,
                              unit: value as 'minutes' | 'hours' | 'days'
                            }
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='Select' />
                        </SelectTrigger>
                        <SelectContent>
                          {timeUnitOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className='rounded-lg bg-blue-50 p-4'>
                    <div className='flex items-center gap-2'>
                      <Info className='h-5 w-5 text-blue-500' />
                      <p className='text-sm text-blue-700'>
                        A one-month period is equivalent to 30 days
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={handleCancel}
            className='rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className='rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
