import BinIcon from '@/components/icons/BinIcon'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Label from '@/components/ui/Label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import dayjs, { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { Plus } from 'lucide-react'
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useCallback,
  useMemo
} from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useCal } from '../UnifiedCalProvider'
import CalendarView from '../bookings/CalendarView'
import {
  BookingLimitType,
  DurationLimitType,
  IDurationLimitItem,
  IEventTypeFormData,
  ILimitFreqItem
} from '../types/event'
import { Loading } from '../ui/loading'
import {
  convertArrayToBookingLimits,
  convertArrayToDurationLimits,
  convertToMinutes,
  getBufferOption,
  getIntervalOption,
  getNoticeTimeAndUnit
} from '../utils/limitSettings'
import {
  BOOKING_LIMIT_OPTIONS,
  BUFFER_VALUES,
  BufferOption,
  bufferOptions,
  DURATION_LIMIT_OPTIONS,
  INTERVAL_VALUES,
  IntervalOption,
  intervalOptions,
  PERIOD_UNIT_OPTIONS
} from './constants'

// Extend dayjs with UTC and timezone plugins
dayjs.extend(utc)
dayjs.extend(timezone)

const LimitsSettings = forwardRef<
  { handleSave: () => void },
  { form: UseFormReturn<IEventTypeFormData> }
