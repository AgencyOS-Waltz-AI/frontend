import { useState } from 'react'
import { formatTime24to12 } from '../utils/formatTime24to12'
import { ChevronDown } from 'lucide-react'

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

export const TIME_OPTIONS = [
  '09:00',
  '09:15',
  '09:30',
  '09:45',
  '10:00',
  '10:15',
  '10:30',
  '10:45',
  '11:00',
  '11:15',
  '11:30',
  '11:45',
  '12:00',
  '12:15',
  '12:30',
  '12:45',
  '13:00',
  '13:15',
  '13:30',
  '13:45',
  '14:00',
  '14:15',
  '14:30',
  '14:45',
  '15:00',
  '15:15',
  '15:30',
  '15:45',
  '16:00',
  '16:15',
  '16:30',
  '16:45',
  '17:00',
  '17:15',
  '17:30',
  '17:45',
  '18:00',
  '18:15',
  '18:30',
  '18:45',
  '19:00',
  '19:15',
  '19:30',
  '19:45',
  '20:00',
  '20:15',
  '20:30',
  '20:45',
  '21:00',
  '21:15',
  '21:30',
  '21:45',
  '22:00',
  '22:15',
  '22:30',
  '22:45',
  '23:00',
  '23:15',
  '23:30',
  '23:45',
  '00:00'
]

export function TimeDropdown({
  value,
  onChange,
  disabledOptions = []
}: {
  value: string
  onChange: (v: string) => void
  disabledOptions?: string[]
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
              className={`w-full px-3 py-2 text-left ${
                disabledOptions.includes(opt)
                  ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                  : 'hover:bg-orange-50'
              } ${value === opt ? 'bg-orange-100 text-orange-600' : ''}`}
              onClick={() => {
                if (!disabledOptions.includes(opt)) {
                  onChange(opt)
                  setOpen(false)
                }
              }}
              disabled={disabledOptions.includes(opt)}
            >
              {formatTime24to12(opt)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
