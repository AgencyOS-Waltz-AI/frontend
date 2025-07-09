import { getLocationText } from '@/components/calcom/utils/commonUtils'
import CalendarIcon from '@/components/icons/CalendarIcon'
import Clock3 from '@/components/icons/Clock3'
import dayjs from 'dayjs'
import { Globe, MapPin } from 'lucide-react'
import { IBookingFormDetailsProps } from '../types/booking'

export const BookingFormDetails = ({
  booking,
  rescheduleBooking,
  duration,
  dateTimeStr,
  userName,
  timezoneToShow
}: IBookingFormDetailsProps) => {
  return (
    <div className='flex w-full flex-col items-start border-b bg-white px-6 py-8 md:w-[320px] md:border-b-0 md:border-r md:px-8 md:py-10'>
      <div className='flex w-full flex-col gap-2'>
        <div className='mb-6 flex w-full flex-col items-start'>
          <div className='mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
            <span className='text-lg font-semibold text-orange-600'>
              {userName.slice(0, 2).toUpperCase()}
            </span>
          </div>
          <div className='mb-1 text-sm font-semibold text-gray-500'>
            {userName}
          </div>
        </div>

        {/* Meeting name/title */}
        <div className='mb-6 text-lg font-semibold text-gray-900'>
          {booking.singleEvent?.title || booking.title}
        </div>

        {/* Former time for reschedule */}
        {rescheduleBooking && (
          <div className='mb-2'>
            <div className='mb-1 flex items-center gap-2'>
              <CalendarIcon className='h-5 w-5 text-gray-400' />
              <span className='text-xs font-medium text-gray-700'>
                Former time
              </span>
            </div>
            <div className='pl-7 text-sm font-normal text-gray-500 line-through'>
              {dayjs(rescheduleBooking.start).format('dddd, MMMM D, YYYY')}{' '}
              {dayjs(rescheduleBooking.start).format('HH:mm')} –{' '}
              {dayjs(rescheduleBooking.end).format('HH:mm')}
            </div>
          </div>
        )}

        {/* Date and time */}
        <div className='mb-4 flex gap-2 text-sm text-gray-700'>
          <CalendarIcon className='h-5 w-5 text-gray-400' />
          <span className='text-sm font-normal text-gray-500'>
            {dateTimeStr}
          </span>
        </div>

        {/* Duration */}
        <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
          <Clock3 className='h-5 w-5 text-gray-400' />
          <span className='text-sm font-normal text-gray-500'>{duration}m</span>
        </div>

        {/* Location options */}
        <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
          <MapPin className='h-5 w-5 text-gray-400' />
          <span className='text-sm font-normal text-gray-500'>
            {booking.singleEvent?.locations
              ? booking.singleEvent.locations.length === 1
                ? getLocationText(booking.singleEvent.locations[0].type)
                : `${booking.singleEvent.locations.length} location options`
              : typeof booking.details.find(
                    d =>
                      typeof d.text === 'string' && d.text.includes('location')
                  )?.text === 'string'
                ? booking.details.find(
                    d =>
                      typeof d.text === 'string' && d.text.includes('location')
                  )?.text
                : '2 location options'}
          </span>
        </div>

        {/* Timezone */}
        <div className='mb-4 flex items-center gap-2 text-sm text-gray-700'>
          <Globe className='h-5 w-5 text-gray-400' />
          <span className='text-sm font-normal text-gray-500'>
            {timezoneToShow}
          </span>
        </div>
      </div>
    </div>
  )
}
