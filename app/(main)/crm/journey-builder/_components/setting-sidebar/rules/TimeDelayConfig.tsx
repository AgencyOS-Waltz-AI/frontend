import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Info, X } from 'lucide-react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

interface TimeDelaySettings {
  type: 'time_delay'
  delay: {
    duration: number
    unit: 'minutes' | 'hours' | 'days' | 'weeks'
  }
}

interface TimeDelayConfigProps {
  nodeId: string
  initialSettings?: TimeDelaySettings
  onClose: () => void
}

export const TimeDelayConfig: React.FC<TimeDelayConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<TimeDelaySettings>(
    initialSettings || {
      type: 'time_delay',
      delay: {
        duration: 2,
        unit: 'days'
      }
    }
  )

  const timeUnitOptions = [
    { value: 'minutes', label: 'Minutes' },
    { value: 'hours', label: 'Hours' },
    { value: 'days', label: 'Days' },
    { value: 'weeks', label: 'Weeks' }
  ]

  const handleDurationChange = (duration: number) => {
    setSettings({
      ...settings,
      delay: {
        ...settings.delay,
        duration
      }
    })
  }

  const handleUnitChange = (unit: 'minutes' | 'hours' | 'days' | 'weeks') => {
    setSettings({
      ...settings,
      delay: {
        ...settings.delay,
        unit
      }
    })
  }

  const handleSave = () => {
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'time_delay',
      delay: {
        duration: settings.delay.duration,
        unit: settings.delay.unit
      }
    })
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <div className='border-b p-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
              <div className='text-2xl text-orange-700'>L</div>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>Time delay</h2>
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
            Choose how long a contact will be delayed from moving forward.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Wait for
              </label>
              <div className='flex gap-4'>
                <div className='flex-1'>
                  <input
                    type='number'
                    value={settings.delay.duration}
                    onChange={e =>
                      handleDurationChange(parseInt(e.target.value))
                    }
                    className='w-full rounded-lg bg-gray-50 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500'
                  />
                </div>
                <div className='flex-1'>
                  <Select
                    value={settings.delay.unit}
                    onValueChange={value =>
                      handleUnitChange(
                        value as 'minutes' | 'hours' | 'days' | 'weeks'
                      )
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
            </div>

            <div className='rounded-lg bg-blue-50 p-4'>
              <div className='flex items-center gap-2'>
                <Info className='h-5 w-5 text-blue-500' />
                <p className='text-sm text-blue-700'>
                  A one-month period is equivalent to 30 days
                </p>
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
