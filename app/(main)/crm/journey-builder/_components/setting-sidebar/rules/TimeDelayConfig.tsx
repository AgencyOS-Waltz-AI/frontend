import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

interface TimeDelaySettings {
  type: 'time_delay'
  delay: {
    duration: number
    unit: 'minutes' | 'hours' | 'days'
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
    { value: 'days', label: 'Days' }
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

  const handleUnitChange = (unit: 'minutes' | 'hours' | 'days') => {
    setSettings({
      ...settings,
      delay: {
        ...settings.delay,
        unit
      }
    })
  }

  const handleSaveClick = () => {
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

  const handleCloseClick = () => {
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Time Delay'
        icon='/images/clock-rule.svg'
        onClose={handleCloseClick}
      />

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
                    className='w-full rounded-lg border px-3 py-2 text-gray-900 focus:outline-none'
                  />
                </div>
                <div className='flex-1'>
                  <Select
                    value={settings.delay.unit}
                    onValueChange={value =>
                      handleUnitChange(value as 'minutes' | 'hours' | 'days')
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
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer onClose={handleCloseClick} onSave={handleSaveClick} />
    </div>
  )
}
