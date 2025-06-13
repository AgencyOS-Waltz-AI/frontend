import React from 'react'
import { MapPin, ArrowLeft, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import BookingCancellationForm from './BookingCancellationForm'
import { IMeetingScheduledConfirmationProps } from '../types/booking'

export default function MeetingScheduledConfirmation({
  booking,
  scheduledTime,
  onBackToBookings,
  onCancelClick,
  showCancellationForm,
  onNevermind,
  onCancelEvent
}: IMeetingScheduledConfirmationProps) {
  // Assuming 'Who' details are in booking.details as objects/strings
  const attendees = booking.details.filter(
    detail =>
      typeof detail.text === 'string' &&
      !detail.text.endsWith('m') &&
      !detail.icon
  )
  // Assuming 'Where' details are in booking.details with MapPin or img icon
  const locationDetail = booking.details.find(
    detail =>
      detail.icon &&
      typeof detail.icon !== 'string' &&
      ((detail.icon as React.ReactElement).type === MapPin ||
        (detail.icon as React.ReactElement).type === 'img')
  )

  const formattedScheduledTime = scheduledTime.format(
    'dddd, MMMM D, YYYY h:mm A'
  )

  return (
    <div className='relative flex h-full min-h-[600px] flex-col items-center justify-center bg-white/90 p-8 backdrop-blur-md'>
      {/* Back Button */}
      <Button
        onClick={onBackToBookings}
        variant='clear'
        className='absolute left-4 top-4 flex items-center p-2 text-sm font-medium text-gray-600 hover:text-gray-900'
      >
        <ArrowLeft className='mr-1 h-4 w-4' />
        Back To Bookings
      </Button>

      <CheckCircle className='mb-6 h-16 w-16 text-green-500' />
      <h1 className='mb-6 max-w-[475px] text-2xl font-bold text-gray-800'>
        This meeting is scheduled
      </h1>
      <p className='mb-6 max-w-[475px] text-center text-sm text-gray-600'>
        We sent an email with a calendar invitation with the details to
        everyone.
      </p>

      {/* Separator */}
      <hr className='mb-6 w-full max-w-[475px] border-gray-200' />

      <div className='flex w-full max-w-[475px] flex-col gap-6'>
        <div className='flex'>
          <span className='w-[164px] font-semibold text-gray-700'>What</span>
          <span className='text-gray-900'>{booking.title}</span>
        </div>
        <div className='flex'>
          <span className='w-[164px] font-semibold text-gray-700'>When</span>
          <div className='text-gray-900'>
            <div>{formattedScheduledTime}</div>
          </div>
        </div>
        <div className='flex items-start'>
          <span className='w-[164px] font-semibold text-gray-700'>Who</span>
          <div className='flex flex-col text-gray-900'>
            {attendees.map((attendee, index) => (
              <span key={index}>{attendee.text}</span>
            ))}
          </div>
        </div>
        {locationDetail && (
          <div className='flex items-center'>
            <span className='w-[164px] font-semibold text-gray-700'>Where</span>
            <div className='flex items-center text-gray-900'>
              {locationDetail.icon &&
                typeof locationDetail.icon !== 'string' &&
                (locationDetail.icon as React.ReactElement).type === MapPin && (
                  <MapPin className='mr-2 h-5 w-5 text-gray-500' />
                )}
              {locationDetail.icon &&
                typeof locationDetail.icon !== 'string' &&
                (locationDetail.icon as React.ReactElement).type === 'img' &&
                locationDetail.icon}
              <span className={locationDetail.icon ? 'ml-2' : ''}>
                {locationDetail.text}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Separator */}
      <hr className='my-6 w-full max-w-[475px] border-gray-200' />

      {/* Need to make a change section */}
      {showCancellationForm ? (
        <div className='mb-8 w-full max-w-[475px] text-center text-gray-700'>
          {' '}
          <BookingCancellationForm
            bookingId={booking.id}
            onNevermind={onNevermind}
            onCancelEvent={onCancelEvent}
          />
        </div>
      ) : (
        <div className='mb-8 w-full max-w-[475px] text-center text-gray-700'>
          Need to make a change?{' '}
          <a
            href={`/bookings/reschedule/${booking.id}`}
            className='font-medium text-blue-600 hover:underline'
          >
            Reschedule
          </a>{' '}
          or{' '}
          <Button
            variant='clear'
            onClick={onCancelClick}
            className='p-0 font-medium text-blue-600 hover:underline focus:outline-none'
          >
            Cancel
          </Button>
        </div>
      )}

      {/* Add to calendar */}
      <div className='flex items-center'>
        {' '}
        {/* Use mt-auto to push to bottom if container is flex column and has sufficient height */}
        <span className='mr-2 text-gray-600'>Add to calendar</span>
        {/* Google Calendar Icon Placeholder */}
        <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 font-bold text-gray-600'>
          G
        </div>
      </div>
    </div>
  )
}
