'use client'

import Button from '@/components/ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger
} from '@/components/ui/select'
import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip'
import dayjs, { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import {
  X as LucideX,
  MapPin,
  RefreshCw,
  Send,
  SlidersHorizontal,
  UserPlus
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useCal } from '../UnifiedCalProvider'
import {
  IAllBooking,
  IApiBookingResponse,
  IAttendee,
  IBookingMetadata,
  ITransformedAttendee,
  IUser,
  TFormatBookingDateParams
} from '../types/booking'
import { BookingListSkeleton } from '../ui/loading'
import Pagination from '../ui/pagination'
import AddGuestsModal from './AddGuestsModal'
import EditLocationModal from './EditLocationModal'
import RequestRescheduleModal from './RequestRescheduleModal'
import { FILTERS, NoBookings, TAB_STATUS_MAP, TABS } from './constant'
import ZoomVideoIcon from '@/components/icons/ZoomVideoIcon'

// Add this function to transform the booking data
const transformBookingData = (booking: IAllBooking) => {
  const apiBooking: IApiBookingResponse = {
    id: booking.id,
    title: booking.title,
    description: booking.description,
    start: booking.start,
    end: booking.end,
    status: booking.status,
    hosts: [
      {
        id: booking.user?.id,
        name: booking.user?.name || '',
        email: booking.user?.email,
        username: '',
        timeZone: 'UTC' // Default timezone since it's not available in IUser
      }
    ],
    attendees: booking.attendees.map((attendee: IAttendee) => ({
      name: attendee.name,
      email: attendee.email,
      timeZone: attendee.timeZone,
      language: attendee.locale,
      absent: attendee.noShow
    })),
    metadata: booking.metadata as IBookingMetadata,
    location: booking.location,
    meetingUrl: booking.location,
    uid: booking.uid,
    eventType: booking.eventType
  }

  return {
    id: Number(apiBooking.id),
    title: apiBooking.title,
    description: apiBooking.description,
    startTime: apiBooking.start,
    endTime: apiBooking.end,
    status: apiBooking.status,
    attendees:
      apiBooking.attendees?.map(
        (attendee): ITransformedAttendee => ({
          name: attendee.name,
          email: attendee.email
        })
      ) || [],
    user: apiBooking.hosts?.[0]
      ? {
          id: apiBooking.hosts[0].id,
          name: apiBooking.hosts[0].name,
          email: apiBooking.hosts[0].email,
          timeZone: apiBooking.hosts[0].timeZone
        }
      : {
          id: 0,
          name: '',
          email: '',
          timeZone: ''
        },
    links: [
      {
        type: apiBooking.location?.includes('Google Meet')
          ? 'Google Meet'
          : apiBooking.location?.includes('zoom.us')
            ? 'Join Zoom Video'
            : 'In Person',
        url: apiBooking.meetingUrl || apiBooking.location || ''
      }
    ],
    uid: apiBooking.uid,
    eventType: apiBooking.eventType,
    location: apiBooking.location,
    rescheduledFromUid: booking.rescheduledFromUid || null,
    rescheduledByEmail: booking.rescheduledByEmail || null
  }
}

if (!dayjs.prototype.tz) {
  dayjs.extend(utc)
  dayjs.extend(timezone)
}

export function formatBookingDate({
  bookingStartTime,
  bookingEndTime,
  userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone,
  language = 'en'
}: TFormatBookingDateParams): string {
  const isUpcoming = new Date(bookingEndTime) >= new Date()

  const bookingYear = dayjs(bookingStartTime).year()
  const currentYear = dayjs().year()
  const isDifferentYear = bookingYear !== currentYear

  const format = isUpcoming
    ? isDifferentYear
      ? 'ddd, D MMM YYYY'
      : 'ddd, D MMM'
    : 'D MMMM YYYY'

  return dayjs(bookingStartTime)
    .tz(userTimeZone)
    .locale(language)
    .format(format)
}

export const formatTime = (
  date: string | Date | Dayjs,
  timeFormat?: number | null,
  timeZone?: string | null
) => {
  return timeZone
    ? dayjs(date)
        .tz(timeZone)
        .format(timeFormat === 12 ? 'h:mma' : 'HH:mm')
    : dayjs(date).format(timeFormat === 12 ? 'h:mma' : 'HH:mm')
}

export function renderAttendeeNames(
  attendees: ITransformedAttendee[],
  userData: IUser
) {
  // Get current user email from localStorage
  const storedUserEmail = (() => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}')
      return userData?.userInfo?.session?.user?.email || ''
    } catch {
      return ''
    }
  })()

  const currentUserEmail = userData.email || ''

  const output: React.ReactNode[] = []

  const renderTooltip = (
    key: string | number,
    label: string,
    value: string
  ) => (
    <Tooltip key={key} delayDuration={0}>
      <TooltipTrigger asChild>
        <span className='cursor-pointer'>{label}</span>
      </TooltipTrigger>
      <TooltipContent
        side='top'
        align='center'
        sideOffset={5}
        className='z-50 max-w-xs overflow-hidden break-words rounded-md bg-[#1C1C1C] px-3 py-1.5 text-sm text-white shadow-md'
      >
        {value}
        <TooltipArrow className='fill-[#1C1C1C]' />
      </TooltipContent>
    </Tooltip>
  )

  // Show "You" if emails match
  const showYou = storedUserEmail && storedUserEmail === currentUserEmail
  if (showYou) {
    output.push(renderTooltip('you', 'You and', currentUserEmail))
  }

  // Number of attendees to show (excluding "You")
  const visibleCount = 2

  // Filter out current user from attendees to avoid duplicate if "You" is shown
  const filteredAttendees = showYou
    ? attendees.filter(a => a.email !== currentUserEmail)
    : attendees

  // Visible attendees
  const visible = filteredAttendees.slice(0, visibleCount)
  // Hidden attendees
  const hidden = filteredAttendees.slice(visibleCount)

  visible.forEach((a, i) => {
    // Add comma if not first visible or if "You" exists
    const prefix = i === 0 && !showYou ? '' : ', '
    output.push(
      <span key={`visible-${a.email}`}>
        {prefix}
        {renderTooltip(a.email, a.name || a.email, a.email)}
      </span>
    )
  })

  if (hidden.length > 0) {
    const hiddenList = hidden.map(h => `${h.name} (${h.email})`).join(', ')
    // Add comma before ellipsis
    output.push(
      <span key='ellipsis'>
        , {renderTooltip('ellipsis', '...', hiddenList)}
      </span>
    )
  }

  return <TooltipProvider>{output}</TooltipProvider>
}

