import React from 'react'
import { MapPin, ArrowLeft, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import BookingCancellationForm from './BookingCancellationForm'
import { IMeetingScheduledConfirmationProps, IApiBookingResponse } from '../types/booking'

type Host = {
  id: number;
  name: string;
  email: string;
  username?: string;
  timeZone?: string;
}

type Attendee = {
  name: string;
  email: string;
  timeZone?: string;
  language?: string;
  absent?: boolean;
}

export default function MeetingScheduledConfirmation({
  booking,
  scheduledTime,
  onBackToBookings,
  onCancelClick,
  showCancellationForm,
  onNevermind,
  onCancelEvent
}: IMeetingScheduledConfirmationProps) {
  // Map API response fields
  const title = booking.title;
  const start = String(booking.start);
  const end = String(booking.end);
  const hosts = booking.hosts || [];
  const attendees = booking.attendees || [];
  const guests = booking.guests || [];
  const location = booking.location ? String(booking.location) : '';
  const metadata = booking.metadata || {};


  // Format date/time
  const formatDateTime = (iso: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true,
      timeZoneName: 'short'
    });
  };

  // Format date/time for 'When' section
  const formatWhen = (startIso: string, endIso: string) => {
    if (!startIso || !endIso) return '';
    const startDate = new Date(startIso);
    const endDate = new Date(endIso);
    // Get timezone name from start date
    const tzName = startDate.toLocaleTimeString('en-US', { timeZoneName: 'long' }).split(' ').slice(2).join(' ');
    // Format date: Friday, June 20, 2025
    const dateStr = startDate.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    // Format times: 11:00 AM - 11:15 AM
    const startTime = startDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const endTime = endDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return (
      <div className="flex flex-col">
        <span>{dateStr}</span>
        <span>{`${startTime} - ${endTime} (${tzName})`}</span>
      </div>
    );
  };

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
          <span className='text-gray-900'>{title}</span>
        </div>
        <div className='flex'>
          <span className='w-[164px] font-semibold text-gray-700'>When</span>
          <div className='text-gray-900'>
            {formatWhen(
              typeof start === 'string' ? start : String(start),
              typeof end === 'string' ? end : String(end)
            )}
          </div>
        </div>
        <div className='flex items-start'>
          <span className='w-[164px] font-semibold text-gray-700'>Who</span>
          <div className='flex flex-col text-gray-900'>
            {hosts.map((h: Host) => (
              <span key={h.email}>
                {h.name} <span className='ml-1 rounded bg-gray-200 px-2 py-0.5 text-xs text-gray-600'>Host</span><br />
                {h.email}
                <div className='h-3'></div>
              </span>
            ))}
            {attendees.map((a: Attendee) => (
              <span key={a.email}>
                {a.name && (
                  <>
                    {a.name}<br />
                  </>
                )}
                {a.email}
                <div className='h-3'></div>
              </span>
            ))}
          </div>
        </div>
        <div className='flex items-center'>
          <span className='w-[164px] font-semibold text-gray-700'>Where</span>
          <div className='flex items-center text-gray-900'>
            <span>{location}</span>
          </div>
        </div>
        <div className='flex items-center'>
          <span className='w-[164px] font-semibold text-gray-700'>Additional notes</span>
          <div className='flex items-center text-gray-900'>
            <span>{metadata.notes}</span>
          </div>
        </div>
      </div>

      {/* Separator */}
      <hr className='my-6 w-full max-w-[475px] border-gray-200' />

      {/* Need to make a change section */}
      {showCancellationForm ? (
        <div className='mb-8 w-full max-w-[475px] text-center text-gray-700'>
          <BookingCancellationForm
            bookingId={booking.id.toString()}
            onNevermind={onNevermind}
            onCancelEvent={onCancelEvent}
          />
        </div>
      ) : (
        <div className='mb-8 w-full max-w-[475px] text-center text-gray-700'>
          Need to make a change?{' '}
          <a
            // href={`/bookings/reschedule/${booking.id}`}
            className='font-medium text-blue-600 hover:underline'
          >
            Reschedule
          </a>{' '}
          or{' '}
          <Button
            variant='clear'
            // onClick={onCancelClick}
            className='p-0 font-medium text-blue-600 hover:underline focus:outline-none'
          >
            Cancel
          </Button>
        </div>
      )}

      {/* Add to calendar */}
      <div className='flex items-center'>
        <span className='mr-2 text-gray-600'>Add to calendar</span>
        <div className='flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 font-bold text-gray-600'>
          G
        </div>
      </div>
    </div>
  )
}
