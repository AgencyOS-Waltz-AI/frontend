'use client'
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect
} from 'react'
import { toast } from '@/hooks/use-toast'
import { calcomApi } from './api/client'
import { bookingApi } from './api/booking'
import { IEventType, ILocationOption, ITimezone } from './types/event'
import { ISchedule } from './types/availability'
import { IAllBooking } from './types/booking'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { sanitizeEmail } from './utils/commonUtils'

//Todo - We will move this while implementation
export interface Schedule {
  id: number
  userId: number
  eventTypeId?: number | null
  date?: string | null
  scheduleId: number
  days: number[]
  startTime: string
  endTime: string
  location: ILocationOption[] | null
}

export interface UnifiedCalContextProps {
  eventTypes: IEventType[]
  setEventTypes: React.Dispatch<React.SetStateAction<IEventType[]>>
  updateEventType: (id: number, data: Partial<IEventType>) => void
  schedules: ISchedule[]
  setSchedules: React.Dispatch<React.SetStateAction<ISchedule[]>>
  handlePreview: (slug: string) => void
  handleCopy: (slug: string) => Promise<void>
  singleEvent: IEventType | null
  setSingleEvent: React.Dispatch<React.SetStateAction<IEventType | null>>
  isLoadingEvent: boolean
  fetchSingleEvent: (id: number) => Promise<void>
  fetchSingleEventBySlug: (slug: string, userName: string) => Promise<void>
  bookings: IAllBooking[]
  fetchBookings: (status?: string) => Promise<void>
  isLoadingBookings: boolean
  cancelBooking: (uid: string, reason?: string) => Promise<void>
  requestReschedule: (reason: string) => Promise<void>
  updateBookingLocation: (location: string) => Promise<void>
  // Add timezone related props
  timezones: ITimezone[]
  fetchTimezones: () => Promise<void>
  sanatizeUserName: string
}

const UnifiedCalContext = createContext<UnifiedCalContextProps | undefined>(
  undefined
)

const getBookingLink = (slug: string) => `${window?.location.origin}/${slug}`