export default function CalBookingsPage() {
  const [activeTab, setActiveTab] = useState<string>('Upcoming')
  const [showFilters, setShowFilters] = useState<boolean>(false)
  const [showEdit, setShowEdit] = useState<number | null>(null)
  const [showPerPage, setShowPerPage] = useState<number>(10)
  const [page, setPage] = useState<number>(1)
  const [selectedValues, setSelectedValues] = useState<number | null>(null)

  // Modal state
  const [showRescheduleModal, setShowRescheduleModal] = useState<{
    open: boolean
    uid: string
  }>({
    open: false,
    uid: ''
  })
  const [showLocationModal, setShowLocationModal] = useState<boolean>(false)
  const [editLocationState, setEditLocationState] = useState<{
    uid: string
    location: string
  } | null>(null)

  const [showGuestsModal, setShowGuestsModal] = useState<boolean>(false)
  const [guestsBookingUid, setGuestsBookingUid] = useState<string | null>(null)

  const router = useRouter()
  const filterBtnRef = useRef<HTMLButtonElement>(null)
  const filterDropdownRef = useRef<HTMLDivElement>(null)
  const editDropdownRef = useRef<HTMLDivElement>(null)
  const {
    bookings,
    bookingsPagination,
    isLoadingBookings,
    fetchBookings,
    cancelBooking,
    requestReschedule,
    updateBookingLocation,
    sanitizeUserName,
    addGuestsToBooking,
    fetchConferencing
  } = useCal()

  const transformedBookings = bookings.map(transformBookingData)

  const handleSelectAction = useCallback(
    (value: string, b: (typeof transformedBookings)[number]) => {
      setSelectedValues(b.id)
      switch (value) {
        case 'reschedule':
          router.push(
            `/cal/${sanitizeUserName}/${b.eventType?.slug}?bookingId=${b.uid}`
          )
          break
        case 'request-reschedule':
          setShowRescheduleModal({ open: true, uid: b.uid || '' })
          setShowEdit(null)
          break
        case 'edit-location':
          setEditLocationState({ uid: b.uid || '', location: b.location || '' })
          setShowLocationModal(true)
          setShowEdit(null)
          break
        case 'add-guests':
          setGuestsBookingUid(b.uid || '')
          setShowGuestsModal(true)
          setShowEdit(null)
          break
        default:
          break
      }
    },
    [
      router,
      sanitizeUserName,
      setShowEdit,
      setShowLocationModal,
      setEditLocationState,
      setGuestsBookingUid,
      setShowGuestsModal
    ]
  )

  const handleBookingClick = (uid: string) => {
    router.push(`/cal/bookings/${uid}`)
  }

  // Pagination handlers
  const handlePerPageChange = useCallback((count: number) => {
    setShowPerPage(count)
    setPage(1)
  }, [])

  const handleEditLocationSubmit = async (
    newLocation: string,
    credentialId?: number | null
  ) => {
    if (editLocationState) {
      return await updateBookingLocation(
        editLocationState.uid,
        newLocation,
        credentialId
      )
    }
    return false
  }

  const handleAddGuestsSubmit = async (
    newGuests: string[]
  ): Promise<boolean> => {
    if (guestsBookingUid) {
      const result = await addGuestsToBooking(guestsBookingUid, newGuests)
      if (result) {
        setShowGuestsModal(false)
        setGuestsBookingUid(null)
        const skip = (page - 1) * showPerPage
        fetchBookings(TAB_STATUS_MAP[activeTab], showPerPage, skip)
      }
      return !!result
    }
    return false
  }

  const handleRescheduleSubmit = async (reason: string) => {
    if (showRescheduleModal.uid) {
      const result = await requestReschedule(showRescheduleModal.uid, reason)
      if (result) {
        setShowRescheduleModal({ open: false, uid: '' })
      }
    }
  }

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node
      // Filter dropdown
      if (
        showFilters &&
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(target) &&
        filterBtnRef.current &&
        !filterBtnRef.current.contains(target)
      ) {
        setShowFilters(false)
      }
      // Edit dropdown
      if (
        showEdit !== null &&
        editDropdownRef.current &&
        !editDropdownRef.current.contains(target)
      ) {
        setShowEdit(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [showFilters, showEdit])

  // Fetch bookings when tab, page, or perPage changes
  useEffect(() => {
    const skip = (page - 1) * showPerPage
    fetchBookings(TAB_STATUS_MAP[activeTab], showPerPage, skip).then(() => {
      fetchConferencing()
    })
  }, [activeTab, page, showPerPage])

  // Reset to first page if activeTab or showPerPage changes
  useEffect(() => {
    setPage(1)
  }, [activeTab, showPerPage])

  // Sync local page state with provider's currentPage
  useEffect(() => {
    if (
      bookingsPagination?.currentPage &&
      bookingsPagination.currentPage !== page
    ) {
      setPage(bookingsPagination.currentPage)
    }
  }, [bookingsPagination?.currentPage])

  return (
    <div className='mx-auto max-h-[calc(100vh-68px)] w-full p-3 md:p-6'>
      <h1 className='mb-1 text-xl font-bold md:text-2xl'>Bookings</h1>
      <p className='mb-4 text-xs text-gray-500 md:mb-6 md:text-sm'>
        See upcoming and past events booked through your event type links.
      </p>

      {/* Tabs */}
      <div className='mb-3 flex w-fit rounded-xl bg-[#F4F5F6] md:mb-4'>
        {TABS.map(tab => (
          <Button
            key={tab}
            className={`rounded-lg px-3 py-[6px] text-sm font-medium md:px-4 md:py-[7px] md:text-base ${activeTab === tab ? 'text-primary border border-[#D3D6DA] bg-white' : 'bg-[#F4F5F6] text-gray-500'}`}
            onClick={() => setActiveTab(tab)}
            type='button'
          >
            {tab}
          </Button>
        ))}
      </div>

      {/* Filters */}
      <div className='relative mb-3 flex items-center gap-2 md:mb-4'>
        <Button
          variant={'clear'}
          ref={filterBtnRef}
          className='flex items-center gap-2 rounded-md px-2 py-2 pl-1 text-sm text-gray-700 hover:bg-gray-200 md:px-3 md:text-base'
          onClick={() => {
            setShowFilters(v => !v)
            setShowEdit(null)
          }}
          type='button'
        >
          <SlidersHorizontal className='h-4 w-4' /> Filters
        </Button>
        {showFilters && (
          <div
            ref={filterDropdownRef}
            className='absolute left-0 z-10 mt-2 w-56 rounded-lg bg-white p-4 shadow-lg'
            style={{ top: '100%' }}
          >
            <input
              className='mb-2 w-full rounded border px-2 py-1 text-sm'
              placeholder='Placeholder'
            />
            <ul>
              {FILTERS.map(f => (
                <li
                  key={f}
                  className='cursor-pointer rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-100'
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Booking List */}
      <div className='overflow-hidden rounded-2xl border border-gray-200 bg-gray-50'>
        <div className='border-b border-[#E3E5E8] px-3 py-2 text-xs font-semibold text-[#F9FAFA] md:px-6'>
          NEXT
        </div>
        {isLoadingBookings ? (
          <BookingListSkeleton count={2} />
        ) : transformedBookings.length === 0 ? (
          <NoBookings tab={activeTab} />
        ) : (
          transformedBookings.map(b => (
            <div
              key={b.id}
              className={`relative flex flex-col justify-between border-t bg-white p-3 last:rounded-b-[inherit] md:p-4 lg:flex-row lg:items-start ${transformedBookings.length > 1 && '[&:last-child_.dropdown]:bottom-12'}`}
            >
              <div
                className='mb-3 flex flex-1 cursor-pointer flex-col gap-3 lg:mb-0 lg:flex-row lg:items-start lg:gap-6'
                onClick={() => handleBookingClick(b.uid || '')}
              >
                {/* Date and Time Section */}
                <div className='flex flex-col justify-between md:flex-row md:items-center lg:min-w-[140px] lg:flex-col lg:items-start'>
                  <div className='flex-1'>
                    <div className='text-sm font-semibold text-gray-800 md:text-base'>
                      {formatBookingDate({
                        bookingStartTime: b.startTime,
                        bookingEndTime: b.endTime,
                        language: 'en'
                      })}
                    </div>
                    <div className='text-xs text-[#5C6167] md:text-sm'>
                      {formatTime(
                        b.startTime,
                        12,
                        Intl.DateTimeFormat().resolvedOptions().timeZone
                      )}{' '}
                      -{' '}
                      {formatTime(
                        b.endTime,
                        12,
                        Intl.DateTimeFormat().resolvedOptions().timeZone
                      )}
                    </div>
                    <div className='min-h-[24px]'>
                      {b.links[0]?.type === 'Join Zoom Video' && (
                        <a
                          href={b.links[0].url}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='mb-1 flex items-center gap-1 font-normal text-[#2563EB] hover:underline'
                        >
                          <ZoomVideoIcon
                            className='mr-1 h-4 w-4 rounded-full'
                            style={{ display: 'inline' }}
                          />
                          <span className='text-sm'>{b.links[0].type}</span>
                        </a>
                      )}
                      <div className='mt-6'>
                        {b.rescheduledFromUid && activeTab === 'Upcoming' && (
                          <TooltipProvider>
                            <Tooltip delayDuration={0}>
                              <TooltipTrigger asChild>
                                <span
                                  className='absolute right-3 top-3 z-10 mb-0 inline-block cursor-pointer rounded bg-[#fff4e5] px-2 py-1 text-xs font-semibold text-[#732e15] lg:static lg:right-auto lg:top-auto lg:mb-2'
                                  style={{
                                    boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
                                  }}
                                >
                                  Rescheduled
                                </span>
                              </TooltipTrigger>
                              {b.rescheduledByEmail && (
                                <TooltipContent
                                  side='top'
                                  align='center'
                                  sideOffset={5}
                                  className='z-50 max-w-xs overflow-hidden break-words rounded-md bg-[#1C1C1C] px-3 py-1.5 text-sm text-white shadow-md'
                                >
                                  Rescheduled by {b.rescheduledByEmail}
                                  <TooltipArrow className='fill-[#1C1C1C]' />
                                </TooltipContent>
                              )}
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Meeting Links */}
                  {/* <div className='mt-2 flex flex-col gap-1 md:ml-4 md:mt-0 lg:ml-0 lg:mt-2'>
                    {[
                      {
                        type: 'Google Meet',
                        url: '#',
                        icon: (
                          <GoogleMeetIcon className='mr-1 inline h-3 w-3 md:h-4 md:w-4' />
                        )
                      },
                      {
                        type: 'Zoom',
                        url: '#',
                        icon: (
                          <ZoomVideoIcon className='mr-1 inline h-3 w-3 md:h-4 md:w-4' />
                        )
                      }
                    ].map(link => (
                      <a
                        key={link.type}
                        href={link.url}
                        className='flex items-center gap-1 whitespace-nowrap text-xs text-orange-600 hover:underline md:text-sm'
                      >
                        {link.icon}Join {link.type}
                      </a>
                    ))}
                  </div> */}
                </div>

                {/* Event Details Section */}
                <div className='min-w-0 flex-1'>
                  <div
                    className={`text-sm font-semibold text-gray-900 md:text-base ${b.status === 'cancelled' ? 'line-through' : ''}`}
                  >
                    {b.title}
                  </div>
                  {b.description && (
                    <div
                      className='max-w-full truncate text-xs text-[#1D2126] md:text-sm'
                      title={b.description}
                    >
                      &quot;{b.description}&quot;
                    </div>
                  )}
                  <div className='text-xs font-medium text-[#1D2126] md:text-sm'>
                    {renderAttendeeNames(b.attendees, b.user)}
                  </div>

                  {activeTab === 'Unconfirmed' && (
                    <div className='mt-1 text-xs font-medium text-orange-500'>
                      Unconfirmed booking
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {activeTab !== 'Canceled' && (
                <div className='flex w-full flex-row items-center gap-2 lg:w-auto lg:flex-shrink-0'>
                  <Button
                    onClick={() => cancelBooking(b.uid || '')}
                    variant={'clear'}
                    className='flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-3 py-[6px] text-xs text-gray-700 hover:bg-gray-100 md:px-4 md:py-[7px] md:text-sm lg:flex-none'
                  >
                    <LucideX className='h-3 w-3 md:h-4 md:w-4' />
                    <span className='hidden sm:inline'>Cancel Event</span>
                    <span className='sm:hidden'>Cancel</span>
                  </Button>
                  <div className='flex-1 lg:flex-none'>
                    <Select
                      key={b.id}
                      value={selectedValues?.toString() || ''}
                      onValueChange={value => handleSelectAction(value, b)}
                    >
                      <SelectTrigger className='focus:ring-none focus: flex h-9 w-full items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#B7BCC2] px-3 py-[6px] text-xs text-gray-700 ring-transparent hover:bg-gray-100 focus:ring-0 md:px-4 md:py-[7px] md:text-sm lg:w-auto'>
                        <Button variant={'clear'} type='button'>
                          Edit
                        </Button>
                      </SelectTrigger>
                      <SelectContent className='w-48 border-none'>
                        {activeTab !== 'Past' && (
                          <>
                            <SelectItem
                              value='reschedule'
                              className='cursor-pointer pl-4 focus:bg-gray-100'
                            >
                              <span className='flex items-center gap-2'>
                                <RefreshCw className='h-4 w-4' /> Reschedule
                                booking
                              </span>
                            </SelectItem>

                            <SelectItem
                              value='request-reschedule'
                              className='cursor-pointer pl-4 focus:bg-gray-100'
                            >
                              <span className='flex items-center gap-2'>
                                <Send className='h-4 w-4' /> Request reschedule
                              </span>
                            </SelectItem>
                          </>
                        )}

                        <SelectItem
                          value='edit-location'
                          className='cursor-pointer pl-4 focus:bg-gray-100'
                        >
                          <span className='flex items-center gap-2'>
                            <MapPin className='h-4 w-4' /> Edit location
                          </span>
                        </SelectItem>

                        <SelectItem
                          value='add-guests'
                          className='cursor-pointer pl-4 focus:bg-gray-100'
                        >
                          <span className='flex items-center gap-2'>
                            <UserPlus className='h-4 w-4' /> Add guests
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Modals */}
      <RequestRescheduleModal
        open={showRescheduleModal.open}
        onClose={() => setShowRescheduleModal({ open: false, uid: '' })}
        onSubmit={handleRescheduleSubmit}
      />
      <EditLocationModal
        open={showLocationModal}
        currentLocation={editLocationState?.location || ''}
        onClose={() => {
          setShowLocationModal(false)
          setEditLocationState(null)
        }}
        onSubmit={handleEditLocationSubmit}
      />
      <AddGuestsModal
        open={showGuestsModal}
        onClose={() => {
          setShowGuestsModal(false)
          setGuestsBookingUid(null)
        }}
        onSubmit={handleAddGuestsSubmit}
      />

      {/* Pagination */}
      <div className='mt-4'>
        <Pagination
          totalItems={bookingsPagination?.totalItems || 0}
          itemsPerPage={bookingsPagination?.itemsPerPage || showPerPage}
          currentPage={bookingsPagination?.currentPage || 1}
          onPageChange={setPage}
          onPerPageChange={handlePerPageChange}
        />
      </div>
    </div>
  )
}
