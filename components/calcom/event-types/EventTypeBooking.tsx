'use client'
import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { Calendar, Clock, MapPin, Globe, Building2, User } from 'lucide-react'
import BookingDetails from '@/components/calcom/bookings/BookingDetails'
import CalendarView from '@/components/calcom/bookings/CalendarView'
import TimeSlots from '@/components/calcom/bookings/TimeSlots'
import BookingConfirmationForm from '@/components/calcom/bookings/BookingConfirmationForm'
import MeetingScheduledConfirmation from '@/components/calcom/bookings/MeetingScheduledConfirmation'
import { IBooking, IBookingFormData } from '@/components/calcom/types/booking'
import {
  IEventTypeBookingProps,
  ILocalStorageData
} from '@/components/calcom/types/event'
import { Loading } from '../ui/loading'
import Image from 'next/image'


if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const TIMEZONE = 'Asia/Kolkata'

function generateTimeSlots(date: dayjs.Dayjs, duration: number): dayjs.Dayjs[] {
  const slots: dayjs.Dayjs[] = []
  let current = date.hour(0).minute(0).second(0)
  const end = date.hour(23).minute(59).second(59)
  while (current.isBefore(end)) {
    slots.push(current.clone())
    current = current.add(duration, 'minute')
  }
  return slots
}

export default function EventTypeBooking({
  userId,
  slug
}: IEventTypeBookingProps): JSX.Element {
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(
    dayjs().tz(TIMEZONE)
  )
  const [selectedSlot, setSelectedSlot] = useState<dayjs.Dayjs | null>(null)
  const [hourFormat, setHourFormat] = useState<'12' | '24'>('24')
  const [booking, setBooking] = useState<IBooking | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [showConfirmationForm, setShowConfirmationForm] =
    useState<boolean>(false)
  const [showScheduledConfirmation, setShowScheduledConfirmation] =
    useState<boolean>(false)
  const [showCancellationForm, setShowCancellationForm] =
    useState<boolean>(false)

  // Extract duration from booking details
  const durationDetail = booking?.details.find(
    d => typeof d.text === 'string' && d.text.endsWith('m')
  )
  const duration = durationDetail ? parseInt(durationDetail.text) : 30
  // Time slots
  const slots = generateTimeSlots(selectedDate, duration)

  const handleSlotSelect = (slot: dayjs.Dayjs): void => {
    setSelectedSlot(slot)
    setShowConfirmationForm(true)
  }

  const handleConfirmationSubmit = (formData: IBookingFormData): void => {
    // Handle form submission
    console.log('Form submitted:', formData)
    // Assuming booking is successful, show the confirmation UI
    setShowConfirmationForm(false)
    setShowScheduledConfirmation(true)
  }

  const handleCancelClick = (): void => {
    setShowCancellationForm(true)
  }

  const handleCancellationNevermind = (): void => {
    setShowCancellationForm(false)
    setShowScheduledConfirmation(true)
  }

  const handleCancellationConfirm = (reason: string): void => {
    console.log('Cancellation reason:', reason)
    // TODO: Implement actual cancellation logic
    setShowCancellationForm(false)
    // Depending on the cancellation logic, you might navigate away or show a different state
  }

  // Load user data from localStorage
  useEffect(() => {
    const loadUserData = (): void => {
      try {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          const userData: ILocalStorageData = JSON.parse(storedUser)
          const {
            firstName,
            lastName,
            email,
            companyName,
            businessRole,
            industry
          } = userData.userInfo.user

          // Create booking object from user data
          const userBooking: IBooking = {
            id: userId,
            user: `${firstName} ${lastName}`,
            initials: `${firstName[0]}${lastName[0]}`,
            title: `${businessRole} at ${companyName}`,
            details: [
              {
                icon: <User className='h-4 w-4 text-gray-400' />,
                text: `${firstName} ${lastName}`
              },
              {
                icon: <Clock className='h-4 w-4 text-gray-400' />,
                text: '30m'
              },
              {
                icon: <Building2 className='h-4 w-4 text-gray-400' />,
                text: companyName
              },
              {
                icon: <Globe className='h-4 w-4 text-gray-400' />,
                text: industry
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
          setBooking(userBooking)
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadUserData()
  }, [userId])

  if (loading || !booking) {
    return <Loading />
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
