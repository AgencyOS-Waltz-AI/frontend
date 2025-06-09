'use client'

import { useState, useRef, useEffect } from 'react'
import {
  SlidersHorizontal,
  ChevronDown,
  UserPlus,
  Users,
  MapPin,
  RefreshCw,
  Send,
  X as LucideX
} from 'lucide-react'
import Button from '@/components/ui/Button'
import SadIcon from '@/components/icons/SadIcon'
import Pagination from '../ui/pagination'
import { useRouter } from 'next/navigation'
import RequestRescheduleModal from './RequestRescheduleModal'
import EditLocationModal from './EditLocationModal'
import GoogleMeetIcon from '@/components/icons/GoogleMeetIcon'
import ZoomVideoIcon from '@/components/icons/ZoomVideoIcon'

const TABS = ['Upcoming', 'Unconfirmed', 'Past', 'Canceled']
const FILTERS = [
  'Event type',
  'Team',
  'Member',
  'Attendees Name',
  'Attendee Email',
  'Date Range'
]

const DUMMY_BOOKINGS = [
  {
    id: 1,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 7,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 8,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 9,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 10,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 11,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 12,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 13,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 14,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 15,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 16,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 17,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 18,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 19,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 20,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 21,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 22,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 23,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 24,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 25,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 26,
    date: 'Thu, 22 May',
    time: '11:30am - 12:00pm',
    title: '30 Min Meetings between John Doe and Jane Doe',
    attendees: 'You and Jane Doe',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 2,
    date: 'Fri, 23 May',
    time: '2:00pm - 2:30pm',
    title: '30 Min Meeting with Alice Smith',
    attendees: 'You and Alice Smith',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 3,
    date: 'Sat, 24 May',
    time: '10:00am - 10:30am',
    title: '30 Min Meeting with Bob Lee',
    attendees: 'You and Bob Lee',
    links: [
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Upcoming'
  },
  {
    id: 4,
    date: 'Sun, 25 May',
    time: '1:00pm - 1:30pm',
    title: '30 Min Meeting with Carol Danvers',
    attendees: 'You and Carol Danvers',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      },
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Unconfirmed'
  },
  {
    id: 5,
    date: 'Mon, 26 May',
    time: '3:00pm - 3:30pm',
    title: '30 Min Meeting with David Kim',
    attendees: 'You and David Kim',
    links: [
      {
        type: 'Zoom',
        url: '#',
        icon: <ZoomVideoIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Unconfirmed'
  },
  {
    id: 6,
    date: 'Tue, 27 May',
    time: '4:00pm - 4:30pm',
    title: '30 Min Meeting with Eva Green',
    attendees: 'You and Eva Green',
    links: [
      {
        type: 'Google Meet',
        url: '#',
        icon: <GoogleMeetIcon className='mr-1 inline h-4 w-4' />
      }
    ],
    status: 'Unconfirmed'
  }
]

// NoBookings component for empty states
function NoBookings({ tab }: { tab: string }) {
  let title = ''
  let description = ''
  const icon = <SadIcon />
  switch (tab) {
    case 'Upcoming':
      title = 'No upcoming bookings'
      description =
        'You have no upcoming bookings. Your upcoming bookings will show up here.'
      break
    case 'Unconfirmed':
      title = 'No unconfirmed bookings'
      description =
        'You have no unconfirmed bookings. Your unconfirmed bookings will show up here.'
      break
    case 'Past':
      title = 'No past bookings'
      description =
        'You have no past bookings. Your past bookings will show up here.'
      break
    case 'Canceled':
      title = 'No canceled bookings'
      description =
        'You have no canceled bookings. Your canceled bookings will show up here.'
      break
    default:
      title = 'No bookings'
      description = 'No bookings to display.'
  }
  return (
    <div className='flex flex-col items-center justify-center py-16'>
      <div className='mb-6'>{icon}</div>
      <div className='mb-2 text-lg font-semibold text-gray-700'>{title}</div>
      <div className='max-w-xs text-center text-gray-400'>{description}</div>
    </div>
  )
}

export default function CalBookingsPage() {
  const [activeTab, setActiveTab] = useState('Upcoming')
  const [showFilters, setShowFilters] = useState(false)
  const [showEdit, setShowEdit] = useState<number | null>(null)
  const [showPerPage, setShowPerPage] = useState(10)
  const [page, setPage] = useState(1)

  // Modal state
  const [showRescheduleModal, setShowRescheduleModal] = useState(false)
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [currentLocation, setCurrentLocation] = useState('')

  const router = useRouter()
  const filterBtnRef = useRef<HTMLButtonElement>(null)
  const filterDropdownRef = useRef<HTMLDivElement>(null)
  const editDropdownRef = useRef<HTMLDivElement>(null)
  const [bookingsData, setBookingsData] = useState(DUMMY_BOOKINGS)

  const handleCancelEvent = (id: number) => {
    setBookingsData(prev => {
      const updatedBookings = prev.filter(b => b.id !== id)
      return updatedBookings
    })
  }

  const handleRequestReschedule = (reason: string) => {
    // TODO: handle request reschedule logic
    console.log('Request reschedule reason:', reason)
  }
  const handleEditLocation = (location: string) => {
    // TODO: handle edit location logic
    setCurrentLocation(location)
    console.log('Edit location to:', location)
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

  useEffect(() => {
    // Filter bookings based on the active tab
    const filteredBookings = bookingsData.filter(b => {
      if (activeTab === 'Upcoming') return b.status === 'Upcoming'
      if (activeTab === 'Unconfirmed') return b.status === 'Unconfirmed'
      return false
    })

    const totalPages = Math.ceil(filteredBookings.length / showPerPage)

    // If current page is greater than total pages, go to previous page
    if (page > totalPages && page !== 1) {
      setPage(prev => Math.max(1, prev - 1))
    }
  }, [bookingsData, activeTab, page, showPerPage])

  return (
    <div className='mx-auto max-h-[calc(100vh-68px)] w-full p-6'>
      <h1 className='mb-1 text-2xl font-bold'>Bookings</h1>
      <p className='mb-6 text-sm text-gray-500'>
        See upcoming and past events booked through your event type links.
      </p>
      {/* Tabs */}
      <div className='mb-4 flex w-fit rounded-xl bg-[#F4F5F6]'>
        {TABS.map(tab => (
          <Button
            key={tab}
            className={`rounded-lg px-4 py-[7px] text-base font-medium ${activeTab === tab ? 'text-primary border border-[#D3D6DA] bg-white' : 'bg-[#F4F5F6] text-gray-500'}`}
            onClick={() => setActiveTab(tab)}
            type='button'
          >
            {tab}
          </Button>
        ))}
      </div>
      {/* Filters */}
      <div className='relative mb-4 flex items-center gap-2'>
        <Button
          variant={'clear'}
          ref={filterBtnRef}
          className='flex items-center gap-2 rounded-md px-3 py-2 pl-1 text-gray-700 hover:bg-gray-200'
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
      <div className='rounded-2xl border border-gray-200 bg-gray-50'>
        <div className='border-b border-[#E3E5E8] px-6 py-2 text-xs font-semibold text-[#F9FAFA]'>
          NEXT
        </div>
        {(() => {
          const bookings = bookingsData.filter(b => {
            if (activeTab === 'Upcoming') return b.status === 'Upcoming'
            if (activeTab === 'Unconfirmed') return b.status === 'Unconfirmed'
            return false
          })
          // Pagination logic
          const paginatedBookings = bookings.slice(
            (page - 1) * showPerPage,
            page * showPerPage
          )
          if (paginatedBookings.length === 0) {
            return <NoBookings tab={activeTab} />
          }
          return paginatedBookings.map(b => (
            <div
              key={b.id}
              className={`flex items-start justify-between border-t bg-white p-4 last:rounded-b-[inherit] ${paginatedBookings.length > 1 && '[&:last-child_.dropdown]:bottom-12'}`}
            >
              <div className='flex flex-1 items-start gap-6'>
                <div className='min-w-[120px]'>
                  <div className='font-semibold text-gray-800'>{b.date}</div>
                  <div className='text-sm text-[#5C6167]'>{b.time}</div>
                  <div className='mt-2 flex flex-col gap-1'>
                    {b.links.map(link => (
                      <a
                        key={link.type}
                        href={link.url}
                        className='flex items-center gap-1 text-sm text-orange-600 hover:underline'
                      >
                        {link.icon}Join {link.type}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <div className='font-semibold text-gray-900'>{b.title}</div>
                  <div className='text-sm font-medium text-[#1D2126]'>
                    {b.attendees}
                  </div>
                  {activeTab === 'Unconfirmed' && (
                    <div className='mt-1 text-xs font-medium text-orange-500'>
                      Unconfirmed booking
                    </div>
                  )}
                </div>
              </div>
              <div className='flex items-center gap-2'>
                <Button
                  onClick={() => handleCancelEvent(b.id)}
                  variant={'clear'}
                  className='flex items-center gap-1 rounded-full border px-4 py-[7px] text-gray-700 hover:bg-gray-100'
                >
                  <LucideX className='h-4 w-4' /> Cancel Event
                </Button>
                <div className='relative'>
                  <Button
                    variant={'clear'}
                    className='flex items-center gap-1 rounded-full border px-4 py-[7px] text-gray-700 hover:bg-gray-100'
                    onClick={() => {
                      setShowEdit(b.id === showEdit ? null : b.id)
                      setShowFilters(false)
                    }}
                    type='button'
                  >
                    Edit <ChevronDown className='h-4 w-4' />
                  </Button>
                  {showEdit === b.id && (
                    <div
                      ref={editDropdownRef}
                      className={`dropdown absolute right-0 z-20 mt-2 w-48 rounded-lg bg-white shadow-lg`}
                    >
                      <ul className='py-2 text-sm text-gray-700'>
                        <li
                          className='flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100'
                          onClick={() => router.push(`/cal/bookings/${b.id}`)}
                        >
                          <RefreshCw className='h-4 w-4' /> Reschedule booking
                        </li>
                        <li
                          className='flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100'
                          onClick={() => {
                            setShowRescheduleModal(true)
                            setShowEdit(null)
                          }}
                        >
                          <Send className='h-4 w-4' /> Request reschedule
                        </li>
                        <li
                          className='flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100'
                          onClick={() => {
                            setCurrentLocation(b.links[0]?.type || '')
                            setShowLocationModal(true)
                            setShowEdit(null)
                          }}
                        >
                          <MapPin className='h-4 w-4' /> Edit location
                        </li>
                        <li className='flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100'>
                          <UserPlus className='h-4 w-4' /> Add guests
                        </li>
                        <li className='flex cursor-pointer items-center gap-2 px-4 py-2 hover:bg-gray-100'>
                          <Users className='h-4 w-4' /> Reassign
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        })()}
      </div>
      {/* Modals */}
      <RequestRescheduleModal
        open={showRescheduleModal}
        onClose={() => setShowRescheduleModal(false)}
        onSubmit={handleRequestReschedule}
      />
      <EditLocationModal
        open={showLocationModal}
        currentLocation={currentLocation}
        onClose={() => setShowLocationModal(false)}
        onSubmit={handleEditLocation}
      />
      {/* Pagination */}
      <Pagination
        totalItems={
          bookingsData.filter(b => {
            if (activeTab === 'Upcoming') return b.status === 'Upcoming'
            if (activeTab === 'Unconfirmed') return b.status === 'Unconfirmed'
            return false
          }).length
        }
        itemsPerPage={showPerPage}
        currentPage={page}
        onPageChange={setPage}
        onPerPageChange={setShowPerPage}
      />
    </div>
  )
}
