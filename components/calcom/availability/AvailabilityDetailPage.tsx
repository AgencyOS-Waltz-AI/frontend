'use client'
import { useRouter } from 'next/navigation'
import { useState, useEffect, Fragment } from 'react'
import Button from '@/components/ui/Button'
import Label from '@/components/ui/Label'
import {
  Globe,
  Plus,
  ArrowLeft,
  MoreVertical,
  Pen,
  Minus,
  Trash,
  Info
} from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import BinIcon from '@/components/icons/BinIcon'
import CopyIcon from '@/components/icons/CopyIcon'
import CalendarOverrideModal from '@/components/calcom/availability/CalendarOverrideModal'
import dayjs from 'dayjs'
import { availabilityApi } from '@/components/calcom/api/availability'
import { handleApiError } from '@/utils/utils'
import { availabilityAsString } from '@/lib/availability'
import { Schedule } from '@/components/calcom/UnifiedCalProvider'
import {
  IDaySchedule,
  IOverride,
  ISchedule,
  ITimeRange
} from '@/components/calcom/types/availability'
import { formatTime24to12 } from '@/components/calcom/utils/formatTime24to12'
import { Loading } from '../ui/loading'
import { DAY_NAMES, TIME_OPTIONS, TimeDropdown } from './constants'
import { useCal } from '@/components/calcom/UnifiedCalProvider'

