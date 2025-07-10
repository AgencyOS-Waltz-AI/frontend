import React, { useState, useEffect, useRef } from 'react'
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
import { Footer } from '../components/Footer'
import { InfoBox } from '../components/InfoBox'
import { TIMEZONE_OPTIONS } from './timezoneConstants'
import Image from 'next/image'

// Define typing for timing based on frequency
type DailyTiming = {
  timeOfDay: string // HH:MM format
}

type WeeklyTiming = {
  dayOfWeek: number // 1-7 (Monday-Sunday)
  timeOfDay: string
}

type MonthlyTiming = {
  dayOfMonth: number // 1-31
  timeOfDay: string
}

type YearlyTiming = {
  month: number // 1-12
  dayOfMonth: number // 1-31
  timeOfDay: string
}

type TimingType = DailyTiming | WeeklyTiming | MonthlyTiming | YearlyTiming

interface RecurringScheduleSettings {
  type: 'recurring_schedule'
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  timing: TimingType
  timezone: string
  filterGroups?: FilterGroup[]
}

interface RecurringScheduleConfigProps {
  nodeId: string
  initialSettings?: RecurringScheduleSettings
  onClose: () => void
}

export const RecurringScheduleConfig: React.FC<
  RecurringScheduleConfigProps
> = ({ nodeId, initialSettings, onClose }) => {
  const { updateNodeSettings } = useJourney()

  // Default timing values for each frequency
  const defaultTimings = {
    daily: { timeOfDay: '09:00' },
    weekly: { dayOfWeek: 1, timeOfDay: '09:00' },
    monthly: { dayOfMonth: 1, timeOfDay: '09:00' },
    yearly: { month: 1, dayOfMonth: 1, timeOfDay: '09:00' }
  }

  // Initialize settings with proper defaults
  const [settings, setSettings] = useState<RecurringScheduleSettings>(
    initialSettings || {
      type: 'recurring_schedule',
      frequency: 'daily',
      timing: defaultTimings.daily,
      timezone: ''
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  // For custom time picker
  const [showTimePicker, setShowTimePicker] = useState(false)
  const timePickerRef = useRef<HTMLDivElement>(null)

  // Generate hours (00-23) and minutes (00-59)
  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, '0')
  )

  const minutes = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, '0')
  )

  // Format time display in 24-hour format
  const formatTimeDisplay = (time: string) => {
    try {
      const [hours, minutes] = time.split(':')
      return `${hours}:${minutes}`
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      console.error('error: ', e)
      return time
    }
  }

  // Close time picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        timePickerRef.current &&
        !timePickerRef.current.contains(event.target as Node)
      ) {
        setShowTimePicker(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Select hour from custom picker
  const selectHour = (hour: string) => {
    const currentTime = settings.timing.timeOfDay || '00:00'
    const [, minutes] = currentTime.split(':')
    const newTime = `${hour}:${minutes || '00'}`
    handleTimeChange(newTime)
  }

  // Select minute from custom picker
  const selectMinute = (minute: string) => {
    const currentTime = settings.timing.timeOfDay || '00:00'
    const [hours] = currentTime.split(':')
    const newTime = `${hours || '00'}:${minute}`
    handleTimeChange(newTime)
    setShowTimePicker(false)
  }

  // Reset timing when frequency changes
  useEffect(() => {
    if (settings.frequency === 'daily' && !('timeOfDay' in settings.timing)) {
      setSettings(prev => ({ ...prev, timing: defaultTimings.daily }))
    } else if (
      settings.frequency === 'weekly' &&
      !('dayOfWeek' in settings.timing)
    ) {
      setSettings(prev => ({ ...prev, timing: defaultTimings.weekly }))
    } else if (
      settings.frequency === 'monthly' &&
      !('dayOfMonth' in settings.timing)
    ) {
      setSettings(prev => ({ ...prev, timing: defaultTimings.monthly }))
    } else if (
      settings.frequency === 'yearly' &&
      !('month' in settings.timing)
    ) {
      setSettings(prev => ({ ...prev, timing: defaultTimings.yearly }))
    }
  }, [settings.frequency])

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    const newSettings = { ...settings, filterGroups: filters }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'recurring_schedule',
      frequency: newSettings.frequency,
      timing: newSettings.timing,
      timezone: settings.timezone,
      filterGroups: newSettings.filterGroups
    })
    setIsFiltersModalOpen(false)
  }

  // New function to handle deleting filters
  const handleDeleteFilters = () => {
    updateFiltersForNode(nodeId, [])
    const newSettings = { ...settings, filterGroups: [] }
    setSettings(newSettings)
    // Also update journey state
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'recurring_schedule',
      frequency: newSettings.frequency,
      timing: newSettings.timing,
      timezone: newSettings.timezone,
      filterGroups: []
    })
  }

  const handleEditFiltersClick = () => {
    setIsFiltersModalOpen(true)
  }

  const handleFrequencyChange = (
    frequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
  ) => {
    // Update frequency and reset timing based on new frequency
    const newSettings = {
      ...settings,
      frequency,
      timing: defaultTimings[frequency]
    }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'recurring_schedule',
      frequency: newSettings.frequency,
      timing: newSettings.timing,
      timezone: settings.timezone,
      filterGroups: newSettings.filterGroups
    })
  }

  const handleTimingChange = (partialTiming: Partial<TimingType>) => {
    // Update specific timing properties
    const newTiming = { ...settings.timing, ...partialTiming }
    const newSettings = { ...settings, timing: newTiming }
    setSettings(newSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      timezone: settings.timezone,
      triggerType: 'recurring_schedule',
      frequency: newSettings.frequency,
      timing: newSettings.timing,
      // timezone: settings.timezone,
      filterGroups: newSettings.filterGroups
    })
  }

  // Generate options for different selectors
  const daysOfWeek = [
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' },
    { value: 7, label: 'Sunday' }
  ]

  const daysOfMonth = Array.from({ length: 31 }, (_, i) => ({
    value: i + 1,
    label: `${i + 1}${getDaySuffix(i + 1)}`
  }))

  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ]

  // Helper function to get day suffix (1st, 2nd, 3rd, etc.)
  function getDaySuffix(day: number) {
    if (day >= 11 && day <= 13) return 'th'
    switch (day % 10) {
      case 1:
        return 'st'
      case 2:
        return 'nd'
      case 3:
        return 'rd'
      default:
        return 'th'
    }
  }

  // Handle time change
  const handleTimeChange = (timeOfDay: string) => {
    handleTimingChange({ timeOfDay })
  }

  const handleTimezoneChange = (timezone: string) => {
    const newSettings = {
      ...settings,
      timezone
    }
    setSettings(newSettings)

    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'recurring_schedule',
      frequency: newSettings.frequency,
      timing: newSettings.timing,
      timezone,
      filterGroups: newSettings.filterGroups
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
            Triggers the journey to run repeatedly at specified regular
            intervals, such as daily, weekly, monthly, or yearly.
          </p>

          <div className='space-y-4'>
            <div>
              <label className='mb-2 block text-base font-medium text-gray-700'>
                Frequency
              </label>
              <Select
                value={settings.frequency}
                onValueChange={(
                  value: 'daily' | 'weekly' | 'monthly' | 'yearly'
                ) => handleFrequencyChange(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select frequency' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='daily'>Daily</SelectItem>
                  <SelectItem value='weekly'>Weekly</SelectItem>
                  <SelectItem value='monthly'>Monthly</SelectItem>
                  <SelectItem value='yearly'>Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Timing fields based on frequency */}
            <div className='space-y-4'>
              <label className='block text-base font-medium text-gray-700'>
                Timing
              </label>

              {settings.frequency === 'weekly' && (
                <div>
                  <label className='mb-1 block text-sm text-gray-600'>
                    Day of week
                  </label>
                  <Select
                    value={(
                      settings.timing as WeeklyTiming
                    ).dayOfWeek.toString()}
                    onValueChange={value =>
                      handleTimingChange({ dayOfWeek: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select day' />
                    </SelectTrigger>
                    <SelectContent>
                      {daysOfWeek.map(day => (
                        <SelectItem
                          key={day.value}
                          value={day.value.toString()}
                        >
                          {day.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {settings.frequency === 'monthly' && (
                <div>
                  <label className='mb-1 block text-sm text-gray-600'>
                    Day of month
                  </label>
                  <Select
                    value={(
                      settings.timing as MonthlyTiming
                    ).dayOfMonth.toString()}
                    onValueChange={value =>
                      handleTimingChange({ dayOfMonth: parseInt(value) })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select day' />
                    </SelectTrigger>
                    <SelectContent>
                      {daysOfMonth.map(day => (
                        <SelectItem
                          key={day.value}
                          value={day.value.toString()}
                        >
                          {day.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {settings.frequency === 'yearly' && (
                <>
                  <div>
                    <label className='mb-1 block text-sm text-gray-600'>
                      Month
                    </label>
                    <Select
                      value={(settings.timing as YearlyTiming).month.toString()}
                      onValueChange={value =>
                        handleTimingChange({ month: parseInt(value) })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select month' />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map(month => (
                          <SelectItem
                            key={month.value}
                            value={month.value.toString()}
                          >
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className='mb-1 block text-sm text-gray-600'>
                      Day of month
                    </label>
                    <Select
                      value={(
                        settings.timing as YearlyTiming
                      ).dayOfMonth.toString()}
                      onValueChange={value =>
                        handleTimingChange({ dayOfMonth: parseInt(value) })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select day' />
                      </SelectTrigger>
                      <SelectContent>
                        {daysOfMonth.map(day => (
                          <SelectItem
                            key={day.value}
                            value={day.value.toString()}
                          >
                            {day.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              <div>
                <label className='mb-1 block text-sm text-gray-600'>
                  Time of day (24-hour format)
                </label>
                <div className='relative' ref={timePickerRef}>
                  <div
                    className='flex w-full cursor-pointer items-center justify-between rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500'
                    onClick={() => setShowTimePicker(!showTimePicker)}
                  >
                    <span>
                      {formatTimeDisplay(settings.timing.timeOfDay || '00:00')}
                    </span>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='text-gray-400'
                    >
                      <circle cx='12' cy='12' r='10' />
                      <polyline points='12 6 12 12 16 14' />
                    </svg>
                  </div>

                  {showTimePicker && (
                    <div className='absolute z-50 mt-1 w-64 rounded-md border border-gray-200 bg-white p-2 shadow-lg'>
                      <div className='flex'>
                        {/* Hours column */}
                        <div className='h-48 overflow-y-auto pr-2'>
                          <div className='font-medium text-gray-500'>Hour</div>
                          {hours.map(hour => (
                            <div
                              key={hour}
                              className={`cursor-pointer rounded p-1 text-center hover:bg-blue-100 ${
                                settings.timing.timeOfDay?.split(':')[0] ===
                                hour
                                  ? 'bg-blue-500 text-white'
                                  : ''
                              }`}
                              onClick={() => selectHour(hour)}
                            >
                              {hour}
                            </div>
                          ))}
                        </div>

                        {/* Minutes column */}
                        <div className='h-48 overflow-y-auto pl-2'>
                          <div className='font-medium text-gray-500'>
                            Minute
                          </div>
                          {minutes.map(minute => (
                            <div
                              key={minute}
                              className={`cursor-pointer rounded p-1 text-center hover:bg-blue-100 ${
                                settings.timing.timeOfDay?.split(':')[1] ===
                                minute
                                  ? 'bg-blue-500 text-white'
                                  : ''
                              }`}
                              onClick={() => selectMinute(minute)}
                            >
                              {minute}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <p className='mt-1 text-xs text-gray-500'>
                  Format: HH:MM (e.g., 14:30 for 2:30 PM)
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
                    {TIMEZONE_OPTIONS.map(timezone => (
                      <SelectItem key={timezone.value} value={timezone.value}>
                        {timezone.label}
                      </SelectItem>
                    ))}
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
                {/* Conditional rendering for Edit/Delete or Add button */}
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

              {/* Display filter groups as badges */}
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
      <Footer
        onClose={onClose}
        onSave={() => {
          onClose()
        }}
      />

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
