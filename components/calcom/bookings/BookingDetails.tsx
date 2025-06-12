import { IBookingDetailsProps } from '../types/booking'

export default function BookingDetails({
  booking,
  className = ''
}: IBookingDetailsProps) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className='mb-7 flex w-full flex-col items-center'>
        <div className='mb-2 flex h-12 w-12 items-center justify-center bg-orange-100 text-lg font-bold text-orange-500 shadow-sm'>
          {booking.initials}
        </div>
        <div className='mb-1 text-base font-semibold text-gray-800'>
          {booking.user}
        </div>
      </div>
      <div className='mb-5 text-lg font-bold text-gray-900'>
        {booking.title}
      </div>
      <div className='flex w-full flex-col gap-3'>
        {booking.details.map((d, i) => (
          <div
            key={i}
            className='flex items-center gap-2 text-sm text-gray-700'
          >
            {d.icon}
            <span>{d.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
