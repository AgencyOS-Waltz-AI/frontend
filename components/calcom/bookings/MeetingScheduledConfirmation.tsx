import Button from '@/components/ui/Button'
import { ArrowLeft, CheckCircle, ExternalLink, XCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import {
  IMeetingScheduledConfirmationProps,
  TAttendee,
  THost
} from '../types/booking'
import BookingCancellationForm from './BookingCancellationForm'

export default function MeetingScheduledConfirmation({
  booking,
  onBackToBookings,
  onCancelClick,
  showCancellationForm,
  onNevermind,
  onCancelEvent,
  mode = 'confirmed',
  cancelReason = '',
  rescheduleBooking,
  onReschedule
}: IMeetingScheduledConfirmationProps & {
  mode?: 'confirmed' | 'canceled' | 'past'
  cancelReason?: string
  onReschedule?: (uid: string) => void
}) {
  // Map API response fields
  const title = booking.title
  const start = String(booking.start)
  const end = String(booking.end)
  const hosts = booking.hosts || []
  const attendees = booking.attendees || []
  const location = booking.location ? String(booking.location) : ''
  const metadata = booking.metadata || {}

  // Callback function for reschedule button click
  const handleRescheduleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (booking.uid && onReschedule) {
      onReschedule(booking.uid)
    }
  }

  // Format date/time for 'When' section
  const formatWhen = (startIso: string, endIso: string, strike = false) => {
    if (!startIso || !endIso) return ''
    const startDate = new Date(startIso)
    const endDate = new Date(endIso)
    const tzName = startDate
      .toLocaleTimeString('en-US', { timeZoneName: 'long' })
      .split(' ')
      .slice(2)
      .join(' ')
    const dateStr = startDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
    const startTime = startDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
    const endTime = endDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
    return (
      <div className='flex flex-col'>
        <span className={strike ? 'text-gray-400 line-through' : ''}>
          {dateStr}
        </span>
        <span
          className={strike ? 'text-gray-400 line-through' : ''}
        >{`${startTime} - ${endTime} (${tzName})`}</span>
      </div>
    )
  }

  return (
    <div className='fixed inset-0 flex flex-col bg-white/90 backdrop-blur-md'>
      {/* Scrollable container */}
      <div className='relative flex h-full w-full flex-col overflow-y-auto'>
        {/* Back Button - Fixed position */}
        {localStorage.getItem('user') && (
          <Button
            onClick={onBackToBookings}
            variant='clear'
            className='fixed left-4 top-4 z-10 flex items-center p-2 text-sm font-medium text-gray-600 hover:text-gray-900'
          >
            <ArrowLeft className='mr-1 h-4 w-4' />
            Back To Bookings
          </Button>
        )}

        {/* Main content - Centered with padding */}
        <div className='flex min-h-full w-full flex-col items-center px-4 py-20 sm:px-8'>
          <div className='w-full max-w-[475px]'>
            <div className='flex flex-col items-center'>
              {mode === 'canceled' ? (
                <XCircle className='mb-6 h-16 w-16 text-red-500' />
              ) : (
                <CheckCircle className='mb-6 h-16 w-16 text-green-500' />
              )}
              <h1 className='mb-6 text-center text-2xl font-bold text-gray-800'>
                {mode === 'canceled'
                  ? 'This event is canceled'
                  : mode === 'past'
                    ? 'The event is in the past'
                    : 'This meeting is scheduled'}
              </h1>
              {(mode === 'confirmed' || mode === 'past') && (
                <p className='mb-6 text-center text-sm text-gray-600'>
                  We sent an email with a calendar invitation with the details
                  to everyone.
                </p>
              )}

              {/* Separator */}
              <hr className='mb-6 w-full border-gray-200' />

              <div className='flex w-full flex-col gap-6'>
                {mode === 'canceled' && (
                  <div className='flex flex-col gap-2 sm:flex-row'>
                    <span className='min-w-[164px] font-semibold text-gray-700'>
                      Reason
                    </span>
                    <span className='flex-1 text-gray-900'>{cancelReason}</span>
                  </div>
                )}
                {rescheduleBooking && booking?.reschedulingReason && (
                  <div className='flex flex-col gap-2 sm:flex-row'>
                    <span className='min-w-[164px] font-semibold text-gray-700'>
                      Reschedule Reason
                    </span>
                    <span className='flex-1 text-gray-900'>
                      {booking?.reschedulingReason}
                    </span>
                  </div>
                )}
                <div className='flex flex-col gap-2 sm:flex-row'>
                  <span className='min-w-[164px] font-semibold text-gray-700'>
                    What
                  </span>
                  <span className='flex-1 text-gray-900'>{title}</span>
                </div>

                <div className='flex flex-col gap-2 sm:flex-row'>
                  <span className='min-w-[164px] font-semibold text-gray-700'>
                    When
                  </span>
                  <div className='flex-1 text-gray-900'>
                    {rescheduleBooking &&
                      formatWhen(
                        typeof rescheduleBooking?.start === 'string'
                          ? rescheduleBooking.start
                          : String(rescheduleBooking?.start),
                        typeof rescheduleBooking?.end === 'string'
                          ? rescheduleBooking.end
                          : String(rescheduleBooking?.end),
                        true
                      )}
                    {formatWhen(
                      typeof start === 'string' ? start : String(start),
                      typeof end === 'string' ? end : String(end),
                      mode === 'canceled'
                    )}
                  </div>
                </div>

                <div className='flex flex-col gap-2 sm:flex-row'>
                  <span className='min-w-[164px] font-semibold text-gray-700'>
                    Who
                  </span>
                  <div className='flex flex-1 flex-col text-gray-900'>
                    {hosts.map((h: THost) => (
                      <div key={h.email} className='mb-3'>
                        <div className='flex items-center gap-2'>
                          <span>{h.name}</span>
                          <span className='rounded bg-[#E5F1FF] px-2 py-0.5 text-xs text-[#002E66]'>
                            Host
                          </span>
                        </div>
                        <div className='text-sm text-gray-600'>{h.email}</div>
                      </div>
                    ))}
                    {attendees.map((a: TAttendee) => (
                      <div key={a.email} className='mb-3'>
                        {a.name && <div>{a.name}</div>}
                        <div className='text-sm text-gray-600'>{a.email}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className='flex flex-col gap-2 sm:flex-row'>
                  <span className='min-w-[164px] font-semibold text-gray-700'>
                    Where
                  </span>
                  <span className='flex-1 text-gray-900'>
                    {location.includes('zoom.us') ? (
                      <div className='flex items-center gap-2'>
                        <span>Zoom Video</span>
                        <Link
                          href={location}
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          <ExternalLink className='h-4 w-4' />
                        </Link>
                      </div>
                    ) : (
                      location
                    )}
                  </span>
                </div>

                {metadata.notes && (
                  <div className='flex flex-col gap-2 sm:flex-row'>
                    <span className='min-w-[164px] font-semibold text-gray-700'>
                      Additional notes
                    </span>
                    <span className='flex-1 text-gray-900'>
                      {metadata.notes}
                    </span>
                  </div>
                )}
              </div>

              {/* Separator */}
              <hr className='my-6 w-full border-gray-200' />

              {/* Only show these sections if not canceled */}
              {(mode === 'confirmed' || mode === 'past') && (
                <>
                  {showCancellationForm ? (
                    <div className='w-full text-center text-gray-700'>
                      <BookingCancellationForm
                        bookingId={booking.id.toString()}
                        onNevermind={onNevermind}
                        onCancelEvent={onCancelEvent}
                      />
                    </div>
                  ) : (
                    <div className='w-full text-center text-gray-700'>
                      Need to make a change?{' '}
                      {mode === 'confirmed' && (
                        <Button
                          variant='clear'
                          className='p-0 font-medium text-blue-600 hover:underline focus:outline-none'
                          onClick={handleRescheduleClick}
                        >
                          Reschedule
                        </Button>
                      )}{' '}
                      {mode === 'confirmed' && 'or'}{' '}
                      <Button
                        variant='clear'
                        className='p-0 font-medium text-blue-600 hover:underline focus:outline-none'
                        onClick={onCancelClick}
                      >
                        Cancel
                      </Button>
                    </div>
                  )}

                  {/* Add to calendar */}
                  <div className='mt-6 flex items-center gap-2'>
                    <span className='text-gray-600'>Add to calendar</span>
                    <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 font-bold text-gray-600'>
                      G
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
