'use client'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { toast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react'
import { bookingApi } from './api/booking'
import { calcomApi } from './api/client'
import { ISchedule } from './types/availability'
import {
  IAllBooking,
  IApiBookingResponse,
  IBookingsPagination
} from './types/booking'
import {
  IConferencingIntegration,
  IConferencingItem,
  IEventType,
  ILocationOption,
  ITimezone
} from './types/event'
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
  bookingsPagination: IBookingsPagination | null
  fetchBookings: (
    status?: string,
    take?: number,
    skip?: number,
    eventTypeIds?: string,
    attendeeEmail?: string,
    bookingUid?: string,
    afterStart?: string,
    beforeEnd?: string
  ) => Promise<void>
  isLoadingBookings: boolean
  cancelBooking: (uid: string, reason?: string) => Promise<void>
  requestReschedule: (uid: string, reason: string) => Promise<boolean>
  updateBookingLocation: (
    uid: string,
    location: string,
    credentialId?: number | null
  ) => Promise<boolean>
  // Add timezone related props
  timezones: ITimezone[]
  fetchTimezones: () => Promise<void>
  sanitizeUserName: string
  // Reschedule booking logic
  rescheduleBooking: IApiBookingResponse | null
  fetchBookingByUid: (uid: string) => Promise<void>
  addGuestsToBooking: (uid: string, list: string[]) => Promise<boolean>
  // Add modal loading state
  isModalLoading: boolean
  conferencingOptions: IConferencingIntegration[]
  fetchConferencing: () => Promise<void>
  isLoadingConferencing: boolean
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
  const [bookingsPagination, setBookingsPagination] =
    useState<IBookingsPagination | null>(null)
  const [isLoadingBookings, setIsLoadingBookings] = useState<boolean>(false)
  const [lastFetchParams, setLastFetchParams] = useState<{
    status?: string
    take?: number
    skip?: number
    eventTypeIds?: string
    attendeeEmail?: string
    bookingUid?: string
    afterStart?: string
    beforeEnd?: string
  }>({})
  // Add timezone states
  const [timezones, setTimezones] = useState<ITimezone[]>([])
  const [sanitizeUserName, setSanitizeUserName] = useState<string>('')
  const [rescheduleBooking, setRescheduleBooking] =
    useState<IApiBookingResponse | null>(null)
  const [isModalLoading, setIsModalLoading] = useState<boolean>(false)
  const [conferencingOptions, setConferencingOptions] = useState<
    IConferencingIntegration[]
  >([])
  const [isLoadingConferencing, setIsLoadingConferencing] =
    useState<boolean>(false)

  const router = useRouter()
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
      console.error(error)
      toast({
        title: 'Failed to copy',
        description: 'Please try copying the link manually.',
        variant: 'destructive'
      })
    }
  }

  const fetchBookings = async (
    status?: string,
    take?: number,
    skip?: number,
    eventTypeIds?: string,
    attendeeEmail?: string,
    bookingUid?: string,
    afterStart?: string,
    beforeEnd?: string
  ) => {
    try {
      setIsLoadingBookings(true)
      setLastFetchParams({
        status,
        take,
        skip,
        eventTypeIds,
        attendeeEmail,
        bookingUid,
        afterStart,
        beforeEnd
      })
      const response = await bookingApi.getAllBookings(
        status,
        take,
        skip,
        eventTypeIds,
        attendeeEmail,
        bookingUid,
        afterStart,
        beforeEnd
      )
      setBookings(response.data.data || [])
      setBookingsPagination(response.data.pagination || null)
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
        setBookingsPagination(prevPagination => {
          if (!prevPagination) return prevPagination
          const newTotalItems = Math.max(0, prevPagination.totalItems - 1)
          const itemsPerPage = prevPagination.itemsPerPage
          const newTotalPages = Math.max(
            1,
            Math.ceil(newTotalItems / itemsPerPage)
          )
          let newCurrentPage = prevPagination.currentPage

          // If there are no items left at all
          if (newTotalItems === 0) {
            newCurrentPage = 1
            // Optionally clear bookings here if you want
            // setBookings([])
            return {
              ...prevPagination,
              totalItems: 0,
              totalPages: 1,
              currentPage: 1
            }
          }

          // If the current page is now empty and not the first page, go to previous page
          if (updatedBookings.length === 0) {
            // If current page is now out of range (e.g., after deleting last item on last page)
            if (newCurrentPage > newTotalPages) {
              newCurrentPage = newTotalPages
            } else if (newCurrentPage > 1) {
              newCurrentPage = newCurrentPage - 1
            }
            // Call fetchBookings for the new page
            const { status, take } = lastFetchParams
            const skip = (newCurrentPage - 1) * (take || itemsPerPage)
            fetchBookings(status, take || itemsPerPage, skip)
          }

          return {
            ...prevPagination,
            totalItems: newTotalItems,
            totalPages: newTotalPages,
            currentPage: newCurrentPage
          }
        })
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

  const requestReschedule = async (uid: string, reason: string) => {
    try {
      setIsModalLoading(true)
      await bookingApi.requestReschedule(uid, reason)
      toast({
        title: 'Success',
        description: 'Reschedule request sent successfully',
        variant: 'default'
      })
      return true
    } catch (error) {
      console.error('Error requesting reschedule:', error)
      toast({
        title: 'Error',
        description: 'Failed to request reschedule',
        variant: 'destructive'
      })
      return false
    } finally {
      setIsModalLoading(false)
    }
  }

  const updateBookingLocation = async (
    uid: string,
    newLocation: string,
    credentialId?: number | null
  ) => {
    try {
      setIsModalLoading(true)
      await bookingApi.updateBookingLocation(uid, newLocation, credentialId)

      // Update the booking state to reflect the new location
      setBookings(prev =>
        prev.map(booking =>
          booking.uid === uid ? { ...booking, location: newLocation } : booking
        )
      )

      toast({
        title: 'Success',
        description: 'Booking location updated successfully',
        variant: 'default'
      })

      return true
    } catch (error) {
      console.error('Error updating booking location:', error)
      toast({
        title: 'Error',
        description: 'Failed to update booking location',
        variant: 'destructive'
      })

      return false
    } finally {
      setIsModalLoading(false)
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

  const fetchBookingByUid = async (uid: string) => {
    try {
      const response = await bookingApi.getBookingByUid(uid)
      setRescheduleBooking(response.data)
    } catch (error) {
      console.error('Error fetching booking by UID:', error)
      setRescheduleBooking(null)
      router.back()
      toast({
        title: 'Error',
        description: 'Failed to fetch booking by UID',
        variant: 'destructive'
      })
    }
  }

  const addGuestsToBooking = async (uid: string, list: string[]) => {
    try {
      setIsModalLoading(true)
      await bookingApi.addGuests(uid, list)
      toast({
        title: 'Success',
        description: 'Guests added successfully',
        variant: 'default'
      })
      return true
    } catch (error) {
      console.error('Error adding guests:', error)
      toast({
        title: 'Error',
        description: 'Failed to add guests',
        variant: 'destructive'
      })
      return false
    } finally {
      setIsModalLoading(false)
    }
  }

  const fetchConferencing = async () => {
    try {
      setIsLoadingEvent(true)
      setIsLoadingConferencing(true)
      const response = await calcomApi.getConferencing()
      if (response?.data?.data && Array.isArray(response.data.data)) {
        const integrations = response.data.data
        const zoom = integrations.find(
          (item: IConferencingItem) => item.type === 'zoom_video'
        )
        if (zoom) {
          setConferencingOptions([
            {
              id: zoom.id,
              value: 'integrations:zoom',
              type: 'integrations:zoom',
              integration: 'zoom',
              text: 'Zoom Video',
              icon: (
                <img
                  src='https://app.cal.com/app-store/zoomvideo/icon.svg'
                  alt='Zoom'
                  className='mr-2 h-4 w-4'
                  style={{ display: 'inline' }}
                />
              )
            }
          ])
        } else {
          setConferencingOptions([])
        }
      }
    } catch (error) {
      console.error('Error fetching conferencing:', error)
      toast({
        title: 'Error',
        description: 'Failed to fetch conferencing',
        variant: 'destructive'
      })
    } finally {
      setIsLoadingEvent(false)
      setIsLoadingConferencing(false)
    }
  }

  useEffect(() => {
    const user = getUserData()
    setSanitizeUserName(sanitizeEmail(user?.email || ''))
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
        bookingsPagination,
        fetchBookings,
        isLoadingBookings,
        cancelBooking,
        requestReschedule,
        updateBookingLocation,
        fetchSingleEventBySlug,
        // Add timezone related values
        timezones,
        fetchTimezones,
        sanitizeUserName,
        rescheduleBooking,
        fetchBookingByUid,
        addGuestsToBooking,
        isModalLoading,
        conferencingOptions,
        fetchConferencing,
        isLoadingConferencing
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
