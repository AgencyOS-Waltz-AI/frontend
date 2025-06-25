import React, {
  useState,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle
} from 'react'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import BinIcon from '@/components/icons/BinIcon'
import Label from '@/components/ui/Label'
import {
  bufferOptions,
  BUFFER_VALUES,
  INTERVAL_VALUES,
  intervalOptions,
  BOOKING_LIMIT_OPTIONS,
  DURATION_LIMIT_OPTIONS,
  PERIOD_UNIT_OPTIONS,
  BufferOption,
  IntervalOption
} from './constants'
import { useCal } from '../UnifiedCalProvider'
import { calcomApi } from '../api/client'
import { toast } from '@/hooks/use-toast'
import { handleApiError } from '@/utils/utils'
import {
  BookingLimitType,
  DurationLimitType,
  ILimitFreqItem,
  IDurationLimitItem
} from '../types/event'
import CalendarView from '../bookings/CalendarView'
import dayjs, { Dayjs } from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import {
  getBufferOption,
  getIntervalOption,
  getNoticeTimeAndUnit,
  convertToMinutes,
  convertBookingLimitsToArray,
  convertArrayToBookingLimits,
  convertDurationLimitsToArray,
  convertArrayToDurationLimits
} from '../utils/limitSettings'
import { Loading } from '../ui/loading'

// Extend dayjs with UTC and timezone plugins
dayjs.extend(utc)
dayjs.extend(timezone)

