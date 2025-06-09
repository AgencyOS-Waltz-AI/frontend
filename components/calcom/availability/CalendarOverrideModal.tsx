import { useState, useEffect } from 'react'
import dayjs, { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import CalendarView from '../bookings/CalendarView'
import { Switch } from '@/components/ui/switch'
import { Plus, Trash, ChevronDown, Minus } from 'lucide-react'
import { ICalendarOverrideModalProps, ITimeRange } from '../types/availability'
import { formatTime24to12 } from '../utils/formatTime24to12'
import { TIME_OPTIONS } from './constants'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}
// Todo we will move this in constant we will work on api integration.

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
    setTimeRanges([...timeRanges, { start: '', end: '' }])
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
    setTimeRanges(newRanges)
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
          const formattedRanges = editData.timeRanges.map(range => ({
            start: dayjs(range.start).format('HH:mm'),
            end: dayjs(range.end).format('HH:mm')
          }))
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
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/20'>
      <div className='max-h-[90vh] w-[900px] overflow-auto rounded-2xl bg-white shadow-xl'>
        <div className='flex h-full'>
          {/* Left side - Calendar */}
          <div className='border-r'>
            <h2 className='p-6 text-xl font-semibold'>
              Select the dates to override
            </h2>
            <CalendarView
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              className='w-[490px] py-5'
              className2='border-none'
              disabledDates={disabledDates}
            />
          </div>

          {/* Right side - Time selection */}
          <div className='flex w-[400px] flex-col'>
            <div className='flex-1 p-6'>
              {selectedDate ? (
                <>
                  <h3 className='mb-6 text-xl'>Which hours are you free?</h3>

                  {isUnavailable ? (
                    <div className='rounded-lg border border-gray-100 p-4 text-gray-600'>
                      Unavailable all day
                    </div>
                  ) : (
                    <div className='space-y-3'>
                      {timeRanges.map((range, index) => (
                        <div key={index} className='flex items-center gap-2'>
                          <div className='flex flex-1 items-center'>
                            <div className='w-[100px]'>
                              <TimeDropdown
                                value={range.start}
                                onChange={v =>
                                  handleTimeChange(index, 'start', v)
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
                                  handleTimeChange(index, 'end', v)
                                }
                              />
                            </div>
                          </div>
                          {index === 0 ? (
                            <button
                              onClick={handleAddTimeRange}
                              className='rounded-lg p-2 hover:bg-gray-100'
                              title='Add another time range'
                            >
                              <Plus size={20} />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleRemoveTimeRange(index)}
                              className='rounded-lg p-2 hover:bg-gray-100'
                              title='Remove time range'
                            >
                              <Trash size={20} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className='mt-6 flex items-center gap-3'>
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
                    <label htmlFor='unavailable-switch' className='text-sm'>
                      Mark unavailable (All day)
                    </label>
                  </div>
                </>
              ) : (
                <div></div>
              )}
            </div>

            {/* Footer - Now part of the right panel */}
            <div className='mt-auto flex justify-end gap-3 p-6'>
              <button
                onClick={onClose}
                className='text-sm text-gray-600 hover:text-gray-800'
              >
                Close
              </button>
              {selectedDate && (
                <button
                  onClick={handleSave}
                  className={`rounded-full bg-black px-5 py-2 text-sm font-medium text-white hover:bg-gray-900`}
                >
                  {editMode ? 'Update Override' : 'Save Override'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