>((props, ref) => {
  const { isLoadingEvent } = useCal()
  const { form } = props
  const { setValue, watch } = form

  // Get form values
  const formValues = watch()

  // Memoized derived values
  const before = useMemo(
    () => getBufferOption(formValues.beforeEventBuffer || 0),
    [formValues.beforeEventBuffer]
  )
  const after = useMemo(
    () => getBufferOption(formValues.afterEventBuffer || 0),
    [formValues.afterEventBuffer]
  )
  const notice = useMemo(
    () => getNoticeTimeAndUnit(formValues.minimumBookingNotice || 0).time,
    [formValues.minimumBookingNotice]
  )
  const noticeUnit = useMemo(
    () => getNoticeTimeAndUnit(formValues.minimumBookingNotice || 0).unit,
    [formValues.minimumBookingNotice]
  )
  const timeSlotInterval = useMemo(
    () => getIntervalOption(formValues.slotInterval || null),
    [formValues.slotInterval]
  )
  const limitFreqList = useMemo(
    () => (formValues.limitFreqList || []) as ILimitFreqItem[],
    [formValues.limitFreqList]
  )
  const limitDurationList = useMemo(
    () => (formValues.limitDurationList || []) as IDurationLimitItem[],
    [formValues.limitDurationList]
  )
  const selectedEndDate = useMemo(
    () =>
      formValues.selectedEndDate &&
      typeof formValues.selectedEndDate === 'object' &&
      'format' in formValues.selectedEndDate
        ? (formValues.selectedEndDate as Dayjs)
        : dayjs(),
    [formValues.selectedEndDate]
  )

  const limitFuture = formValues.limitFuture || false

  // Toggles and their related states - use form values directly
  const limitFreq = formValues.limitFreq || false
  const firstSlot = formValues.onlyShowFirstAvailableSlot || false
  const limitDuration = formValues.limitDuration || false
  const futureDays = formValues.futureDays || '30'
  const periodCountCalendarDays = formValues.periodCountCalendarDays || false
  const isRollingWindow = formValues.isRollingWindow || false
  const showDateRange = formValues.showDateRange || false
  const dateEnd = formValues.dateEnd || new Date().toISOString().split('T')[0]

  const [showCalendar, setShowCalendar] = useState(false)

  const calendarRef = useRef<HTMLDivElement>(null)

  // Get available limit types that haven't been used yet
  const getAvailableLimitTypes = useCallback(() => {
    const usedTypes = new Set(limitFreqList.map(item => item.type))
    return BOOKING_LIMIT_OPTIONS.filter(option => !usedTypes.has(option.value))
  }, [limitFreqList])

  // Get available duration limit types that haven't been used yet
  const getAvailableDurationLimitTypes = useCallback(() => {
    const usedTypes = new Set(limitDurationList.map(item => item.type))
    return DURATION_LIMIT_OPTIONS.filter(option => !usedTypes.has(option.value))
  }, [limitDurationList])

  // Helper functions to update form values
  const updateFormValue = useCallback(
    (key: keyof IEventTypeFormData, value: unknown) => {
      setValue(key, value)
    },
    [setValue]
  )

  const updateLimitFreqList = useCallback(
    (newList: ILimitFreqItem[]) => {
      updateFormValue('limitFreqList', newList)
      updateFormValue(
        'bookingLimits',
        newList.length > 0 ? convertArrayToBookingLimits(newList) : null
      )
    },
    [updateFormValue]
  )

  const updateLimitDurationList = useCallback(
    (newList: IDurationLimitItem[]) => {
      updateFormValue('limitDurationList', newList)
      updateFormValue(
        'durationLimits',
        newList.length > 0 ? convertArrayToDurationLimits(newList) : null
      )
    },
    [updateFormValue]
  )

  const updatePeriodType = useCallback(
    (
      newLimitFuture: boolean,
      newShowDateRange: boolean,
      newIsRollingWindow: boolean
    ) => {
      const newPeriodType = newLimitFuture
        ? newShowDateRange
          ? 'RANGE'
          : newIsRollingWindow
            ? 'ROLLING_WINDOW'
            : 'ROLLING'
        : 'UNLIMITED'
      updateFormValue('periodType', newPeriodType)

      // Update related fields
      if (newLimitFuture && !newShowDateRange) {
        updateFormValue('periodDays', Number(futureDays))
        updateFormValue('periodStartDate', undefined)
        updateFormValue('periodEndDate', undefined)
      } else if (newLimitFuture && newShowDateRange) {
        updateFormValue('periodDays', undefined)
        updateFormValue(
          'periodStartDate',
          new Date().toISOString().split('T')[0]
        )
        updateFormValue('periodEndDate', dateEnd)
      } else {
        updateFormValue('periodDays', undefined)
        updateFormValue('periodStartDate', undefined)
        updateFormValue('periodEndDate', undefined)
      }
    },
    [updateFormValue, futureDays, dateEnd]
  )

  useImperativeHandle(ref, () => ({
    handleSave: () => {
      // Form values are automatically updated through the useEffect below
    }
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
            onValueChange={(value: BufferOption) =>
              updateFormValue('beforeEventBuffer', BUFFER_VALUES[value])
            }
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
            onValueChange={(value: BufferOption) =>
              updateFormValue('afterEventBuffer', BUFFER_VALUES[value])
            }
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
              onChange={value => {
                const newMinutes = convertToMinutes(value, noticeUnit)
                updateFormValue('minimumBookingNotice', newMinutes)
              }}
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
                updateFormValue(
                  'minimumBookingNotice',
                  convertToMinutes(notice, value)
                )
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
              updateFormValue('slotInterval', INTERVAL_VALUES[value])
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
              updateFormValue('limitFreq', checked)
              // When toggle is turned on and list is empty, add default "per day" option
              if (checked && limitFreqList.length === 0) {
                updateLimitFreqList([{ type: 'PER_DAY', value: '1' }])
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
                    updateLimitFreqList(list)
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
                    updateLimitFreqList(list)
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
                    type='button'
                    onClick={e => {
                      e.preventDefault()
                      e.stopPropagation()
                      const newList = limitFreqList.filter(
                        (_, idx) => idx !== i
                      )
                      updateLimitFreqList(newList)
                    }}
                  >
                    <BinIcon />
                  </Button>
                )}
              </div>
            ))}
            {limitFreqList.length < BOOKING_LIMIT_OPTIONS.length && (
              <Button
                variant='clear'
                type='button'
                className='mt-2 flex items-center justify-start text-[13px] text-[#5C6167]'
                onClick={e => {
                  e.preventDefault()
                  e.stopPropagation()
                  const availableTypes = getAvailableLimitTypes()
                  if (availableTypes.length > 0) {
                    const newList = [
                      ...limitFreqList,
                      { type: availableTypes[0].value, value: '1' }
                    ]
                    updateLimitFreqList(newList)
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
          <Switch
            checked={firstSlot}
            onCheckedChange={checked =>
              updateFormValue('onlyShowFirstAvailableSlot', checked)
            }
          />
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
          <Switch
            checked={limitDuration}
            onCheckedChange={checked =>
              updateFormValue('limitDuration', checked)
            }
          />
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
                      updateLimitDurationList(list)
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
                    updateLimitDurationList(list)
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
                  type='button'
                  onClick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    const newList = limitDurationList.filter(
                      (_, idx) => idx !== i
                    )
                    updateLimitDurationList(newList)
                  }}
                >
                  <BinIcon />
                </Button>
              </div>
            ))}
            {limitDurationList.length < DURATION_LIMIT_OPTIONS.length && (
              <Button
                variant='clear'
                type='button'
                className='mt-2 flex items-center justify-start text-[13px] text-[#5C6167]'
                onClick={e => {
                  e.preventDefault()
                  e.stopPropagation()
                  const availableTypes = getAvailableDurationLimitTypes()
                  if (availableTypes.length > 0) {
                    const newList = [
                      ...limitDurationList,
                      { type: availableTypes[0].value, value: '60' }
                    ]
                    updateLimitDurationList(newList)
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
          <Switch
            checked={limitFuture}
            onCheckedChange={checked => {
              updateFormValue('limitFuture', checked)
              updatePeriodType(checked, showDateRange, isRollingWindow)
            }}
          />
        </div>
        {limitFuture && (
          <div className='space-y-4'>
            <RadioGroup
              value={showDateRange ? 'date-range' : 'rolling-period'}
              onValueChange={value => {
                if (value === 'rolling-period') {
                  updateFormValue('showDateRange', false)
                  updatePeriodType(limitFuture, false, isRollingWindow)
                } else if (value === 'date-range') {
                  updateFormValue('showDateRange', true)
                  updateFormValue('isRollingWindow', false)
                  updatePeriodType(limitFuture, true, false)
                }
              }}
              className='space-y-4'
            >
              <div className='flex items-start gap-4'>
                <div className='flex items-center gap-2'>
                  <RadioGroupItem
                    value='rolling-period'
                    id='rolling-period'
                    className='mt-1'
                  />
                  <div className='flex-1'>
                    <div className='flex items-center gap-2'>
                      <Input
                        type='number'
                        value={futureDays}
                        onChange={value => {
                          updateFormValue('futureDays', value)
                          updatePeriodType(
                            limitFuture,
                            showDateRange,
                            isRollingWindow
                          )
                        }}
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
                          updateFormValue(
                            'periodCountCalendarDays',
                            value === 'true'
                          )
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
                    <div className='mt-2 flex items-center gap-2'>
                      <Checkbox
                        checked={isRollingWindow}
                        onCheckedChange={checked => {
                          const isChecked = Boolean(checked)
                          updateFormValue('isRollingWindow', isChecked)
                          if (isChecked && showDateRange) {
                            updateFormValue('showDateRange', false)
                          }
                          updatePeriodType(
                            limitFuture,
                            isChecked ? false : showDateRange,
                            isChecked
                          )
                        }}
                      />
                      <span className='text-sm text-gray-600'>
                        Always {futureDays}{' '}
                        {periodCountCalendarDays ? 'calendar' : 'business'} days
                        available
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='flex items-start gap-2'>
                <RadioGroupItem
                  value='date-range'
                  id='date-range'
                  className='mt-1'
                />
                <div className='flex-1'>
                  <Label
                    text='Within a date range'
                    htmlFor='date-range'
                    className='text-sm font-medium'
                  />
                  <div className='relative mt-2' ref={calendarRef}>
                    <div
                      className='cursor-pointer'
                      onClick={e => {
                        e.preventDefault()
                        e.stopPropagation()
                        if (showDateRange) {
                          setShowCalendar(true)
                        }
                      }}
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
                            selectedDate={selectedEndDate || dayjs()}
                            onDateSelect={(date: Dayjs) => {
                              // Get today in user's local timezone
                              const localToday = dayjs()
                                .tz(dayjs.tz.guess())
                                .startOf('day')
                              if (date.isBefore(localToday)) {
                                return // Don't allow selecting dates before today
                              }
                              updateFormValue('selectedEndDate', date)
                              updateFormValue(
                                'periodEndDate',
                                date.format('YYYY-MM-DD')
                              )

                              // Set start date using user's local timezone
                              const startDate = localToday.format(
                                'YYYY-MM-DDTHH:mm:ss[Z]'
                              )
                              updateFormValue('dateStart', startDate)
                              updateFormValue(
                                'periodStartDate',
                                startDate.split('T')[0]
                              )

                              // Set end date to end of selected day in user's timezone
                              const endDate = date
                                .tz(dayjs.tz.guess())
                                .endOf('day')
                                .format('YYYY-MM-DDTHH:mm:ss[Z]')
                              updateFormValue('dateEnd', endDate)
                              updateFormValue(
                                'periodEndDate',
                                endDate.split('T')[0]
                              )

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
            </RadioGroup>
          </div>
        )}
      </div>
    </div>
  )
})

LimitsSettings.displayName = 'LimitsSettings'

export default LimitsSettings
