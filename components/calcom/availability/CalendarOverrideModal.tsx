import { useState, useEffect } from 'react'
import dayjs, { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import CalendarView from '../bookings/CalendarView'
import { Switch } from '@/components/ui/switch'
import { Plus, Trash, Minus } from 'lucide-react'
import { ICalendarOverrideModalProps, ITimeRange } from '../types/availability'
import { TIME_OPTIONS, TimeDropdown } from './constants'
import Label from '@/components/ui/Label'
import Button from '@/components/ui/Button'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

export default function CalendarOverrideModal({
  isOpen,
  onClose,
  onSave,
  disabledDates = [],
  editMode = false,
  editData = null
}: ICalendarOverrideModalProps) {
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null)
  const [timeRanges, setTimeRanges] = useState<ITimeRange[]>([
    { start: '09:00', end: '17:00' }
  ])
  const [isUnavailable, setIsUnavailable] = useState(false)

  const handleAddTimeRange = () => {
    const lastRange = timeRanges[timeRanges.length - 1]
    let newStartTime = '09:00'
    let newEndTime = '17:00'

    if (lastRange && lastRange.end) {
      // Start new range from where the last one ended
      newStartTime = lastRange.end

      // Find the next time slot (1 hour later) from TIME_OPTIONS
      const currentEndIndex = TIME_OPTIONS.indexOf(lastRange.end)
      if (currentEndIndex !== -1 && currentEndIndex < TIME_OPTIONS.length - 4) {
        // Add 1 hour (4 slots of 15 minutes each)
        newEndTime = TIME_OPTIONS[currentEndIndex + 4]
      } else {
        // If we can't find the time or it's near the end, default to 1 hour later
        const endTime = dayjs(`2024-01-01 ${lastRange.end}`)
        newEndTime = endTime.add(1, 'hour').format('HH:mm')
      }
    }

    setTimeRanges([...timeRanges, { start: newStartTime, end: newEndTime }])
  }

  const handleRemoveTimeRange = (index: number) => {
    setTimeRanges(timeRanges.filter((_, i) => i !== index))
  }

  const handleTimeChange = (
    index: number,
    field: 'start' | 'end',
    value: string
  ) => {
    const newRanges = [...timeRanges]
    newRanges[index] = { ...newRanges[index], [field]: value }

    // If changing start time and it's after current end time, update end time
    if (field === 'start') {
      const currentEndTime = newRanges[index].end
      const startTimeIndex = TIME_OPTIONS.indexOf(value)
      const endTimeIndex = TIME_OPTIONS.indexOf(currentEndTime)

      if (startTimeIndex >= endTimeIndex) {
        // Find next available time slot after start time
        const nextTimeIndex = startTimeIndex + 1
        if (nextTimeIndex < TIME_OPTIONS.length) {
          newRanges[index].end = TIME_OPTIONS[nextTimeIndex]
        } else {
          // If no next time available, set to last time option
          newRanges[index].end = TIME_OPTIONS[TIME_OPTIONS.length - 1]
        }
      }
    }

    setTimeRanges(newRanges)
  }

  // Helper function to get disabled options for end time
  const getDisabledEndOptions = (startTime: string) => {
    const startIndex = TIME_OPTIONS.indexOf(startTime)
    if (startIndex === -1) return []
    return TIME_OPTIONS.slice(0, startIndex + 1) // Disable times up to and including start time
  }

  const handleSave = () => {
    if (!selectedDate) return
    const date = selectedDate.format('YYYY-MM-DD')
    if (isUnavailable) {
      onSave(date, [], true)
    } else {
      onSave(date, timeRanges, false)
    }
    // Reset form for next override
    setTimeRanges([{ start: '09:00', end: '17:00' }])
    setIsUnavailable(false)
    setSelectedDate(null) // Reset selected date
  }

  // Initialize edit data when modal opens
  useEffect(() => {
    if (isOpen) {
      if (editMode && editData) {
        // Set date
        setSelectedDate(dayjs(editData.date))
        // Set unavailable state
        setIsUnavailable(editData.isUnavailable || false)
        // Set time ranges
        if (editData.isUnavailable) {
          setTimeRanges([])
        } else {
          const formattedRanges = editData.timeRanges.map(range => {
            // Check if the time range is already in HH:mm format or if it's a full datetime
            if (range.start.includes('T')) {
              // It's a full datetime string, extract time
              return {
                start: dayjs(range.start).format('HH:mm'),
                end: dayjs(range.end).format('HH:mm')
              }
            } else {
              // It's already in HH:mm format
              return {
                start: range.start,
                end: range.end
              }
            }
          })
          setTimeRanges(
            formattedRanges.length > 0
              ? formattedRanges
              : [{ start: '09:00', end: '17:00' }]
          )
        }
      } else {
        // Reset for new override
        setSelectedDate(null)
        setTimeRanges([{ start: '09:00', end: '17:00' }])
        setIsUnavailable(false)
      }
    }
  }, [isOpen, editMode, editData])

  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4'>
      <div className='max-h-[90vh] w-full max-w-[900px] overflow-auto rounded-2xl bg-white shadow-xl'>
        <div className='flex h-full flex-col lg:flex-row'>
          {/* Left side - Calendar */}
          <div className='border-r-0 lg:border-r'>
            <h2 className='p-4 text-lg font-semibold lg:p-6 lg:text-xl'>
              Select the dates to override
            </h2>
            <CalendarView
              selectedDate={selectedDate || dayjs()}
              onDateSelect={setSelectedDate}
              className='w-full py-3 lg:w-[490px] lg:py-5'
              className2='border-none'
              disabledDates={disabledDates}
            />
          </div>

          {/* Right side - Time selection */}
          <div className='flex w-full flex-col border-t lg:w-[400px] lg:border-t-0'>
            <div className='flex-1 p-4 lg:p-6'>
              {selectedDate ? (
                <>
                  <h3 className='mb-4 text-lg lg:mb-6 lg:text-xl'>
                    Which hours are you free?
                  </h3>

                  {isUnavailable ? (
                    <div className='rounded-lg border border-gray-100 p-4 text-gray-600'>
                      Unavailable all day
                    </div>
                  ) : (
                    <div className='space-y-3'>
                      {timeRanges.map((range, index) => (
                        <div key={index} className='flex items-center gap-2'>
                          <div className='flex items-center gap-2'>
                            <div className='w-[90px] lg:w-[100px]'>
                              <TimeDropdown
                                value={range.start}
                                onChange={v =>
                                  handleTimeChange(index, 'start', v)
                                }
                              />
                            </div>
                            <div className='flex items-center justify-center'>
                              <Minus size={16} />
                            </div>
                            <div className='w-[90px] lg:w-[100px]'>
                              <TimeDropdown
                                value={range.end}
                                onChange={v =>
                                  handleTimeChange(index, 'end', v)
                                }
                                disabledOptions={getDisabledEndOptions(
                                  range.start
                                )}
                              />
                            </div>
                          </div>
                          {index === 0 ? (
                            <Button
                              variant='clear'
                              size='icon'
                              onClick={handleAddTimeRange}
                              className='rounded-lg p-2 hover:bg-gray-100'
                              tooltip='Add new time slot'
                            >
                              <Plus size={18} className='lg:h-5 lg:w-5' />
                            </Button>
                          ) : (
                            <Button
                              variant='clear'
                              size='icon'
                              onClick={() => handleRemoveTimeRange(index)}
                              className='rounded-lg p-2 hover:bg-gray-100'
                              tooltip='Remove time range'
                            >
                              <Trash size={18} className='lg:h-5 lg:w-5' />
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className='mt-4 flex items-center gap-3 lg:mt-6'>
                    <Switch
                      checked={isUnavailable}
                      onCheckedChange={checked => {
                        setIsUnavailable(checked)
                        if (!checked && timeRanges.length === 0) {
                          setTimeRanges([{ start: '09:00', end: '17:00' }])
                        }
                      }}
                      id='unavailable-switch'
                    />
                    <Label
                      htmlFor='unavailable-switch'
                      className='mb-0 text-sm text-gray-900'
                      text='Mark unavailable (All day)'
                    />
                  </div>
                </>
              ) : (
                <div className='py-8 text-center text-gray-500'>
                  <p className='text-sm lg:text-base'>
                    Please select a date from the calendar
                  </p>
                </div>
              )}
            </div>

            {/* Footer - Now part of the right panel */}
            <div className='mt-auto flex flex-col-reverse gap-3 border-t p-4 sm:flex-row sm:justify-end lg:border-t-0 lg:p-6'>
              <Button
                variant='clear'
                size='primary'
                onClick={onClose}
                className='rounded-lg border px-4 py-2 text-sm text-gray-600 hover:text-gray-800 lg:border-0 lg:p-0'
              >
                Close
              </Button>
              {selectedDate && (
                <Button
                  variant='clear'
                  size='primary'
                  onClick={handleSave}
                  className='w-full rounded-full bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-900 sm:w-auto'
                >
                  {editMode ? 'Update Override' : 'Save Override'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
