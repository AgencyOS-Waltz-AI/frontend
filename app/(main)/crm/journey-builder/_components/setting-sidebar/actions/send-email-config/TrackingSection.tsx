import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { SendEmailSettings } from './types'

interface TrackingSectionProps {
  settings: SendEmailSettings
  handleSettingsChange: (newSettings: Partial<SendEmailSettings>) => void
}

export const TrackingSection: React.FC<TrackingSectionProps> = ({
  settings,
  handleSettingsChange
}) => {
  return (
    <div className='border-t border-gray-200 pt-6'>
      <h2 className='text-lg font-semibold text-gray-800'>
        Settings & Tracking
      </h2>
      <div className='mt-4 space-y-4'>
        {/* Track Clicks Checkbox */}
        <div className='flex items-start'>
          <Checkbox
            id='track-clicks'
            checked={settings.trackClicks}
            onCheckedChange={checked =>
              handleSettingsChange({ trackClicks: Boolean(checked) })
            }
            className='h-5 w-5 rounded-md border-gray-300 text-[#FE6434] focus:ring-[#FE6434]'
          />
          <div className='ml-3'>
            <label
              htmlFor='track-clicks'
              className='cursor-pointer text-sm font-medium text-gray-800'
            >
              Track clicks
            </label>
            <p className='mt-0.5 text-xs text-gray-600'>
              Discover which email links were clicked, how many times they were
              clicked, and who did the clicking.
            </p>
          </div>
        </div>

        {/* Track Opens Checkbox */}
        <div className='flex items-start'>
          <Checkbox
            id='track-opens'
            checked={settings.trackOpens}
            onCheckedChange={checked =>
              handleSettingsChange({ trackOpens: Boolean(checked) })
            }
            className='h-5 w-5 rounded-md border-gray-300 text-[#FE6434] focus:ring-[#FE6434]'
          />
          <div className='ml-3'>
            <label
              htmlFor='track-opens'
              className='cursor-pointer text-sm font-medium text-gray-800'
            >
              Track opens
            </label>
            <p className='mt-0.5 text-xs text-gray-600'>
              Discover who opens your emails by tracking the number of times an
              invisible web beacon embedded in the email is downloaded.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