export function UnifiedCalProvider({ children }: { children: ReactNode }) {
  const [eventTypes, setEventTypes] = useState<IEventType[]>([])
  const [schedules, setSchedules] = useState<ISchedule[]>([])
  const [singleEvent, setSingleEvent] = useState<IEventType | null>(null)
  const [isLoadingEvent, setIsLoadingEvent] = useState<boolean>(true)
  const [bookings, setBookings] = useState<IAllBooking[]>([])
  const [isLoadingBookings, setIsLoadingBookings] = useState<boolean>(false)
  // Add timezone states
  const [timezones, setTimezones] = useState<ITimezone[]>([])
  const [sanatizeUserName, setSanatizeUserName] = useState<string>('')

  const fetchSingleEvent = async (id: number) => {
    try {
      setIsLoadingEvent(true)
      const response = await calcomApi.getEventTypeById(id)
      // Todo - we will figure out when we work on location options
      if (response.data) {
        setSingleEvent(response.data)
      } else {
        setSingleEvent(null)
      }
    } catch (error) {
      console.error('Error fetching event type:', error)
      toast({
        title: 'Error',
        description: 'Failed to fetch event type',
        variant: 'destructive'
      })
    } finally {
      setIsLoadingEvent(false)
    }
  }

  const fetchSingleEventBySlug = async (slug: string, userName: string) => {
    try {
      setIsLoadingEvent(true)
      const response = await calcomApi.getEventTypeBySlug({ slug, userName })
      if (response.data) {
        setSingleEvent(response.data)
      } else {
        setSingleEvent(null)
      }
    } catch (error) {
      console.error('Error fetching event type:', error)
      toast({
        title: 'Error',
        description: 'Failed to fetch event type',
        variant: 'destructive'
      })
    } finally {
      setIsLoadingEvent(false)
    }
  }

  const updateEventType = (id: number, data: Partial<IEventType>) => {
    setEventTypes(prev => prev.map(e => (e.id === id ? { ...e, ...data } : e)))
    if (singleEvent?.id === id) {
      setSingleEvent(prev => (prev ? { ...prev, ...data } : null))
    }
  }

  // Event type actions
  const handlePreview = useCallback((slug: string) => {
    const url = getBookingLink(slug)
    window.open(url, '_blank', 'noopener,noreferrer')
  }, [])

  const handleCopy = async (slug: string) => {
    try {
      await navigator.clipboard.writeText(getBookingLink(slug))
      toast({
        title: 'Link copied!',
        description: 'The event link has been copied to your clipboard.',
        variant: 'default'
      })
    } catch (error) {
      console.log(error)
      toast({
        title: 'Failed to copy',
        description: 'Please try copying the link manually.',
        variant: 'destructive'
      })
    }
  }

  const fetchBookings = async (status?: string) => {
    try {
      setIsLoadingBookings(true)
      const response = await bookingApi.getAllBookings(status)
      setBookings(response.data || [])
    } catch (error) {
      console.error('Error fetching booking:', error)
      toast({
        title: 'Error',
        description: 'Failed to fetch booking',
        variant: 'destructive'
      })
    } finally {
      setIsLoadingBookings(false)
    }
  }

  const cancelBooking = async (uid: string, reason?: string) => {
    try {
      await bookingApi.cancelBooking(uid, reason)
      setBookings(prev => {
        const updatedBookings = prev.filter(b => b.uid !== uid)
        return updatedBookings
      })
      toast({
        title: 'Success',
        description: 'Booking cancelled successfully',
        variant: 'default'
      })
    } catch (error) {
      console.error('Error cancelling booking:', error)
      toast({
        title: 'Error',
        description: 'Failed to cancel booking',
        variant: 'destructive'
      })
      throw error
    }
  }

  const requestReschedule = async (reason: string) => {
    try {
      // TODO: Replace with actual API call
      // await calcomApi.requestReschedule(id, reason)
      toast({
        title: 'Success',
        description: 'Reschedule request sent successfully',
        variant: 'default'
      })
    } catch (error) {
      console.error('Error requesting reschedule:', error)
      toast({
        title: 'Error',
        description: 'Failed to request reschedule',
        variant: 'destructive'
      })
    }
  }

  const updateBookingLocation = async (
    location: string | ILocationOption[]
  ) => {
    try {
      // TODO: Replace with actual API call
      // await calcomApi.updateBookingLocation(id, location)
      toast({
        title: 'Success',
        description: 'Booking location updated successfully',
        variant: 'default'
      })
    } catch (error) {
      console.error('Error updating booking location:', error)
      toast({
        title: 'Error',
        description: 'Failed to update booking location',
        variant: 'destructive'
      })
    }
  }

  // Add fetchTimezones function
  const fetchTimezones = async () => {
    try {
      const response = await calcomApi.getTimezones()
      setTimezones(response.data || [])
    } catch (error) {
      console.error('Error fetching timezones:', error)
      toast({
        title: 'Error',
        description: 'Failed to fetch timezones',
        variant: 'destructive'
      })
    }
  }

  useEffect(() => {
    const user = getUserData()
    setSanatizeUserName(sanitizeEmail(user?.email || ''))
  }, [])

  return (
    <UnifiedCalContext.Provider
      value={{
        eventTypes,
        setEventTypes,
        updateEventType,
        schedules,
        setSchedules,
        handlePreview,
        handleCopy,
        singleEvent,
        setSingleEvent,
        isLoadingEvent,
        fetchSingleEvent,
        bookings,
        fetchBookings,
        isLoadingBookings,
        cancelBooking,
        requestReschedule,
        updateBookingLocation,
        fetchSingleEventBySlug,
        // Add timezone related values
        timezones,
        fetchTimezones,
        sanatizeUserName
      }}
    >
      {children}
    </UnifiedCalContext.Provider>
  )
}

export function useCal() {
  const ctx = useContext(UnifiedCalContext)
  if (!ctx) throw new Error('useCal must be used within a UnifiedCalProvider')
  return ctx
}