const LimitsSettings = forwardRef((props, ref) => {
  const { updateEventType, singleEvent, isLoadingEvent } = useCal()

  // Buffer, notice, interval
  const [before, setBefore] = useState<BufferOption>(
    getBufferOption(singleEvent?.beforeEventBuffer || 0)
  )
  const [after, setAfter] = useState<BufferOption>(
    getBufferOption(singleEvent?.afterEventBuffer || 0)
  )
  const [notice, setNotice] = useState(() => {
    const minutes = singleEvent?.minimumBookingNotice || 0
    return getNoticeTimeAndUnit(minutes).time
  })
  const [noticeUnit, setNoticeUnit] = useState<'Minutes' | 'Hours'>(() => {
    const minutes = singleEvent?.minimumBookingNotice || 0
    return getNoticeTimeAndUnit(minutes).unit
  })
  const [timeSlotInterval, setTimeSlotInterval] = useState<IntervalOption>(
    getIntervalOption(singleEvent?.slotInterval || null)
  )

  // Toggles and their related states
  const [limitFreq, setLimitFreq] = useState(!!singleEvent?.bookingLimits)
  const [limitFreqList, setLimitFreqList] = useState<ILimitFreqItem[]>(() =>
    singleEvent?.bookingLimits
      ? convertBookingLimitsToArray(singleEvent.bookingLimits)
      : []
  )

  const [firstSlot, setFirstSlot] = useState(
    !!singleEvent?.onlyShowFirstAvailableSlot
  )

  const [limitDuration, setLimitDuration] = useState(
    !!singleEvent?.durationLimits
  )
  const [limitDurationList, setLimitDurationList] = useState<
    IDurationLimitItem[]
  >(() =>
    singleEvent?.durationLimits
      ? convertDurationLimitsToArray(singleEvent.durationLimits)
      : []
  )

  // Future bookings state
  const [limitFuture, setLimitFuture] = useState(
    singleEvent?.periodType !== 'UNLIMITED'
  )
  const [futureDays, setFutureDays] = useState(
    String(singleEvent?.periodDays || '30')
  )
  const [periodCountCalendarDays, setPeriodCountCalendarDays] = useState(
    singleEvent?.periodCountCalendarDays ?? false
  )
  const [isRollingWindow, setIsRollingWindow] = useState(
    singleEvent?.periodType === 'ROLLING_WINDOW'
  )
  const [showDateRange, setShowDateRange] = useState(
    singleEvent?.periodType === 'RANGE'
  )
  const [dateStart, setDateStart] = useState(
    singleEvent?.periodStartDate || new Date().toISOString().split('T')[0]
  )
  const [dateEnd, setDateEnd] = useState(
    singleEvent?.periodEndDate || new Date().toISOString().split('T')[0]
  )

  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedEndDate, setSelectedEndDate] = useState<Dayjs>(dayjs(dateEnd))

  const calendarRef = useRef<HTMLDivElement>(null)

  // Get available limit types that haven't been used yet
  const getAvailableLimitTypes = () => {
    const usedTypes = new Set(limitFreqList.map(item => item.type))
    return BOOKING_LIMIT_OPTIONS.filter(option => !usedTypes.has(option.value))
  }

  // Get available duration limit types that haven't been used yet
  const getAvailableDurationLimitTypes = () => {
    const usedTypes = new Set(limitDurationList.map(item => item.type))
    return DURATION_LIMIT_OPTIONS.filter(option => !usedTypes.has(option.value))
  }

  const handleSave = async () => {
    if (!singleEvent?.id) return

    try {
      const updatedEventType = {
        ...singleEvent,
        beforeEventBuffer: BUFFER_VALUES[before],
        afterEventBuffer: BUFFER_VALUES[after],
        minimumBookingNotice: convertToMinutes(notice, noticeUnit),
        slotInterval: INTERVAL_VALUES[timeSlotInterval],
        onlyShowFirstAvailableSlot: firstSlot,
        bookingLimits: limitFreq
          ? convertArrayToBookingLimits(limitFreqList)
          : null,
        durationLimits: limitDuration
          ? convertArrayToDurationLimits(limitDurationList)
          : null,
        periodType: limitFuture
          ? showDateRange
            ? ('RANGE' as const)
            : isRollingWindow
              ? ('ROLLING_WINDOW' as const)
              : ('ROLLING' as const)
          : ('UNLIMITED' as const),
        periodDays: limitFuture && !showDateRange ? Number(futureDays) : null,
        periodStartDate: limitFuture && showDateRange ? dateStart : null,
        periodEndDate: limitFuture && showDateRange ? dateEnd : null,
        periodCountCalendarDays: periodCountCalendarDays
      }

      await calcomApi.updateEventTypeAPI(singleEvent.id, updatedEventType)
      updateEventType(singleEvent.id, updatedEventType)
      toast({ variant: 'success', title: 'Limits settings updated successfully' })
    } catch (error) {
      handleApiError(error, 'Failed to update limits settings')
      toast({
        title: 'Failed to update limits settings',
        variant: 'destructive'
      })
    }
  }

  // Expose handleSave to parent through ref
  useImperativeHandle(ref, () => ({
    handleSave
  }))

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (singleEvent) {
      setBefore(getBufferOption(singleEvent.beforeEventBuffer || 0))
      setAfter(getBufferOption(singleEvent.afterEventBuffer || 0))

      const { time, unit } = getNoticeTimeAndUnit(
        singleEvent.minimumBookingNotice || 0
      )
      setNotice(time)
      setNoticeUnit(unit)

      setTimeSlotInterval(getIntervalOption(singleEvent.slotInterval || null))
      setFirstSlot(!!singleEvent.onlyShowFirstAvailableSlot)
      setLimitFreq(!!singleEvent.bookingLimits)
      setLimitDuration(!!singleEvent.durationLimits)
      setLimitFuture(singleEvent.periodType !== 'UNLIMITED')
      setFutureDays(String(singleEvent.periodDays || '30'))
      setPeriodCountCalendarDays(singleEvent.periodCountCalendarDays ?? false)
      setIsRollingWindow(singleEvent.periodType === 'ROLLING_WINDOW')
      setShowDateRange(singleEvent.periodType === 'RANGE')
      if (singleEvent.periodStartDate) {
        setDateStart(singleEvent.periodStartDate)
        setDateEnd(singleEvent.periodEndDate || dateEnd)
      }
      setLimitFreqList(convertBookingLimitsToArray(singleEvent.bookingLimits))
      setLimitDurationList(
        convertDurationLimitsToArray(singleEvent.durationLimits)
      )
    }
  }, [singleEvent])

  if (isLoadingEvent) {
    return <Loading />
  }

  return (
    <div className='mx-auto w-full p-0 lg:p-10'>
      {/* Top grid */}
      <div className='mb-6 grid grid-cols-2 gap-x-4 gap-y-6 rounded-xl border border-gray-200 bg-white p-6'>
        <div className='flex flex-col'>
          <Label
            text='Before event'
            className='mb-1 block text-sm font-medium text-gray-900'
          />
          <Select
            value={before}
            onValueChange={(value: BufferOption) => setBefore(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder='Select buffer time' />
            </SelectTrigger>
            <SelectContent>
              {bufferOptions.map(opt => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className='flex flex-col'>
          <Label
            text='After event'
            className='mb-1 block text-sm font-medium text-gray-900'
          />
          <Select
            value={after}
            onValueChange={(value: BufferOption) => setAfter(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder='Select buffer time' />
            </SelectTrigger>
            <SelectContent>
              {bufferOptions.map(opt => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className='flex flex-col'>
          <Label
            text='Minimum Notice'
            className='mb-1 block text-sm font-medium text-gray-900'
          />
          <div className='flex items-center gap-4'>
            <Input
              type='number'
              value={notice}
              onChange={setNotice}
              placeholder='Enter notice time'
              name='notice'
              id='notice'
              variant='secondary'
              className='h-10 w-full p-[8px_12px] text-sm'
              wrapperClassName='w-full'
            />
            <Select
              value={noticeUnit}
              onValueChange={(value: 'Minutes' | 'Hours') => {
                setNoticeUnit(value)
                // Convert the current value to the new unit
                const currentMinutes = convertToMinutes(notice, noticeUnit)
                const { time } = getNoticeTimeAndUnit(currentMinutes)
                setNotice(time)
              }}
            >
              <SelectTrigger className='w-full'>
                <SelectValue placeholder='Select unit' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='Hours'>Hours</SelectItem>
                <SelectItem value='Minutes'>Minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className='flex flex-col'>
          <Label
            text='Time-slot intervals'
            className='mb-1 block text-sm font-medium text-gray-900'
          />
          <Select
            value={timeSlotInterval}
            onValueChange={(value: IntervalOption) =>
              setTimeSlotInterval(value)
            }
          >
            <SelectTrigger>
              <SelectValue placeholder='Select interval' />
            </SelectTrigger>
            <SelectContent>
              {intervalOptions.map(opt => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {/* Limit booking frequency */}
      <div className='mb-4 rounded-xl border border-gray-200 bg-white p-6'>
        <div className='mb-2 flex items-center justify-between'>
          <div>
            <div className='font-semibold'>Limit booking frequency</div>
            <div className='text-sm text-gray-500'>
              Limit how many times this event can be booked
            </div>
          </div>
          <Switch
            checked={limitFreq}
            onCheckedChange={checked => {
              setLimitFreq(checked)
              // When toggle is turned on and list is empty, add default "per day" option
              if (checked && limitFreqList.length === 0) {
                setLimitFreqList([{ type: 'PER_DAY', value: '1' }])
              }
            }}
          />
        </div>
        {limitFreq && (
          <div className='mt-4 flex flex-col gap-2'>
            {limitFreqList.map((item, i) => (
              <div key={i} className='flex items-center gap-4'>
                <Input
                  type='number'
                  value={item.value}
                  min={1}
                  onChange={value => {
                    if (value.startsWith('-')) {
                      return
                    }

                    const list = [...limitFreqList]
                    list[i].value = value
                    setLimitFreqList(list)
                  }}
                  placeholder='Enter value'
                  name={`freq-value-${i}`}
                  id={`freq-value-${i}`}
                  variant='secondary'
                  className='h-10 w-full p-[8px_12px] text-sm'
                  wrapperClassName='w-20'
                />
                <Select
                  value={item.type}
                  onValueChange={(value: BookingLimitType) => {
                    const list = [...limitFreqList]
                    list[i].type = value
                    setLimitFreqList(list)
                  }}
                >
                  <SelectTrigger className='w-[120px]'>
                    <SelectValue placeholder='Select frequency' />
                  </SelectTrigger>
                  <SelectContent>
                    {BOOKING_LIMIT_OPTIONS.map(option => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        disabled={limitFreqList.some(
                          (freq, idx) => freq.type === option.value && idx !== i
                        )}
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {/* Only show delete button if there's more than one item */}
                {limitFreqList.length > 1 && (
                  <Button
                    variant='clear'
                    onClick={() =>
                      setLimitFreqList(list =>
                        list.filter((_, idx) => idx !== i)
                      )
                    }
                  >
                    <BinIcon />
                  </Button>
                )}
              </div>
            ))}
            {limitFreqList.length < BOOKING_LIMIT_OPTIONS.length && (
              <Button
                variant='clear'
                className='mt-2 flex items-center justify-start text-[13px] text-[#5C6167]'
                onClick={() => {
                  const availableTypes = getAvailableLimitTypes()
                  if (availableTypes.length > 0) {
                    setLimitFreqList(list => [
                      ...list,
                      { type: availableTypes[0].value, value: '1' }
                    ])
                  }
                }}
              >
                <Plus className='mr-1 h-4 w-4' />
                <span className='font-semibold'>Add Limit</span>
              </Button>
            )}
          </div>
        )}
      </div>
      {/* Only show first slot */}
      <div className='mb-4 rounded-xl border border-gray-200 bg-white p-6'>
        <div className='flex items-center justify-between'>
          <div>
            <div className='font-semibold'>
              Only show the first slot of each day as available
            </div>
            <div className='text-sm text-gray-500'>
              This will limit your availability for this event type to one slot
              per day, scheduled at the earliest available time.
            </div>
          </div>
          <Switch checked={firstSlot} onCheckedChange={setFirstSlot} />
        </div>
      </div>
      {/* Limit total booking duration */}
      <div className='mb-4 rounded-xl border border-gray-200 bg-white p-6'>
        <div className='mb-2 flex items-center justify-between'>
          <div>
            <div className='font-semibold'>Limit total booking duration</div>
            <div className='text-sm text-gray-500'>
              Limit total amount of time that this event can be booked
            </div>
          </div>
          <Switch checked={limitDuration} onCheckedChange={setLimitDuration} />
        </div>
        {limitDuration && (
          <div className='mt-4 flex flex-col gap-2'>
            {limitDurationList.map((item, i) => (
              <div key={i} className='flex items-center gap-4'>
                <div className='relative flex-1'>
                  <Input
                    type='number'
                    value={item.value}
                    onChange={value => {
                      const list = [...limitDurationList]
                      list[i].value = value
                      setLimitDurationList(list)
                    }}
                    placeholder='Enter duration in minutes'
                    name={`duration-value-${i}`}
                    id={`duration-value-${i}`}
                    variant='secondary'
                    className='h-10 w-full p-[8px_12px] pr-16 text-sm'
                  />
                  <span className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500'>
                    Minutes
                  </span>
                </div>
                <Select
                  value={item.type}
                  onValueChange={(value: DurationLimitType) => {
                    const list = [...limitDurationList]
                    list[i].type = value
                    setLimitDurationList(list)
                  }}
                >
                  <SelectTrigger className='w-[120px]'>
                    <SelectValue placeholder='Select period' />
                  </SelectTrigger>
                  <SelectContent>
                    {DURATION_LIMIT_OPTIONS.map(option => (
                      <SelectItem
                        key={option.value}
                        value={option.value}
                        disabled={limitDurationList.some(
                          (duration, idx) =>
                            duration.type === option.value && idx !== i
                        )}
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant='clear'
                  onClick={() =>
                    setLimitDurationList(list =>
                      list.filter((_, idx) => idx !== i)
                    )
                  }
                >
                  <BinIcon />
                </Button>
              </div>
            ))}
            {limitDurationList.length < DURATION_LIMIT_OPTIONS.length && (
              <Button
                variant='clear'
                className='mt-2 flex items-center justify-start text-[13px] text-[#5C6167]'
                onClick={() => {
                  const availableTypes = getAvailableDurationLimitTypes()
                  if (availableTypes.length > 0) {
                    setLimitDurationList(list => [
                      ...list,
                      { type: availableTypes[0].value, value: '60' }
                    ])
                  }
                }}
              >
                <Plus className='mr-1 h-4 w-4' />
                <span className='font-semibold'>Add Limit</span>
              </Button>
            )}
          </div>
        )}
      </div>
      {/* Limit future bookings */}
      <div className='mb-4 rounded-xl border border-gray-200 bg-white p-6'>
        <div className='mb-4 flex items-center justify-between'>
          <div>
            <div className='font-semibold'>Limit future bookings</div>
            <div className='text-sm text-gray-500'>
              Limit how far in the future this event can be booked
            </div>
          </div>
          <Switch checked={limitFuture} onCheckedChange={setLimitFuture} />
        </div>
        {limitFuture && (
          <div className='space-y-4'>
            <div className='flex items-start gap-4'>
              <div className='flex items-center gap-2'>
                <input
                  type='radio'
                  id='rolling-period'
                  checked={!showDateRange}
                  onChange={() => setShowDateRange(false)}
                  className='mt-1'
                />
                <div className='flex-1'>
                  <div className='flex items-center gap-2'>
                    <Input
                      type='number'
                      value={futureDays}
                      onChange={setFutureDays}
                      disabled={showDateRange}
                      placeholder='30'
                      name='future-days'
                      id='future-days'
                      variant='secondary'
                      className='h-10 w-20 p-[8px_12px] text-sm'
                    />
                    <Select
                      value={String(periodCountCalendarDays)}
                      onValueChange={value =>
                        setPeriodCountCalendarDays(value === 'true')
                      }
                      disabled={showDateRange}
                    >
                      <SelectTrigger className='w-[160px]'>
                        <SelectValue placeholder='Select period type' />
                      </SelectTrigger>
                      <SelectContent>
                        {PERIOD_UNIT_OPTIONS.map(option => (
                          <SelectItem
                            key={String(option.value)}
                            value={String(option.value)}
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <span className='text-gray-600'>into the future</span>
                  </div>
                  <label className='mt-2 flex items-center gap-2'>
                    <input
                      type='checkbox'
                      checked={isRollingWindow}
                      onChange={e => {
                        setIsRollingWindow(e.target.checked)
                        if (e.target.checked && showDateRange) {
                          setShowDateRange(false)
                        }
                      }}
                    />
                    <span className='text-sm text-gray-600'>
                      Always {futureDays}{' '}
                      {periodCountCalendarDays ? 'calendar' : 'business'} days
                      available
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className='flex items-start gap-2'>
              <input
                type='radio'
                id='date-range'
                checked={showDateRange}
                onChange={() => {
                  setShowDateRange(true)
                  setIsRollingWindow(false)
                }}
                className='mt-1'
              />
              <div className='flex-1'>
                <label htmlFor='date-range' className='text-sm font-medium'>
                  Within a date range
                </label>
                <div className='relative mt-2' ref={calendarRef}>
                  <div
                    className='cursor-pointer'
                    onClick={() => showDateRange && setShowCalendar(true)}
                  >
                    <Input
                      type='text'
                      value={`${dayjs().format('MMM DD, YYYY')} - ${selectedEndDate?.format('MMM DD, YYYY') || ''}`}
                      onChange={() => {}} // Empty function since we handle changes through calendar
                      disabled={!showDateRange}
                      name='date-range'
                      id='date-range'
                      variant='secondary'
                      className='cursor-pointer text-sm'
                      placeholder='Select end date'
                    />
                  </div>
                  {showCalendar && showDateRange && (
                    <div className='absolute left-0 top-full z-50 mt-1'>
                      <div className='rounded-lg border bg-white shadow-lg'>
                        <CalendarView
                          selectedDate={selectedEndDate}
                          onDateSelect={(date: Dayjs) => {
                            // Get today in user's local timezone
                            const localToday = dayjs()
                              .tz(dayjs.tz.guess())
                              .startOf('day')
                            if (date.isBefore(localToday)) {
                              return // Don't allow selecting dates before today
                            }
                            setSelectedEndDate(date)

                            // Set start date using user's local timezone
                            const startDate = localToday.format(
                              'YYYY-MM-DDTHH:mm:ss[Z]'
                            )
                            setDateStart(startDate)

                            // Set end date to end of selected day in user's timezone
                            const endDate = date
                              .tz(dayjs.tz.guess())
                              .endOf('day')
                              .format('YYYY-MM-DDTHH:mm:ss[Z]')
                            setDateEnd(endDate)

                            setShowCalendar(false)
                          }}
                          className='w-[500px]'
                          disabledDates={[
                            ...Array(
                              dayjs()
                                .tz(dayjs.tz.guess())
                                .startOf('day')
                                .date() - 1
                            )
                          ].map((_, i) =>
                            dayjs()
                              .tz(dayjs.tz.guess())
                              .startOf('month')
                              .add(i, 'day')
                              .format('YYYY-MM-DD')
                          )}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
})

LimitsSettings.displayName = 'LimitsSettings'

export default LimitsSettings
