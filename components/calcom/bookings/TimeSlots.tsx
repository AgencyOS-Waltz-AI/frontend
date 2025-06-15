import Button from '@/components/ui/Button'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { ITimeSlotsProps } from '../types/booking'
import { Loading } from '../ui/loading'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const TimeSlots = ({
  selectedDate,
  selectedSlot,
  slots,
  hourFormat,
  onSlotSelect,
  onHourFormatChange,
  className = '',
  availableSlots = {},
  isLoadingSlots = false
}: ITimeSlotsProps) => {
  const now = dayjs()
  const isToday = selectedDate.isSame(now, 'day')
  const dateStr = selectedDate.format('YYYY-MM-DD')
  const availableSlotsForDate = availableSlots[dateStr] || []

  return (
    <div
      className={`flex flex-col bg-white px-4 py-6 sm:px-8 sm:py-10 ${className}`}
    >
      <div className='mb-4 flex items-center justify-between'>
        <div className='text-sm font-semibold text-gray-700 sm:text-base'>
          {selectedDate.format('ddd DD')}
        </div>
        <div className='flex h-8 w-[70px] items-center overflow-hidden rounded-8 border border-gray-200 bg-gray-20'>
          <Button
            className={`flex h-full flex-1 items-center justify-center rounded-8 border text-xs font-medium shadow-none transition-all sm:text-sm ${hourFormat === '12' ? 'border-orange-400 bg-orange-50 text-orange-500 shadow' : 'border-none bg-transparent text-gray-700'} `}
            onClick={() => onHourFormatChange('12')}
            aria-pressed={hourFormat === '12'}
            tabIndex={0}
          >
            12
          </Button>
          <Button
            className={`flex h-full flex-1 items-center justify-center rounded-8 border text-xs font-medium shadow-none transition-all sm:text-sm ${hourFormat === '24' ? 'border-orange-400 bg-orange-50 text-orange-500 shadow' : 'border-none bg-transparent text-gray-700'} `}
            onClick={() => onHourFormatChange('24')}
            aria-pressed={hourFormat === '24'}
            tabIndex={0}
          >
            24
          </Button>
        </div>
      </div>
      <div className='custom-scrollbar flex max-h-[300px] flex-1 flex-col gap-2 overflow-y-auto pr-1 sm:max-h-[420px]'>
        {isLoadingSlots ? (
          <div className='flex h-32 items-center justify-center'>
            <Loading />
          </div>
        ) : availableSlotsForDate.length === 0 ? (
          <div className='flex h-32 items-center justify-center text-gray-500'>
            No available slots for this date
          </div>
        ) : (
          availableSlotsForDate.map(slot => {
            // Extract the time part from the ISO string
            const timePart = slot.start.split('T')[1].split('.')[0]
            const [hours, minutes] = timePart.split(':')
            const slotTime = dayjs()
              .hour(parseInt(hours))
              .minute(parseInt(minutes))
            const isPast = isToday && slotTime.isBefore(now)
            const slotLabel =
              hourFormat === '12'
                ? slotTime.format('hh:mm A')
                : slotTime.format('HH:mm')
            return (
              <Button
                key={slot.start}
                className={`flex w-full items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium transition-all sm:px-4 sm:text-base ${selectedSlot && selectedSlot.isSame(slotTime) ? 'border-orange-400 bg-orange-50 text-orange-500 shadow' : 'border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:bg-blue-50'} ${isPast ? 'cursor-not-allowed opacity-30' : ''} `}
                onClick={() => {
                  if (!isPast) {
                    onSlotSelect(slotTime)
                  }
                }}
                disabled={isPast}
              >
                <span className='inline-block h-2 w-2 rounded-full bg-green-500'></span>
                {slotLabel}
              </Button>
            )
          })
        )}
      </div>
    </div>
  )
}

export default TimeSlots
