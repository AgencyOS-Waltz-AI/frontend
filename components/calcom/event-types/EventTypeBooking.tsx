'use client'
import BookingConfirmationForm from '@/components/calcom/bookings/BookingConfirmationForm'
import BookingDetails from '@/components/calcom/bookings/BookingDetails'
import CalendarView from '@/components/calcom/bookings/CalendarView'
import MeetingScheduledConfirmation from '@/components/calcom/bookings/MeetingScheduledConfirmation'
import TimeSlots from '@/components/calcom/bookings/TimeSlots'
import {
  IApiBookingResponse,
  IBooking
} from '@/components/calcom/types/booking'
import {
  IEventType,
  IEventTypeBookingProps
} from '@/components/calcom/types/event'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import {
  CalendarIcon,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  User
} from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { calcomApi } from '../api/client'
import { BookingCalendarSkeleton } from '../ui/loading'
import { useCal } from '../UnifiedCalProvider'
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
    fetchTimezones,
    cancelBooking,
    rescheduleBooking,
    fetchBookingByUid
  } = useCal()
  const router = useRouter()
  const searchParams = useSearchParams()
  const bookingId = searchParams.get('bookingId')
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
  const [scheduledData, setScheduledData] =
    useState<IApiBookingResponse | null>(null)
  const [cancelReason, setCancelReason] = useState<string>('')
  const [localCancelSuccess, setLocalCancelSuccess] = useState<boolean>(false)

  const handleSlotSelect = (slot: dayjs.Dayjs): void => {
    setSelectedSlot(slot)
    setShowConfirmationForm(true)
  }

  const handleConfirmationSubmit = (apiResponse: IApiBookingResponse) => {
    // Handle form submission
    // Assuming booking is successful, show the confirmation UI
    setShowConfirmationForm(false)
    setShowScheduledConfirmation(true)
    setScheduledData(apiResponse)
  }

  const handleCancelClick = (): void => {
    setShowCancellationForm(true)
  }

  const handleCancellationNevermind = (): void => {
    setShowCancellationForm(false)
    setShowScheduledConfirmation(true)
  }

  const handleCancellationConfirm = (reason: string): void => {
    cancelBooking(scheduledData?.uid || '', reason).then(() => {
      setShowCancellationForm(false)
      setCancelReason(reason)
      setLocalCancelSuccess(true)
      setShowScheduledConfirmation(true)
    })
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

      // Loop through all dates in the range
      while (
        currentDate.isBefore(endDate) ||
        currentDate.isSame(endDate, 'day')
      ) {
        const dateStr = currentDate.format('YYYY-MM-DD')

        if (currentDate.isBefore(dayjs(), 'day') || !response.data[dateStr]) {
          allDates.push(dateStr)
        }
        currentDate = currentDate.add(1, 'day')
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

  useEffect(() => {
    if (bookingId) {
      fetchBookingByUid(bookingId)
    }
  }, [bookingId])

  // Update booking details when singleEvent or selectedTimezone changes
  useEffect(() => {
    const loadUserData = (): void => {
      try {
        if (rescheduleBooking) {
          // Prefill booking from rescheduleBooking
          setBooking({
            id: String(rescheduleBooking.id),
            user: rescheduleBooking.hosts?.[0]?.name || '',
            initials: (rescheduleBooking.hosts?.[0]?.name || '').slice(0, 2),
            title: rescheduleBooking.title,
            details: [
              {
                label: 'Former time',
                icon: <CalendarIcon className='h-4 w-4 text-gray-400' />,
                text: (
                  <span className='line-through'>
                    {dayjs(rescheduleBooking.start).format(
                      'dddd, MMMM D, YYYY'
                    )}{' '}
                    {dayjs(rescheduleBooking.start).format('HH:mm')} –{' '}
                    {dayjs(rescheduleBooking.end).format('HH:mm')}
                  </span>
                )
              },
              {
                icon: <User className='h-4 w-4 text-gray-400' />,
                text: rescheduleBooking.hosts?.[0]?.name || ''
              },
              {
                icon: <Clock className='h-4 w-4 text-gray-400' />,
                text: `${rescheduleBooking.duration || 45}m`
              },
              {
                icon: <MapPin className='h-4 w-4 text-gray-400' />,
                text: rescheduleBooking.location ? (
                  rescheduleBooking.location.includes('zoom.us') ? (
                    <div className='flex items-center gap-2'>
                      <span>Zoom Video</span>
                      <Link
                        href={rescheduleBooking.location}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <ExternalLink className='h-4 w-4' />
                      </Link>
                    </div>
                  ) : (
                    rescheduleBooking.location
                  )
                ) : (
                  ''
                )
              },
              {
                icon: <Globe className='h-4 w-4 text-gray-400' />,
                text: rescheduleBooking.hosts?.[0]?.timeZone || ''
              }
            ],
            singleEvent: singleEvent as IEventType
          })
        } else if (singleEvent) {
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
                    <SelectContent className='z-[200] max-h-60 min-w-[260px] p-0'>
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
  }, [singleEvent, selectedTimezone, timezones, rescheduleBooking])

  // Add this handler before the render logic
  const handleReschedule = useCallback(
    (newBookingUid: string) => {
      // Update the URL
      const params = new URLSearchParams(searchParams.toString())
      params.set('bookingId', newBookingUid)
      const newUrl = `${window.location.pathname}?${params.toString()}`
      router.push(newUrl)

      // Reset UI state to show calendar view
      setShowScheduledConfirmation(false)
      setShowConfirmationForm(false)
      setSelectedSlot(null)
      setScheduledData(null)
      setLocalCancelSuccess(false)
      setCancelReason('')
      setSelectedDate(dayjs().tz(selectedTimezone || TIMEZONE))

      // Immediately fetch booking and slots for the new UID
      fetchBookingByUid(newBookingUid)
      if (singleEvent?.id && selectedTimezone) {
        fetchAvailableSlots(dayjs().tz(selectedTimezone))
      }
      fetchTimezones()
    },
    [
      searchParams,
      router,
      selectedTimezone,
      singleEvent?.id,
      setShowScheduledConfirmation,
      setShowConfirmationForm,
      setSelectedSlot,
      setScheduledData,
      setLocalCancelSuccess,
      setCancelReason,
      setSelectedDate
    ]
  )

  if (isLoadingEvent || isLoadingSlots) {
    return <BookingCalendarSkeleton />
  }

  // Render scheduled confirmation if state is true
  if (showScheduledConfirmation && scheduledData) {
    return (
      <div className='fixed inset-0 z-[100] bg-white'>
        <MeetingScheduledConfirmation
          booking={scheduledData}
          onBackToBookings={() => {
            setLocalCancelSuccess(false)
            setCancelReason('')
            router.push('/cal/bookings')
          }}
          onCancelClick={handleCancelClick}
          showCancellationForm={showCancellationForm}
          onNevermind={handleCancellationNevermind}
          onCancelEvent={handleCancellationConfirm}
          mode={localCancelSuccess ? 'canceled' : 'confirmed'}
          cancelReason={cancelReason}
          rescheduleBooking={rescheduleBooking}
          onReschedule={handleReschedule}
        />
      </div>
    )
  }

  if (showConfirmationForm && selectedSlot) {
    return (
      <div className='fixed inset-0 z-[100] bg-white'>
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
          rescheduleBooking={rescheduleBooking}
          disableAllFields={!!rescheduleBooking}
        />
      </div>
    )
  }

  return (
    <div className='fixed inset-0 z-[100] overflow-y-auto bg-white'>
      <div className='flex min-h-full w-full items-center justify-center p-4'>
        <div className='flex w-full max-w-[1200px] flex-col border bg-white/90 shadow-xl backdrop-blur-md lg:flex-row'>
          {/* Left: Booking details */}
          <div className='flex w-full flex-col items-start overflow-y-auto bg-white px-6 py-8 lg:w-[300px] lg:px-10 lg:py-12'>
            <BookingDetails booking={booking} />
          </div>
          {/* Center: Calendar */}
          <div className='w-full overflow-y-auto lg:w-[580px]'>
            <CalendarView
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              onMonthChange={handleMonthChange}
              className='w-full'
              disabledDates={disabledDates}
            />
          </div>
          {/* Right: Time slots */}
          <div className='w-full overflow-y-auto lg:w-[320px]'>
            <TimeSlots
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              hourFormat={hourFormat}
              onSlotSelect={handleSlotSelect}
              onHourFormatChange={setHourFormat}
              className='w-full'
              availableSlots={availableSlots}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
