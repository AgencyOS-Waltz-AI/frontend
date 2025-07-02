import GoogleMeetIcon from '@/components/icons/GoogleMeetIcon'
import SadIcon from '@/components/icons/SadIcon'
import ZoomVideoIcon from '@/components/icons/ZoomVideoIcon'

export const TABS = ['Upcoming', 'Unconfirmed', 'Past', 'Canceled']

export const FILTERS = [
  'Event type',
  'Team',
  'Member',
  'Attendees Name',
  'Attendee Email',
  'Date Range'
]

export const LOCATIONS = [
  {
    value: 'google-meet',
    label: 'Google Meet',
    icon: <GoogleMeetIcon className='mr-2 inline h-5 w-5' />
  },
  {
    value: 'zoom',
    label: 'Zoom',
    icon: <ZoomVideoIcon className='mr-2 inline h-5 w-5' />
  }
]

export function NoBookings({ tab }: { tab: string }) {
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
    <div className='flex flex-col items-center justify-center bg-white py-16'>
      <div className='mb-6'>{icon}</div>
      <div className='mb-2 text-lg font-semibold text-gray-700'>{title}</div>
      <div className='max-w-xs text-center text-gray-400'>{description}</div>
    </div>
  )
}

export const TAB_STATUS_MAP: Record<string, string> = {
  Upcoming: 'upcoming',
  Unconfirmed: 'unconfirmed',
  Past: 'past',
  Canceled: 'cancelled'
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
