import { Dayjs } from 'dayjs'
import Button from '@/components/ui/Button'
import dayjs from 'dayjs'
import { ICalendarViewProps } from '../types/booking'

const CalendarView = ({
  selectedDate,
  onDateSelect,
  className = '',
  className2 = '',
  disabledDates = [],
  onMonthChange
}: ICalendarViewProps) => {
  // Calendar logic
  const currentDate = dayjs(selectedDate) || dayjs() // Ensure currentDate is always a Dayjs object
  const monthStart = currentDate.startOf('month')
  const monthEnd = currentDate.endOf('month')
  const startDay = monthStart.day()
  const daysInMonth = monthEnd.date()
  const today = dayjs().startOf('day') // Get today's date at start of day

  // Generate calendar grid
  const calendarDays = []
  for (let i = 0; i < startDay; i++) calendarDays.push(null)
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push(currentDate.date(d))
  }

  const isDateDisabled = (date: Dayjs) => {
    if (date.isBefore(today, 'date')) return true
    return disabledDates.includes(date.format('YYYY-MM-DD'))
  }

  const handleMonthChange = (newDate: Dayjs) => {
    onDateSelect(newDate)
    onMonthChange?.(newDate)
  }

  // Disable back button if we're in current month
  const isCurrentMonth = currentDate.isSame(today, 'month')

  return (
    <div
      className={`relative flex flex-col items-center bg-white px-4 py-6 sm:px-8 sm:py-10 ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 border bg-white/70 ${className2}`}
      />
      <div className='mb-4 flex w-full items-center justify-between'>
        <div>
          <span className='mr-1 text-sm font-semibold text-gray-900 sm:text-base'>
            {currentDate.format('MMMM')}
          </span>
          <span className='text-sm font-normal text-gray-300 sm:text-base'>
            {currentDate.format('YYYY')}
          </span>
        </div>
        <div>
          <Button
            className={`ml-4 border-none bg-transparent p-1 px-2 text-gray-400 shadow-none transition-colors hover:text-blue-500 sm:ml-6 ${isCurrentMonth ? 'cursor-not-allowed opacity-30' : ''}`}
            onClick={() => handleMonthChange(currentDate.subtract(1, 'month'))}
            aria-label='Previous month'
            tabIndex={0}
            disabled={isCurrentMonth}
          >
            {'<'}
          </Button>
          <Button
            className='ml-2 border-none bg-transparent p-1 px-2 text-gray-400 shadow-none transition-colors hover:text-blue-500'
            onClick={() => handleMonthChange(currentDate.add(1, 'month'))}
            aria-label='Next month'
            tabIndex={0}
          >
            {'>'}
          </Button>
        </div>
      </div>
      <div className='mb-4 grid w-full grid-cols-7 gap-1 text-center text-xs text-gray-500 sm:gap-2'>
        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
          <div key={d} className='text-xs sm:text-sm'>
            {d}
          </div>
        ))}
      </div>
      <div className='grid w-full grid-cols-7 gap-1 sm:gap-2'>
        {calendarDays.map((d, i) => {
          const isDisabled = !d || (d && isDateDisabled(d))
          const isSelected = !!(
            d &&
            selectedDate &&
            d.isSame(selectedDate, 'date')
          )
          return (
            <Button
              key={i}
              className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition-all sm:h-[60px] sm:w-[60px] sm:rounded-xl sm:text-base ${isSelected ? 'border-2 border-orange-400 bg-orange-100 text-orange-600 shadow' : d && d.isSame(today, 'date') ? 'border border-blue-300 bg-blue-50 text-blue-600' : 'border border-gray-200 bg-gray-20 text-gray-700'} ${isDisabled ? 'cursor-not-allowed opacity-30' : 'hover:border-orange-400 hover:bg-orange-50'} focus:outline-none focus:ring-2 focus:ring-orange-300 active:ring-2 active:ring-orange-400`}
              disabled={isDisabled}
              onClick={() => d && onDateSelect(d)}
              tabIndex={d && !isDisabled ? 0 : -1}
              aria-pressed={isSelected}
              style={{ zIndex: 1 }}
            >
              <span className='relative flex h-full w-full items-center justify-center'>
                {d ? d.date() : ''}
              </span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}

export default CalendarView
