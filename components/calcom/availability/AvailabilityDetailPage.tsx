'use client'
import { useRouter } from 'next/navigation'
import { useState, useEffect, Fragment } from 'react'
import Button from '@/components/ui/Button'
import {
  Globe,
  Plus,
  ChevronDown,
  ArrowLeft,
  MoreVertical,
  Pen,
  Minus,
  Trash,
  Info
} from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'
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
import { DAY_NAMES, TIME_OPTIONS } from './constants'

function TimeDropdown({
  value,
  onChange
}: {
  value: string
  onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className='relative h-full w-full max-w-[100px]'>
      <button
        type='button'
        className='flex h-full w-full items-center justify-between rounded border bg-white px-2 py-1'
        onClick={() => setOpen(o => !o)}
      >
        <span className='text-sm'>
          {value ? formatTime24to12(value) : '--:--'}
        </span>
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className='absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-md border bg-white shadow-lg'>
          {TIME_OPTIONS.map(opt => (
            <button
              key={opt}
              type='button'
              className={`w-full px-3 py-2 text-left hover:bg-orange-50 ${value === opt ? 'bg-orange-100 text-orange-600' : ''}`}
              onClick={() => {
                onChange(opt)
                setOpen(false)
              }}
            >
              {formatTime24to12(opt)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function AvailabilityDetailPage({
  params
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const { toast } = useToast()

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

  // Handle add time range
  const handleAddRange = (dayName: string) => {
    setDays(prevDays =>
      prevDays.map(day =>
        day.name === dayName
          ? {
              ...day,
              ranges: [...(day.ranges || []), { start: '', end: '' }]
            }
          : day
      )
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
              ranges: (day.ranges || []).map((range, idx) =>
                idx === rangeIdx ? { ...range, [field]: value } : range
              )
            }
          : day
      )
    )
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
                ? [{ start: '', end: '' }]
                : day.ranges || [{ start: '', end: '' }]
            }
          : day
      )
    )
  }

  // Save handler
  const handleSave = async () => {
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
            startTime: dayjs(range.start).format('HH:mm'),
            endTime: dayjs(range.end).format('HH:mm')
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
    }
  }

  // Delete handler
  const handleDelete = async () => {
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
    toast({ title: 'Copied!', description: 'Times copied to selected days.' })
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

  const handleSaveOverride = (
    date: string,
    timeRanges: ITimeRange[],
    isUnavailable: boolean
  ) => {
    const formattedTimeRanges = timeRanges.map(range => ({
      start: `${date}T${range.start}:00.000Z`,
      end: `${date}T${range.end}:00.000Z`
    }))

    if (editingOverride) {
      // Update existing override
      setOverrides(prev =>
        prev.map(o =>
          o.date === editingOverride.date
            ? {
                date,
                timeRanges: isUnavailable ? [] : formattedTimeRanges,
                isUnavailable
              }
            : o
        )
      )
      setEditingOverride(null)
      toast({
        title: 'Override updated!',
        description: 'Your availability override has been updated.'
      })
    } else {
      // Add new override
      setOverrides(prev => [
        ...prev,
        {
          date,
          timeRanges: isUnavailable ? [] : formattedTimeRanges,
          isUnavailable
        }
      ])
      toast({
        title: 'Override saved!',
        description: 'Your availability override has been saved.'
      })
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

        // Transform overrides
        const transformedOverrides =
          schedule.dateOverrides?.map(override => ({
            date: override.date,
            timeRanges: [
              {
                start: override.startTime,
                end: override.endTime
              }
            ],
            isUnavailable: false
          })) || []

        setOverrides(transformedOverrides)
      } catch (error: unknown) {
        handleApiError(error, 'Failed to fetch schedule')
        router.push('/cal/availability')
      } finally {
        setIsLoading(false)
      }
    }

    fetchSchedule()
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
    <div className='min-h-screen w-full bg-white p-8'>
      {/* Header with back button, name, and Save/Delete buttons */}
      <div className='mb-6 flex items-center justify-between'>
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
                    className='text-[18px] font-bold outline-none'
                    autoFocus
                  />
                </div>
              ) : (
                <>
                  <h1 className='text-[18px] font-bold'>{editedName}</h1>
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
            <span className='text-sm text-gray-500'>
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
        <div className='flex items-center gap-4'>
          <label className='flex items-center gap-4 text-sm font-medium'>
            Set to Default
            <Switch
              checked={isDefault}
              onCheckedChange={() => setIsDefault(v => !v)}
              id='set-default-switch'
            />
          </label>
          <hr className='h-4 w-[1px] bg-[#E3E5E8]' />
          <Button
            variant='ghost'
            size='icon'
            className='h-fit w-fit p-0 text-red-500 hover:bg-transparent'
            onClick={handleDelete}
            title='Delete'
          >
            <BinIcon />
          </Button>
          <hr className='h-5 w-[1px] bg-[#E3E5E8]' />
          <Button
            variant='primary'
            size='primary'
            className='rounded-full bg-primary-500 px-5 py-2 !text-[13px] text-base font-semibold text-white shadow-md'
            onClick={handleSave}
          >
            Save
          </Button>
        </div>
      </div>
      <div className='grid grid-cols-1 gap-8 md:grid-cols-[1fr_407px]'>
        <div className='flex w-full min-w-[350px] flex-1 flex-col gap-4 rounded-xl border bg-white p-6'>
          {days.map((day, idx) => (
            <div key={day.name} className='relative min-h-[40px]'>
              {/* Main row with all elements */}
              <div className='mb-2 flex items-center'>
                {/* Day toggle and label - Fixed width */}
                <div className='flex w-[150px] items-center'>
                  <Switch
                    checked={day.available}
                    onCheckedChange={() => handleToggleDay(day.name)}
                    id={`toggle-${day.name}`}
                  />
                  <label
                    htmlFor={`toggle-${day.name}`}
                    className='ml-2 cursor-pointer text-sm font-medium text-gray-700'
                  >
                    {day.name}
                  </label>
                </div>

                {day.available && day.ranges && day.ranges.length > 0 && (
                  <>
                    {/* First time range inline */}
                    <div className='flex items-center'>
                      <div className='w-[100px]'>
                        <TimeDropdown
                          value={day.ranges[0].start}
                          onChange={v =>
                            handleRangeChange(day.name, 0, 'start', v)
                          }
                        />
                      </div>
                      <div className='flex w-8 items-center justify-center'>
                        <Minus size={16} />
                      </div>
                      <div className='w-[100px]'>
                        <TimeDropdown
                          value={day.ranges[0].end}
                          onChange={v =>
                            handleRangeChange(day.name, 0, 'end', v)
                          }
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className='ml-3 flex items-center gap-3'>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='h-fit w-fit p-1'
                        onClick={() => handleAddRange(day.name)}
                        disabled={!day.available}
                        title='Add time range'
                      >
                        <Plus color='#5C6167' size={18} />
                      </Button>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='relative h-fit w-fit p-1'
                        title='Copy times to...'
                        onClick={() => handleCopyClick(idx)}
                        disabled={!day.available}
                      >
                        {copyPopover.open && copyPopover.dayIdx === idx ? (
                          <MoreVertical />
                        ) : (
                          <CopyIcon />
                        )}
                      </Button>

                      {/* Popover for copy times */}
                      {copyPopover.open && copyPopover.dayIdx === idx && (
                        <div className='absolute right-0 top-8 z-50 w-64 rounded-xl border bg-white p-4 shadow-xl'>
                          <div className='mb-3 text-xs font-semibold text-gray-500'>
                            COPY TIMES TO
                          </div>
                          <div className='mb-4 flex flex-col gap-2'>
                            <label className='flex cursor-pointer items-center gap-2'>
                              <input
                                type='checkbox'
                                checked={
                                  copySelections.length === DAY_NAMES.length
                                }
                                onChange={handleCopySelectAll}
                              />
                              <span className='font-medium'>Select all</span>
                            </label>
                            {DAY_NAMES.map(dayName => (
                              <label
                                key={dayName}
                                className='flex cursor-pointer items-center gap-2'
                              >
                                <input
                                  type='checkbox'
                                  checked={copySelections.includes(dayName)}
                                  onChange={() => handleCopySelect(dayName)}
                                />
                                <span>{dayName}</span>
                              </label>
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
                              className='rounded-full !bg-orange-500 px-6'
                              onClick={handleCopyApply}
                            >
                              Apply
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Additional time ranges */}
              {day.available && day.ranges && day.ranges.length > 1 && (
                <div className='ml-[150px]'>
                  {day.ranges.slice(1).map((range, rangeIdx) => (
                    <div key={rangeIdx} className='mb-2 flex items-center'>
                      <div className='w-[100px]'>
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
                      <div className='flex w-8 items-center justify-center'>
                        <Minus size={16} />
                      </div>
                      <div className='w-[100px]'>
                        <TimeDropdown
                          value={range.end}
                          onChange={v =>
                            handleRangeChange(day.name, rangeIdx + 1, 'end', v)
                          }
                        />
                      </div>
                      <Button
                        variant='ghost'
                        size='icon'
                        className='ml-3 h-fit w-fit p-1'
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
                        <Trash color='#5C6167' size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className='flex w-full min-w-[300px] flex-col gap-4'>
          <label className='mb-1 block text-sm font-medium'>Timezone</label>
          <div className='flex items-center gap-2'>
            <Globe size={16} />
            <select
              className='w-full rounded-lg border px-4 py-2'
              value={timezone}
              onChange={e => setTimezone(e.target.value)}
            >
              <option>USA / New York</option>
              <option>Europe / London</option>
              <option>Asia / Kolkata</option>
            </select>
          </div>
        </div>
      </div>
      <div className='mt-6'>
        <div className='mb-2 flex items-center gap-2'>
          <h3 className='text-sm font-medium'>Date overrides</h3>
          <Button
            variant='ghost'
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
              className='rounded-lg border border-gray-200 p-4'
            >
              <div className='flex items-center justify-between'>
                <div>
                  <h4 className='font-medium'>
                    {dayjs(override.date).format('dddd, MMMM D')}
                  </h4>
                  {override.isUnavailable ? (
                    <p className='text-sm text-gray-600'>Unavailable</p>
                  ) : (
                    <div className='space-y-1'>
                      {override.timeRanges.map((range, idx) => (
                        <p key={idx} className='text-sm text-gray-600'>
                          {dayjs(range.start).format('h:mm A')} -{' '}
                          {dayjs(range.end).format('h:mm A')}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    variant='ghost'
                    size='icon'
                    onClick={() => handleEditOverride(override.date)}
                    className='rounded-lg p-2 hover:bg-gray-100'
                  >
                    <Pen size={16} />
                  </Button>
                  <Button
                    variant='ghost'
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

        <button
          type='button'
          className='flex items-center gap-2 rounded-28 border border-[#D3D6DA] px-4 py-2 text-sm font-medium'
          onClick={() => setIsOverrideModalOpen(true)}
        >
          <Plus size={16} />
          Add an override
        </button>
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
