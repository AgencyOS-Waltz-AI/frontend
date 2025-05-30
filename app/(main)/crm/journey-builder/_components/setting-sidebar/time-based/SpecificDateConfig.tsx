import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { Info, X, Calendar } from 'lucide-react'
import { FilterGroup } from '../modals/contact-filters/types'
import { ContactFiltersModal } from '../modals/contact-filters/ContactFiltersModal'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'

interface SpecificDateSettings {
  type: 'specific_date'
  triggerType: 'birthday' | 'anniversary' | 'custom'
  dateTime: string
  timezone: string
  filterGroups?: FilterGroup[]
}

interface SpecificDateConfigProps {
  nodeId: string
  initialSettings?: SpecificDateSettings
  onClose: () => void
}

export const SpecificDateConfig: React.FC<SpecificDateConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<SpecificDateSettings>(
    initialSettings || {
      type: 'specific_date',
      triggerType: 'birthday',
      dateTime: '',
      timezone: '(GMT-4:00) New York'
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateType: newSettings.triggerType,
      dateTime: newSettings.dateTime,
      timezone: newSettings.timezone,
      filterGroups: newSettings.filterGroups
    })
    setIsFiltersModalOpen(false)
  }

  const handleTriggerTypeChange = (
    triggerType: 'birthday' | 'anniversary' | 'custom'
  ) => {
    const newSettings = {
      ...settings,
      triggerType
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateType: newSettings.triggerType,
      dateTime: newSettings.dateTime,
      timezone: newSettings.timezone,
      filterGroups: newSettings.filterGroups
    })
  }

  const handleDateTimeChange = (dateTime: string) => {
    const newSettings = {
      ...settings,
      dateTime
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateType: settings.triggerType,
      dateTime: newSettings.dateTime,
      timezone: settings.timezone,
      filterGroups: settings.filterGroups
    })
  }

  const handleTimezoneChange = (timezone: string) => {
    const newSettings = {
      ...settings,
      timezone
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateType: settings.triggerType,
      dateTime: settings.dateTime,
      timezone: newSettings.timezone,
      filterGroups: settings.filterGroups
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
                  d='M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z'
                  stroke='#9E1D4C'
                  strokeWidth='1.5'
                  strokeMiterlimit='10'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
            <div>
              <h2 className='text-xl font-medium text-gray-900'>
                Specific date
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
            Use this trigger for annual events like birthdays, anniversaries,
            and special occasions. Contacts will enter the journey on the date
            you specify here each year.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Trigger type
              </label>
              <Select
                value={settings.triggerType}
                onValueChange={handleTriggerTypeChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='birthday'>Birthday</SelectItem>
                  <SelectItem value='anniversary'>Anniversary</SelectItem>
                  <SelectItem value='custom'>Custom Date</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Date & Time
              </label>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='dd/mm/yyyy hh:mm'
                  value={settings.dateTime}
                  onChange={e => handleDateTimeChange(e.target.value)}
                  className='w-full rounded-md border border-gray-300 px-3 py-2 pr-10 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                />
                <div className='absolute right-3 top-1/2 -translate-y-1/2'>
                  <Calendar className='h-5 w-5 text-gray-400' />
                </div>
              </div>
            </div>

            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Time zone
              </label>
              <Select
                value={settings.timezone}
                onValueChange={handleTimezoneChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select timezone' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='(GMT-4:00) New York'>
                    (GMT-4:00) New York
                  </SelectItem>
                  {/* Add more timezone options */}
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
                <button
                  onClick={() => setIsFiltersModalOpen(true)}
                  className='rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700'
                >
                  {(settings.filterGroups || []).length > 0 ? 'Edit' : 'Add'}
                </button>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>

              {(settings.filterGroups || []).length > 0 && (
                <div className='mt-2 text-sm text-gray-600'>
                  {(settings.filterGroups || []).length} filter group(s) applied
                </div>
              )}
            </div>

            {/* Info Box */}
            <div className='rounded-md bg-blue-50 p-4'>
              <div className='flex'>
                <div className='flex-shrink-0'>
                  <Info className='h-5 w-5 text-blue-400' />
                </div>
                <div className='ml-3'>
                  <p className='text-sm text-blue-700'>
                    Set up filters for your specific date. Contacts matching
                    these filters will take the Yes branch. Everyone else will
                    take the No branch.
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

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