export default function AvailabilityDetailPage({
  params
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const { toast } = useToast()
  const { timezones, fetchTimezones } = useCal()

  const [days, setDays] = useState<IDaySchedule[]>([])
  const [timezone, setTimezone] = useState('')
  const [time, setTime] = useState<Schedule[]>([])
  const [isDefault, setIsDefault] = useState(false)
  const [copyPopover, setCopyPopover] = useState<{
    open: boolean
    dayIdx: number | null
  }>({ open: false, dayIdx: null })
  const [copySelections, setCopySelections] = useState<string[]>([])
  const [isOverrideModalOpen, setIsOverrideModalOpen] = useState(false)
  const [overrides, setOverrides] = useState<IOverride[]>([])
  const [editingOverride, setEditingOverride] = useState<IOverride | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [operationState, setOperationState] = useState({
    loading: false,
    type: null as 'save' | 'delete' | null
  })

  // Handle add time range
  const handleAddRange = (dayName: string) => {
    setDays(prevDays =>
      prevDays.map(day => {
        if (day.name === dayName) {
          const lastRange = day.ranges?.[day.ranges.length - 1]
          let newStartTime = '09:00'
          let newEndTime = '17:00'

          if (lastRange && lastRange.end) {
            // Start new range from where the last one ended
            newStartTime = lastRange.end

            // Find the next time slot (1 hour later) from TIME_OPTIONS
            const currentEndIndex = TIME_OPTIONS.indexOf(lastRange.end)
            if (
              currentEndIndex !== -1 &&
              currentEndIndex < TIME_OPTIONS.length - 4
            ) {
              // Add 1 hour (4 slots of 15 minutes each)
              newEndTime = TIME_OPTIONS[currentEndIndex + 4]
            } else {
              // If we can't find the time or it's near the end, default to 1 hour later
              const endTime = dayjs(`2024-01-01 ${lastRange.end}`)
              newEndTime = endTime.add(1, 'hour').format('HH:mm')
            }
          }

          return {
            ...day,
            ranges: [
              ...(day.ranges || []),
              { start: newStartTime, end: newEndTime }
            ]
          }
        }
        return day
      })
    )
  }

  // Handle change in time range
  const handleRangeChange = (
    dayName: string,
    rangeIdx: number,
    field: 'start' | 'end',
    value: string
  ) => {
    setDays(prevDays =>
      prevDays.map(day =>
        day.name === dayName
          ? {
              ...day,
              ranges: (day.ranges || []).map((range, idx) => {
                if (idx === rangeIdx) {
                  const newRange = { ...range, [field]: value }

                  // If changing start time and it's after current end time, update end time
                  if (field === 'start') {
                    const startTimeIndex = TIME_OPTIONS.indexOf(value)
                    const endTimeIndex = TIME_OPTIONS.indexOf(range.end)

                    if (startTimeIndex >= endTimeIndex) {
                      // Find next available time slot after start time
                      const nextTimeIndex = startTimeIndex + 1
                      if (nextTimeIndex < TIME_OPTIONS.length) {
                        newRange.end = TIME_OPTIONS[nextTimeIndex]
                      } else {
                        // If no next time available, set to last time option
                        newRange.end = TIME_OPTIONS[TIME_OPTIONS.length - 1]
                      }
                    }
                  }

                  return newRange
                }
                return range
              })
            }
          : day
      )
    )
  }

  // Helper function to get disabled options for end time
  const getDisabledEndOptions = (startTime: string) => {
    const startIndex = TIME_OPTIONS.indexOf(startTime)
    if (startIndex === -1) return []
    return TIME_OPTIONS.slice(0, startIndex + 1) // Disable times up to and including start time
  }

  // Handle toggle day availability
  const handleToggleDay = (dayName: string) => {
    setDays(prevDays =>
      prevDays.map(day =>
        day.name === dayName
          ? {
              ...day,
              available: !day.available,
              ranges: !day.available
                ? [{ start: '09:00', end: '17:00' }]
                : day.ranges || [{ start: '09:00', end: '17:00' }]
            }
          : day
      )
    )
  }

  // Save handler
  const handleSave = async () => {
    setOperationState({ loading: true, type: 'save' })
    try {
      const updatedSchedule: Partial<ISchedule> = {
        name: editedName,
        timeZone: timezone,
        isDefault: isDefault,
        // Transform days back to API format
        availability: Array(7)
          .fill(null)
          .map((_, idx) => {
            const dayName = DAY_NAMES[idx]
            const day = days.find(d => d.name === dayName)
            if (day?.available && day.ranges?.length) {
              return day.ranges.map(range => ({
                start: range.start,
                end: range.end
              }))
            }
            return []
          }),
        overrides: overrides.flatMap(override => {
          if (override.isUnavailable) {
            return [
              {
                date: override.date,
                startTime: '00:00',
                endTime: '00:00'
              }
            ]
          }

          return override.timeRanges.map(range => ({
            date: override.date,
            startTime: range.start,
            endTime: range.end
          }))
        })
      }

      await availabilityApi.updateSchedule(Number(params.id), updatedSchedule)

      toast({
        title: 'Success!',
        description: 'Your availability has been updated successfully.'
      })

      // Redirect back to availability list
      router.push('/cal/availability')
    } catch (error: unknown) {
      handleApiError(error, 'Failed to update availability')
    } finally {
      setOperationState({ loading: false, type: null })
    }
  }

  // Handle set default toggle - just update local state, will be saved when user clicks Save
  const handleSetDefaultToggle = (checked: boolean) => {
    setIsDefault(checked)
  }

  // Delete handler
  const handleDelete = async () => {
    setOperationState({ loading: true, type: 'delete' })
    try {
      await availabilityApi.deleteSchedule(Number(params.id))

      toast({
        title: 'Success!',
        description: 'Your availability has been deleted successfully.'
      })

      // Redirect back to availability list
      router.push('/cal/availability')
    } catch (error: unknown) {
      handleApiError(error, 'Failed to delete availability')
    } finally {
      setOperationState({ loading: false, type: null })
    }
  }

  const handleCopyClick = (dayIdx: number) => {
    setCopyPopover({ open: true, dayIdx })
    setCopySelections([])
  }

  const handleCopySelect = (day: string) => {
    setCopySelections(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    )
  }

  const handleCopySelectAll = () => {
    if (copySelections.length === DAY_NAMES.length) {
      setCopySelections([])
    } else {
      setCopySelections([...DAY_NAMES])
    }
  }

  const handleCopyApply = () => {
    if (copyPopover.dayIdx === null) return
    const sourceDay = days[copyPopover.dayIdx]
    setDays(prev =>
      prev.map(d =>
        copySelections.includes(d.name)
          ? {
              ...d,
              available: true,
              ranges: JSON.parse(JSON.stringify(sourceDay.ranges))
            }
          : d
      )
    )
    setCopyPopover({ open: false, dayIdx: null })
    setCopySelections([])
              toast({ variant: 'success', title: 'Copied!', description: 'Times copied to selected days.' })
  }

  const handleEditOverride = (date: string) => {
    const override = overrides.find(o => o.date === date)
    if (override) {
      setEditingOverride({
        ...override,
        isUnavailable: override.isUnavailable || false
      })
      setIsOverrideModalOpen(true)
    }
  }

  const handleSaveOverride = async (
    date: string,
    timeRanges: ITimeRange[],
    isUnavailable: boolean
  ) => {
    // Update local state first
    if (editingOverride) {
      // Update existing override
      setOverrides(prev =>
        prev.map(o =>
          o.date === editingOverride.date
            ? {
                date,
                timeRanges: isUnavailable ? [] : timeRanges,
                isUnavailable
              }
            : o
        )
      )
      setEditingOverride(null)
    } else {
      // Add new override
      setOverrides(prev => [
        ...prev,
        {
          date,
          timeRanges: isUnavailable ? [] : timeRanges,
          isUnavailable
        }
      ])
    }

    // Make API call to update the schedule with new overrides
    try {
      // Get current overrides state (including the new/updated one)
      const updatedOverrides = editingOverride
        ? overrides.map(o =>
            o.date === editingOverride.date
              ? {
                  date,
                  timeRanges: isUnavailable ? [] : timeRanges,
                  isUnavailable
                }
              : o
          )
        : [
            ...overrides,
            {
              date,
              timeRanges: isUnavailable ? [] : timeRanges,
              isUnavailable
            }
          ]

      const updatedSchedule = {
        name: editedName,
        timeZone: timezone,
        isDefault: isDefault,
        availability: Array(7)
          .fill(null)
          .map((_, idx) => {
            const dayName = DAY_NAMES[idx]
            const day = days.find(d => d.name === dayName)
            if (day?.available && day.ranges?.length) {
              return day.ranges.map(range => ({
                start: range.start,
                end: range.end
              }))
            }
            return []
          }),
        overrides: updatedOverrides.flatMap(override => {
          if (override.isUnavailable) {
            return [
              {
                date: override.date,
                startTime: '00:00',
                endTime: '00:00'
              }
            ]
          }

          return override.timeRanges.map(range => ({
            date: override.date,
            startTime: range.start,
            endTime: range.end
          }))
        })
      }

      await availabilityApi.updateSchedule(Number(params.id), updatedSchedule)

      toast({
        title: editingOverride ? 'Override updated!' : 'Override saved!',
        description: editingOverride
          ? 'Your availability override has been updated.'
          : 'Your availability override has been saved.'
      })
    } catch (error: unknown) {
      handleApiError(error, 'Failed to save override')
      // Revert local state changes on API error
      if (editingOverride) {
        // Revert update
        const originalOverride = overrides.find(
          o => o.date === editingOverride.date
        )
        if (originalOverride) {
          setOverrides(prev =>
            prev.map(o => (o.date === date ? originalOverride : o))
          )
        }
      } else {
        // Remove newly added override
        setOverrides(prev => prev.filter(o => o.date !== date))
      }
    }
  }

  const handleCloseModal = () => {
    setIsOverrideModalOpen(false)
    setEditingOverride(null)
  }

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const response = await availabilityApi.getScheduleById(
          Number(params.id)
        )
        const schedule = response.data

        setEditedName(schedule.name)
        setTimezone(schedule.timeZone)
        setIsDefault(schedule.isDefault)

        // Replace any type with proper typing
        setTime(schedule.schedule as Schedule[])

        // Transform API availability into local state
        const transformedDays = DAY_NAMES.map((dayName, idx) => {
          const dayAvailability = schedule.availability[idx]
          const available =
            Array.isArray(dayAvailability) && dayAvailability.length > 0
          let ranges: ITimeRange[] = []
          if (available) {
            ranges = dayAvailability.map(range => ({
              start: range.start,
              end: range.end
            }))
          }
          return {
            name: dayName,
            available,
            ranges: ranges.length > 0 ? ranges : [{ start: '', end: '' }]
          }
        })

        setDays(transformedDays)

        // Transform overrides from the API response format
        const transformedOverrides: IOverride[] = []

        if (schedule.dateOverrides && Array.isArray(schedule.dateOverrides)) {
          // Group ranges by date since API response doesn't group them by date
          const overridesByDate: { [date: string]: ITimeRange[] } = {}

          schedule.dateOverrides.forEach(dateOverride => {
            if (dateOverride.ranges && Array.isArray(dateOverride.ranges)) {
              dateOverride.ranges.forEach(range => {
                const date = dayjs(range.start).format('YYYY-MM-DD')

                if (!overridesByDate[date]) {
                  overridesByDate[date] = []
                }

                // Check if this is an unavailable override (start and end are the same)
                const startTime = dayjs(range.start).format('HH:mm')
                const endTime = dayjs(range.end).format('HH:mm')

                if (startTime === endTime) {
                  // Same start and end time represents unavailable slot
                  // Mark this date as unavailable (empty timeRanges array)
                  overridesByDate[date] = []
                } else {
                  overridesByDate[date].push({
                    start: startTime,
                    end: endTime
                  })
                }
              })
            }
          })

          // Convert grouped ranges to IOverride format
          Object.entries(overridesByDate).forEach(([date, timeRanges]) => {
            const isUnavailable = timeRanges.length === 0
            transformedOverrides.push({
              date,
              timeRanges,
              isUnavailable
            })
          })
        }

        setOverrides(transformedOverrides)
      } catch (error: unknown) {
        handleApiError(error, 'Failed to fetch schedule')
        router.push('/cal/availability')
      } finally {
        setIsLoading(false)
      }
    }

    fetchSchedule()
    fetchTimezones() // Fetch timezones when component mounts
  }, [params.id, router])

  // Handle click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement
      if (!target.closest('.edit-form') && !target.closest('.menu-trigger')) {
        setIsEditing(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className='max-h-[calc(100vh-66px)] w-full bg-white p-4 md:p-8'>
      {/* Header with back button, name, and Save/Delete buttons */}
      <div className='mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:mb-6'>
        <div className='flex items-center gap-4'>
          <Button
            className='menu-trigger rounded-full p-0 hover:bg-gray-100'
            onClick={() => router.back()}
            type='button'
            variant={'clear'}
          >
            <ArrowLeft size={20} />
          </Button>
          <div className='flex flex-col'>
            <div className='flex items-center gap-2'>
              {isEditing ? (
                <div className='edit-form flex items-center gap-2'>
                  <input
                    type='text'
                    value={editedName}
                    onChange={e => setEditedName(e.target.value)}
                    className='text-base font-bold outline-none md:text-[18px]'
                    autoFocus
                  />
                </div>
              ) : (
                <>
                  <h1 className='text-base font-bold md:text-[18px]'>
                    {editedName}
                  </h1>
                  <Button
                    className='menu-trigger rounded-full p-0 hover:bg-gray-100'
                    onClick={() => setIsEditing(true)}
                    type='button'
                    variant={'clear'}
                  >
                    <Pen size={15} />
                  </Button>
                </>
              )}
            </div>
            <span className='text-xs text-gray-500 md:text-sm'>
              {time
                .filter(availability => availability.days?.length)
                .map(availability =>
                  availabilityAsString(
                    {
                      days: availability.days,
                      startTime: new Date(availability.startTime),
                      endTime: new Date(availability.endTime)
                    },
                    {
                      locale: 'en-US',
                      hour12: true
                    }
                  )
                )
                .map((availabilityString, index) => (
                  <Fragment key={index}>
                    {availabilityString}
                    <br />
                  </Fragment>
                ))}
            </span>
          </div>
        </div>
        <div className='flex justify-between gap-4 sm:items-center'>
          <div className='flex items-center gap-4 text-sm font-medium'>
            Set to Default
            <Switch
              checked={isDefault}
              onCheckedChange={handleSetDefaultToggle}
              disabled={operationState.loading}
              id='set-default-switch'
            />
          </div>
          <div className='flex items-center gap-4'>
            <hr className='hidden h-4 w-[1px] bg-[#E3E5E8] sm:block' />
            <Button
              variant='clear'
              size='icon'
              className='h-fit w-fit p-0 text-red-500 hover:bg-transparent'
              onClick={handleDelete}
              disabled={operationState.loading}
              tooltip='Delete'
            >
              <BinIcon />
            </Button>
            <hr className='hidden h-5 w-[1px] bg-[#E3E5E8] sm:block' />
            <Button
              variant='primary'
              size='primary'
              className='rounded-full bg-primary-500 px-5 py-2 !text-[13px] text-base font-semibold text-white shadow-md'
              onClick={handleSave}
              loading={operationState.loading && operationState.type === 'save'}
              disabled={operationState.loading}
            >
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex flex-col gap-6 xl:grid xl:grid-cols-[1fr_320px] xl:gap-8 2xl:grid-cols-[1fr_407px]'>
        {/* Schedule Configuration */}
        <div className='flex w-full flex-1 flex-col gap-4 rounded-xl border bg-white p-4 md:p-6'>
          {days.map((day, idx) => (
            <div key={day.name} className='relative'>
              {/* Main row with all elements */}
              <div className='flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-0'>
                {/* Day toggle and label - Responsive width */}
                <div className='flex w-full items-center lg:w-[140px]'>
                  <Switch
                    checked={day.available}
                    onCheckedChange={() => handleToggleDay(day.name)}
                    id={`toggle-${day.name}`}
                  />
                  <Label
                    text={day.name}
                    htmlFor={`toggle-${day.name}`}
                    className='ml-2 cursor-pointer whitespace-nowrap text-sm font-medium text-gray-900'
                  />
                </div>

                {day.available && day.ranges && day.ranges.length > 0 ? (
                  <div className='flex items-center gap-3 lg:gap-4'>
                    {/* First time range */}
                    <div className='w-[110px]'>
                      <TimeDropdown
                        value={day.ranges[0].start}
                        onChange={v =>
                          handleRangeChange(day.name, 0, 'start', v)
                        }
                      />
                    </div>
                    <div className='flex items-center justify-center'>
                      <Minus size={16} color='#6B7280' />
                    </div>
                    <div className='w-[110px]'>
                      <TimeDropdown
                        value={day.ranges[0].end}
                        onChange={v => handleRangeChange(day.name, 0, 'end', v)}
                        disabledOptions={getDisabledEndOptions(
                          day.ranges[0].start
                        )}
                      />
                    </div>

                    {/* Action buttons - Responsive positioning */}
                    <div className='flex items-center gap-2'>
                      <Button
                        variant='clear'
                        size='icon'
                        className='h-8 w-8 rounded-md p-0 hover:bg-gray-100'
                        onClick={() => handleAddRange(day.name)}
                        disabled={!day.available}
                        title='Add time range'
                      >
                        <Plus color='#6B7280' size={16} />
                      </Button>
                      <Button
                        variant='clear'
                        size='icon'
                        className='relative h-8 w-8 rounded-md p-0 hover:bg-gray-100'
                        title='Copy times to...'
                        onClick={() => handleCopyClick(idx)}
                        disabled={!day.available}
                      >
                        {copyPopover.open && copyPopover.dayIdx === idx ? (
                          <MoreVertical size={16} />
                        ) : (
                          <CopyIcon />
                        )}
                      </Button>

                      {/* Popover for copy times */}
                      {copyPopover.open && copyPopover.dayIdx === idx && (
                        <div className='absolute right-0 top-10 z-50 w-64 rounded-xl border bg-white p-4 shadow-xl'>
                          <div className='mb-3 text-xs font-semibold text-gray-500'>
                            COPY TIMES TO
                          </div>
                          <div className='mb-4 flex flex-col gap-2'>
                            <div className='flex cursor-pointer items-center gap-2'>
                              <input
                                type='checkbox'
                                checked={
                                  copySelections.length === DAY_NAMES.length
                                }
                                onChange={handleCopySelectAll}
                              />
                              <span className='text-sm font-medium'>
                                Select all
                              </span>
                            </div>
                            {DAY_NAMES.map(dayName => (
                              <div
                                key={dayName}
                                className='flex cursor-pointer items-center gap-2'
                              >
                                <input
                                  type='checkbox'
                                  checked={copySelections.includes(dayName)}
                                  onChange={() => handleCopySelect(dayName)}
                                />
                                <span className='text-sm'>{dayName}</span>
                              </div>
                            ))}
                          </div>
                          <div className='flex justify-end gap-2'>
                            <Button
                              variant='secondary'
                              onClick={() =>
                                setCopyPopover({ open: false, dayIdx: null })
                              }
                            >
                              Cancel
                            </Button>
                            <Button
                              variant='primary'
                              className='rounded-full !bg-orange-500 px-4'
                              onClick={handleCopyApply}
                            >
                              Apply
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  // Empty state when day is not available
                  <div className='flex-1'></div>
                )}
              </div>

              {/* Additional time ranges */}
              {day.available && day.ranges && day.ranges.length > 1 && (
                <div className='ml-0 mt-3 space-y-3 lg:ml-[140px]'>
                  {day.ranges.slice(1).map((range, rangeIdx) => (
                    <div
                      key={rangeIdx}
                      className='flex items-center gap-3 lg:gap-4'
                    >
                      <div className='w-[110px]'>
                        <TimeDropdown
                          value={range.start}
                          onChange={v =>
                            handleRangeChange(
                              day.name,
                              rangeIdx + 1,
                              'start',
                              v
                            )
                          }
                        />
                      </div>
                      <div className='flex items-center justify-center'>
                        <Minus size={16} />
                      </div>
                      <div className='w-[110px]'>
                        <TimeDropdown
                          value={range.end}
                          onChange={v =>
                            handleRangeChange(day.name, rangeIdx + 1, 'end', v)
                          }
                          disabledOptions={getDisabledEndOptions(range.start)}
                        />
                      </div>
                      <div className='flex items-center'>
                        <Button
                          variant='clear'
                          size='icon'
                          className='h-8 w-8 rounded-md p-0 hover:bg-gray-100'
                          onClick={() => {
                            setDays(prev =>
                              prev.map(d =>
                                d.name === day.name
                                  ? {
                                      ...d,
                                      ranges: d.ranges?.filter(
                                        (_, i) => i !== rangeIdx + 1
                                      )
                                    }
                                  : d
                              )
                            )
                          }}
                          title='Remove time range'
                        >
                          <Trash color='#6B7280' size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Timezone Section */}
        <div className='flex w-full flex-col gap-4'>
          <div>
            <Label
              text='Timezone'
              className='mb-2 block text-sm font-medium text-gray-900'
            />
            <div className='flex items-center gap-2'>
              <Globe size={16} />
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select a timezone' />
                </SelectTrigger>
                <SelectContent>
                  {timezones.map(tz => (
                    <SelectItem key={tz.timezone} value={tz.timezone}>
                      {tz.city} ({tz.timezone})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Date Overrides Section */}
      <div className='py-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h3 className='text-sm font-medium'>Date overrides</h3>
          <Button
            variant='clear'
            size='icon'
            className='h-fit w-fit p-0 hover:bg-transparent'
            tooltip='Date overrides are archived automatically after the date has passed'
          >
            <Info size={16} />
          </Button>
        </div>
        <p className='mb-4 text-sm text-gray-500'>
          Add dates when your availability changes from your daily hours.
        </p>

        {/* Overrides List */}
        <div className='mb-4 space-y-3'>
          {overrides.map(override => (
            <div
              key={override.date}
              className='rounded-lg border border-gray-200 p-3 md:p-4'
            >
              <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                  <h4 className='text-sm font-medium md:text-base'>
                    {dayjs(override.date).format('dddd, MMMM D')}
                  </h4>
                  {override.isUnavailable ? (
                    <p className='text-sm text-gray-600'>Unavailable</p>
                  ) : (
                    <div className='space-y-1'>
                      {override.timeRanges.map((range, idx) => (
                        <p key={idx} className='text-sm text-gray-600'>
                          {formatTime24to12(range.start)} -{' '}
                          {formatTime24to12(range.end)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <div className='flex items-center gap-2 self-start sm:self-auto'>
                  <Button
                    variant='clear'
                    size='icon'
                    onClick={() => handleEditOverride(override.date)}
                    className='rounded-lg p-2 hover:bg-gray-100'
                  >
                    <Pen size={16} />
                  </Button>
                  <Button
                    variant='clear'
                    size='icon'
                    onClick={() => {
                      setOverrides(prev =>
                        prev.filter(o => o.date !== override.date)
                      )
                      toast({
                        title: 'Override deleted!',
                        description:
                          'Your availability override has been removed.'
                      })
                    }}
                    className='rounded-lg p-2 hover:bg-gray-100'
                  >
                    <Trash size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button
          type='button'
          variant='secondary'
          className='flex items-center gap-2 rounded-full border border-[#D3D6DA] px-4 py-2 text-sm font-medium'
          onClick={() => setIsOverrideModalOpen(true)}
        >
          <Plus size={16} />
          Add an override
        </Button>
      </div>

      <CalendarOverrideModal
        isOpen={isOverrideModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveOverride}
        disabledDates={overrides
          .filter(o => o.date !== editingOverride?.date)
          .map(o => o.date)}
        editMode={!!editingOverride}
        editData={editingOverride}
      />
    </div>
  )
}
