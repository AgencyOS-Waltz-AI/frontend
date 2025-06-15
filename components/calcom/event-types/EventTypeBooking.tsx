'use client'
import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { Clock, MapPin, Globe, User } from 'lucide-react'
import BookingDetails from '@/components/calcom/bookings/BookingDetails'
import CalendarView from '@/components/calcom/bookings/CalendarView'
import TimeSlots from '@/components/calcom/bookings/TimeSlots'
import BookingConfirmationForm from '@/components/calcom/bookings/BookingConfirmationForm'
import MeetingScheduledConfirmation from '@/components/calcom/bookings/MeetingScheduledConfirmation'
import { IBooking, IBookingFormData } from '@/components/calcom/types/booking'
import {
  IEventType,
  IEventTypeBookingProps
} from '@/components/calcom/types/event'
import { BookingCalendarSkeleton } from '../ui/loading'
import { useCal } from '../UnifiedCalProvider'
import { calcomApi } from '../api/client'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'
import { getLocationText } from '../utils/commonUtils'

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

const TIMEZONE = 'Asia/Kolkata'
export default function EventTypeBooking({
  userName,
  slug
}: IEventTypeBookingProps): JSX.Element {
  const {
    fetchSingleEventBySlug,
    singleEvent,
    isLoadingEvent,
    timezones,
    fetchTimezones
  } = useCal()
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(
    dayjs().tz(TIMEZONE)
  )
  const [selectedSlot, setSelectedSlot] = useState<dayjs.Dayjs | null>(null)
  const [hourFormat, setHourFormat] = useState<'12' | '24'>('24')
  const [booking, setBooking] = useState<IBooking>({
    id: '',
    user: '',
    initials: '',
    title: '',
    details: [],
    singleEvent: singleEvent as IEventType
  })
  const [showConfirmationForm, setShowConfirmationForm] =
    useState<boolean>(false)
  const [showScheduledConfirmation, setShowScheduledConfirmation] =
    useState<boolean>(false)
  const [showCancellationForm, setShowCancellationForm] =
    useState<boolean>(false)
  const [selectedTimezone, setSelectedTimezone] = useState<string>('')
  const [isLoadingSlots, setIsLoadingSlots] = useState<boolean>(false)
  const [availableSlots, setAvailableSlots] = useState<
    Record<string, { start: string }[]>
  >({})
  const [disabledDates, setDisabledDates] = useState<string[]>([])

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

  // Function to fetch available slots
  const fetchAvailableSlots = async (date: dayjs.Dayjs = selectedDate) => {
    if (!userName || !selectedTimezone || !singleEvent?.id) return

    try {
      setIsLoadingSlots(true)
      const today = dayjs().tz(selectedTimezone)
      const isCurrentMonth = date.isSame(today, 'month')

      // If current month, start from today, otherwise start from beginning of month
      const start = isCurrentMonth
        ? today.format('YYYY-MM-DD')
        : date.startOf('month').format('YYYY-MM-DD')

      const end = date.endOf('month').format('YYYY-MM-DD')

      const response = await calcomApi.getAvailableSlots(
        singleEvent.id,
        start,
        end,
        selectedTimezone
      )

      // Set available slots from the response
      setAvailableSlots(response.data ?? {})

      // Calculate disabled dates
      const allDates: string[] = []
      let currentDate = dayjs(start)
      const endDate = dayjs(end)

      // First, add all dates that don't have any slots in the response
      while (
        currentDate.isBefore(endDate) ||
        currentDate.isSame(endDate, 'day')
      ) {
        const dateStr = currentDate.format('YYYY-MM-DD')
        if (!response.data[dateStr]) {
          allDates.push(dateStr)
        }
        currentDate = currentDate.add(1, 'day')
      }

      // Add all dates before today to disabled dates
      let pastDate = dayjs(start)
      while (pastDate.isBefore(today)) {
        const pastDateStr = pastDate.format('YYYY-MM-DD')
        if (!allDates.includes(pastDateStr)) {
          allDates.push(pastDateStr)
        }
        pastDate = pastDate.add(1, 'day')
      }

      setDisabledDates(allDates)

      // Find the first available date and set it as selected
      const availableDates = Object.keys(response.data || {})
      if (availableDates.length > 0) {
        const firstAvailableDate = dayjs(availableDates[0])
        setSelectedDate(firstAvailableDate)
      }
    } catch (error) {
      console.error('Error fetching available slots:', error)
    } finally {
      setIsLoadingSlots(false)
    }
  }

  // Handle month change
  const handleMonthChange = (newDate: dayjs.Dayjs) => {
    fetchAvailableSlots(newDate)
  }

  // Fetch slots when timezone changes and we have event data
  useEffect(() => {
    if (selectedTimezone && singleEvent?.id) {
      fetchAvailableSlots()
    }
  }, [selectedTimezone, singleEvent])

  // Fetch event data when component mounts
  useEffect(() => {
    if (userName) {
      fetchSingleEventBySlug(slug, userName)
    }
  }, [userName, slug])

  // Fetch timezones on mount
  useEffect(() => {
    if (singleEvent?.id) {
      fetchTimezones()
    }
  }, [singleEvent])

  // Set default timezone from event, fallback to user's current timezone
  useEffect(() => {
    if (singleEvent?.timeZone) {
      setSelectedTimezone(singleEvent.timeZone)
    } else {
      setSelectedTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone)
    }
  }, [singleEvent])

  // Update booking details when singleEvent or selectedTimezone changes
  useEffect(() => {
    const loadUserData = (): void => {
      try {
        if (singleEvent) {
          const userBooking: IBooking = {
            id: String(singleEvent.id),
            user: `${singleEvent.users[0].name}`,
            initials: `${(singleEvent.users[0] as { name: string }).name.slice(0, 2)}`,
            title: singleEvent.title,
            details: [
              {
                icon: <User className='h-4 w-4 text-gray-400' />,
                text: `${singleEvent.users[0].name}`
              },
              {
                icon: <Clock className='h-4 w-4 text-gray-400' />,
                text: `${singleEvent.length}m`
              },
              {
                icon: <MapPin className='h-4 w-4 text-gray-400' />,
                text:
                  singleEvent?.locations?.length === 1
                    ? getLocationText(singleEvent.locations[0].type)
                    : `${singleEvent?.locations?.length || 0} location options`
              },
              {
                icon: <Globe className='h-4 w-4 text-gray-400' />,
                text: (
                  <Select
                    value={selectedTimezone}
                    onValueChange={setSelectedTimezone}
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Select timezone' />
                    </SelectTrigger>
                    <SelectContent className='max-h-60 min-w-[260px] p-0'>
                      {timezones.map(tz => (
                        <SelectItem
                          key={tz.timezone}
                          value={tz.timezone}
                          className='text-sm font-medium'
                        >
                          {tz.timezone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )
              }
            ],
            singleEvent: singleEvent as IEventType
          }
          setBooking(userBooking)
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      }
    }

    loadUserData()
  }, [singleEvent, selectedTimezone, timezones])

  if (isLoadingEvent || isLoadingSlots) {
    return <BookingCalendarSkeleton />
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
          selectedTimezone={selectedTimezone}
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
            onMonthChange={handleMonthChange}
            className='w-full lg:w-[580px]'
            disabledDates={disabledDates}
          />
          {/* Right: Time slots */}
          <TimeSlots
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            hourFormat={hourFormat}
            onSlotSelect={handleSlotSelect}
            onHourFormatChange={setHourFormat}
            className='w-full lg:w-[320px]'
            availableSlots={availableSlots}
          />
        </div>
      </div>
    </div>
  )
}
