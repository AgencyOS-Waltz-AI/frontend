import React, { useState, useEffect } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { FilterGroup } from '../modals/contact-filters/types'
import { ContactFiltersModal } from '../modals/contact-filters/ContactFiltersModal'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { Header } from '../components/Header'
import { InfoBox } from '../components/InfoBox'
import { Footer } from '../components/Footer'
import { Calendar } from 'lucide-react'

interface SpecificDateSettings {
  type: 'specific_date'
  dateTime: string
  timezone: string
  filterGroups?: FilterGroup[]
}

interface SpecificDateConfigProps {
  nodeId: string
  initialSettings?: SpecificDateSettings
  onClose: () => void
}

// Format ISO to dd/mm/yyyy hh:mm
const formatDateForInput = (iso: string): string => {
  if (!iso) return ''
  const date = new Date(iso)
  if (isNaN(date.getTime())) return ''
  const pad = (n: number) => n.toString().padStart(2, '0')

  return `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}/${date.getUTCFullYear()} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`
}

// Convert dd/mm/yyyy hh:mm to ISO
const parseInputToISO = (input: string): string | null => {
  const match = input.match(/^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/)
  if (!match) return null

  const [_, dd, mm, yyyy, hh, min] = match

  const localDate = new Date(
    Date.UTC(
      parseInt(yyyy, 10),
      parseInt(mm, 10) - 1,
      parseInt(dd, 10),
      parseInt(hh, 10),
      parseInt(min, 10)
    )
  )

  return isNaN(localDate.getTime()) ? null : localDate.toISOString()
}

export const SpecificDateConfig: React.FC<SpecificDateConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<SpecificDateSettings>(
    initialSettings || {
      type: 'specific_date',
      dateTime: '',
      timezone: '(GMT-4:00) New York'
    }
  )
  console.log('date time: ', initialSettings?.dateTime)

  const [dateTimeInput, setDateTimeInput] = useState<string>(
    formatDateForInput(initialSettings?.dateTime || '')
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  useEffect(() => {
    if (initialSettings?.dateTime) {
      setDateTimeInput(formatDateForInput(initialSettings.dateTime))
    }
  }, [initialSettings?.dateTime])

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)

    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateTime: newSettings.dateTime,
      timezone: newSettings.timezone,
      filterGroups: newSettings.filterGroups
    })
    setIsFiltersModalOpen(false)
  }

  const handleDateTimeInputChange = (input: string) => {
    setDateTimeInput(input)

    const isoString = parseInputToISO(input)
    if (isoString) {
      const newSettings = {
        ...settings,
        dateTime: isoString
      }
      setSettings(newSettings)

      updateNodeSettings(nodeId, {
        nodeId,
        triggerType: 'specific_date',
        dateTime: isoString,
        timezone: settings.timezone,
        filterGroups: settings.filterGroups
      })
    }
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
      dateTime: settings.dateTime,
      timezone,
      filterGroups: settings.filterGroups
    })
  }

  return (
    <div className='flex h-full flex-col'>
      {/* Header */}
      <Header
        title='Specific Date'
        icon='/images/calendar-alt.svg'
        onClose={onClose}
      />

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
                Date & Time
              </label>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='dd/mm/yyyy hh:mm'
                  value={dateTimeInput}
                  onChange={e => handleDateTimeInputChange(e.target.value)}
                  className='w-full rounded-md border border-gray-300 px-3 py-2 pr-10 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                />
                <div className='absolute right-3 top-1/2 -translate-y-1/2'>
                  <Calendar className='h-5 w-5 text-gray-400' />
                </div>
              </div>
              <p className='mt-1 text-xs text-gray-500'>
                Format: dd/mm/yyyy hh:mm (24-hour clock, e.g., 13:30 for 1:30
                PM)
              </p>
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
                  <SelectItem value='(GMT+5:00) Pakistan'>
                    (GMT+5:00) Pakistan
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
            <InfoBox
              message='Set up filters for your specific date. Contacts matching
                      these filters will take the Yes branch. Everyone else will
                      take the No branch.'
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer onClose={onClose} onSave={onClose} />

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
