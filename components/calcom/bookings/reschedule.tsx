'use client'
import { useState, useEffect } from 'react'
import dayjs, { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { Calendar, Clock, MapPin, Globe } from 'lucide-react'
import BookingDetails from './BookingDetails'
import CalendarView from './CalendarView'
import TimeSlots from './TimeSlots'
import BookingConfirmationForm from './BookingConfirmationForm'
import MeetingScheduledConfirmation from './MeetingScheduledConfirmation'
import { IBooking, IBookingFormData } from '../types/booking'
import { Loading } from '../ui/loading'
import Image from 'next/image'


if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const TIMEZONE = 'Asia/Kolkata'

const DUMMY_BOOKINGS: Record<string, IBooking> = {
  '1': {
    id: '1',
    user: 'John Doe',
    initials: 'JD',
    title: 'Product Demo',
    details: [
      {
        icon: <Calendar className='h-4 w-4 text-gray-400' />,
        text: 'Giovanni R.'
      },
      { icon: <Clock className='h-4 w-4 text-gray-400' />, text: '15m' },
      {
        icon: <MapPin className='h-4 w-4 text-gray-400' />,
        text: '2 location options'
      },
      {
        icon: <Globe className='h-4 w-4 text-gray-400' />,
        text: 'USA / New York'
      },
      {
        icon: (
          <Image
            src='https://upload.wikimedia.org/wikipedia/commons/5/5c/Google_Meet_logo_%282020%29.svg'
            alt='Google Meet'
            className='h-4 w-4'
          />
        ),
        text: 'Google meet'
      }
    ]
  }
}

function generateTimeSlots(date: Dayjs, duration: number) {
  const slots: Dayjs[] = []
  let current = date.hour(0).minute(0).second(0)
  const end = date.hour(23).minute(59).second(59)
  while (current.isBefore(end)) {
    slots.push(current.clone())
    current = current.add(duration, 'minute')
  }
  return slots
}

export default function Reschedule({ bookingId }: { bookingId: string }) {
  const [selectedDate, setSelectedDate] = useState(dayjs().tz(TIMEZONE))
  const [selectedSlot, setSelectedSlot] = useState<Dayjs | null>(null)
  const [hourFormat, setHourFormat] = useState<'12' | '24'>('24')
  const [booking, setBooking] = useState<IBooking | null>(null)
  const [loading, setLoading] = useState(true)
  const [showConfirmationForm, setShowConfirmationForm] = useState(false)
  const [showScheduledConfirmation, setShowScheduledConfirmation] =
    useState(false)
  const [showCancellationForm, setShowCancellationForm] = useState(false)

  // Extract duration from booking details
  const durationDetail = booking?.details.find(
    d => typeof d.text === 'string' && d.text.endsWith('m')
  )
  const duration = durationDetail
    ? parseInt(String(durationDetail.text).replace('m', ''))
    : 30
  // Time slots
  const slots = generateTimeSlots(selectedDate, duration)

  const handleConfirmationSubmit = (formData: IBookingFormData) => {
    // Handle form submission
    console.log('Form submitted:', formData)
    // Assuming rescheduling is successful, show the confirmation UI
    setShowConfirmationForm(false)
    setShowScheduledConfirmation(true)
    // No need to update booking state here, as the confirmation UI uses existing booking data
  }

  const handleCancelClick = () => {
    setShowCancellationForm(true)
  }

  const handleCancellationNevermind = () => {
    setShowCancellationForm(false)
    setShowScheduledConfirmation(true)
  }

  const handleCancellationConfirm = (reason: string) => {
    console.log('Cancellation reason:', reason)
    // TODO: Implement actual cancellation logic
    setShowCancellationForm(false)
    // Depending on the cancellation logic, you might navigate away or show a different state
  }

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setBooking(DUMMY_BOOKINGS[bookingId] || DUMMY_BOOKINGS['1'])
      setLoading(false)
    }, 600)
  }, [bookingId])

  // Reset selectedSlot when selectedDate changes
  useEffect(() => {
    setSelectedSlot(null)
  }, [selectedDate])

  if (loading || !booking) {
    return (
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-white'>
        <Loading />
      </div>
    )
  }

  // Render scheduled confirmation if state is true
  if (showScheduledConfirmation && selectedSlot) {
    const scheduledTime = selectedDate
      .hour(selectedSlot.hour())
      .minute(selectedSlot.minute())
    return (
      <div className='fixed inset-0 z-50 bg-white'>
        <MeetingScheduledConfirmation
          booking={booking}
          scheduledTime={scheduledTime}
          onBackToBookings={() => {
            setShowScheduledConfirmation(false)
          }}
          onCancelClick={handleCancelClick}
          showCancellationForm={showCancellationForm}
          onNevermind={handleCancellationNevermind}
          onCancelEvent={handleCancellationConfirm}
        />
      </div>
    )
  }

  if (showConfirmationForm && selectedSlot) {
    return (
      <div className='fixed inset-0 z-50 bg-white'>
        <BookingConfirmationForm
          booking={booking}
          selectedDate={selectedDate}
          selectedSlot={selectedSlot}
          onBack={() => {
            setShowConfirmationForm(false)
            setSelectedSlot(null)
          }}
          onSubmit={handleConfirmationSubmit}
        />
      </div>
    )
  }

  const handleSlotSelect = (slot: Dayjs) => {
    setSelectedSlot(slot)
    setShowConfirmationForm(true)
  }

  return (
    <div className='fixed inset-0 z-50 bg-white'>
      <div className='flex h-full w-full items-center justify-center p-4'>
        <div className='flex w-full max-w-[1200px] flex-col overflow-hidden border bg-white/90 shadow-xl backdrop-blur-md lg:flex-row'>
          {/* Left: Booking details */}
          <div className='flex w-full flex-col items-start bg-white px-6 py-8 lg:w-[300px] lg:px-10 lg:py-12'>
            <BookingDetails booking={booking} />
          </div>
          {/* Center: Calendar */}
          <CalendarView
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            className='w-full lg:w-[580px]'
          />
          {/* Right: Time slots */}
          <TimeSlots
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            slots={slots}
            hourFormat={hourFormat}
            onSlotSelect={handleSlotSelect}
            onHourFormatChange={setHourFormat}
            className='w-full lg:w-[320px]'
          />
        </div>
      </div>
    </div>
  )
}
