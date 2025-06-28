import { IBookingDetailsProps } from '../types/booking'

export default function BookingDetails({
  booking,
  className = ''
}: IBookingDetailsProps) {
  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className='mb-4 flex w-full flex-col items-center lg:mb-7 lg:items-start'>
        <div className='mb-2 flex h-10 w-10 items-center justify-center bg-orange-100 text-base font-bold text-orange-500 shadow-sm lg:h-12 lg:w-12 lg:text-lg'>
          {booking.initials}
        </div>
        <div className='mb-1 text-sm font-semibold text-gray-800 lg:text-base'>
          {booking.user}
        </div>
      </div>
      <div className='mb-4 text-base font-bold text-gray-900 lg:mb-5 lg:text-lg'>
        {booking.title}
      </div>
      <div className='flex w-full flex-col gap-2 lg:gap-3'>
        {booking.details.map((detail, index) => (
          <div
            key={index}
            className='flex flex-col gap-1 text-xs text-gray-700 lg:text-sm'
          >
            {detail.label ? (
              <>
                <div className='flex items-center gap-2'>
                  {detail.icon}
                  <span className='text-xs font-medium text-gray-700'>
                    {detail.label}
                  </span>
                </div>
                <div className='pl-6'>
                  <span>{detail.text}</span>
                </div>
              </>
            ) : (
              <div className='flex items-center gap-2'>
                {detail.icon}
                <span>{detail.text}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
