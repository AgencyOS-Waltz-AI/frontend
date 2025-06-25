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
import { TIMEZONE_OPTIONS } from './timezoneConstants'
import Image from 'next/image'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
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
      timezone: ''
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const [dateTime, setDateTime] = useState<Date | null>(
    initialSettings?.dateTime ? new Date(initialSettings.dateTime) : null
  )
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)

  useEffect(() => {
    if (initialSettings?.dateTime) {
      setDateTime(new Date(initialSettings.dateTime))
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

  const handleDeleteFilters = () => {
    updateFiltersForNode(nodeId, [])
    const newSettings = { ...settings, filterGroups: [] }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'specific_date',
      dateTime: newSettings.dateTime,
      timezone: newSettings.timezone,
      filterGroups: []
    })
  }

  const handleEditFiltersClick = () => {
    setIsFiltersModalOpen(true)
  }

  const handleDateChange = (date: Date | null) => {
    setDateTime(date)
    setIsDatePickerOpen(false)
    if (date) {
      // Format as local ISO string (YYYY-MM-DDTHH:mm:ss)
      const pad = (n: number) => n.toString().padStart(2, '0')
      const localIsoString = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`
      const newSettings = {
        ...settings,
        dateTime: localIsoString
      }
      setSettings(newSettings)
      updateNodeSettings(nodeId, {
        nodeId,
        triggerType: 'specific_date',
        dateTime: localIsoString,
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
                <DatePicker
                  selected={dateTime}
                  onChange={handleDateChange}
                  showTimeSelect
                  timeFormat='HH:mm'
                  timeIntervals={10}
                  dateFormat='dd/MM/yyyy HH:mm'
                  placeholderText='dd/mm/yyyy hh:mm'
                  className='w-full rounded-md border border-gray-300 px-3 py-2 pr-10 placeholder-gray-400 focus:border-blue-500 focus:outline-none'
                  popperPlacement='bottom-start'
                  open={isDatePickerOpen}
                  onClickOutside={() => setIsDatePickerOpen(false)}
                  shouldCloseOnSelect={false}
                />
                <div
                  className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer'
                  onClick={() => setIsDatePickerOpen(true)}
                >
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
                  {TIMEZONE_OPTIONS.map(timezone => (
                    <SelectItem key={timezone.value} value={timezone.value}>
                      {timezone.label}
                    </SelectItem>
                  ))}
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
                <div className='flex items-center gap-2'>
                  {(settings.filterGroups || []).length > 0 ? (
                    <>
                      <button
                        onClick={handleEditFiltersClick}
                        className='rounded-md p-1 text-gray-500 hover:bg-gray-100'
                        title='Edit filters'
                      >
                        <Image
                          src='/images/editsidebar.svg'
                          alt='Edit'
                          width={25}
                          height={25}
                        />
                      </button>
                      <button
                        onClick={handleDeleteFilters}
                        className='rounded-md p-1 text-red-500 hover:bg-red-50'
                        title='Delete filters'
                      >
                        <Image
                          src='/images/trashsidebar.svg'
                          alt='Delete'
                          width={25}
                          height={25}
                        />
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleEditFiltersClick}
                      className='rounded-[48px] bg-[#FE6434] px-3 py-1 text-sm font-medium text-white'
                    >
                      Add
                    </button>
                  )}
                </div>
              </div>
              <p className='mt-1 text-sm text-gray-600'>
                Define the contacts to include in your automation using filters.
              </p>

              {(settings.filterGroups || []).length > 0 && (
                <div className='mt-3 flex flex-wrap gap-2'>
                  {settings.filterGroups?.map((group, index) =>
                    group.conditions.map((condition, condIndex) => (
                      <span
                        key={`${index}-${condIndex}`}
                        className='inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600'
                      >
                        {condition.field}
                      </span>
                    ))
                  )}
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
