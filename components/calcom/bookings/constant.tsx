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

export const getPresetDateRanges = () => ([
  {
    label: 'Today',
    getRange: () => {
      const now = new Date();
      return {
        afterStart: new Date(now.setHours(0, 0, 0, 0)).toISOString(),
        beforeEnd: new Date(now.setHours(23, 59, 59, 999)).toISOString(),
        label: 'Today',
        preset: 'Today',
      };
    },
  },
  {
    label: 'Last 7 Days',
    getRange: () => {
      const now = new Date();
      const beforeEnd = new Date(now);
      const afterStart = new Date(now);
      afterStart.setDate(now.getDate() - 6);
      return {
        afterStart: afterStart.toISOString(),
        beforeEnd: beforeEnd.toISOString(),
        label: 'Last 7 Days',
        preset: 'Last 7 Days',
      };
    },
  },
  {
    label: 'Last 30 Days',
    getRange: () => {
      const now = new Date();
      const beforeEnd = new Date(now);
      const afterStart = new Date(now);
      afterStart.setDate(now.getDate() - 29);
      return {
        afterStart: afterStart.toISOString(),
        beforeEnd: beforeEnd.toISOString(),
        label: 'Last 30 Days',
        preset: 'Last 30 Days',
      };
    },
  },
  {
    label: 'Month To Date',
    getRange: () => {
      const now = new Date();
      return {
        afterStart: new Date(now.getFullYear(), now.getMonth(), 1).toISOString(),
        beforeEnd: now.toISOString(),
        label: 'Month To Date',
        preset: 'Month To Date',
      };
    },
  },
  {
    label: 'Year To Date',
    getRange: () => {
      const now = new Date();
      return {
        afterStart: new Date(now.getFullYear(), 0, 1).toISOString(),
        beforeEnd: now.toISOString(),
        label: 'Year To Date',
        preset: 'Year To Date',
      };
    },
  },
  {
    label: 'Custom Range',
    getRange: () => ({
      afterStart: '',
      beforeEnd: '',
      label: 'Custom Range',
      preset: 'Custom Range',
    }),
  },
]);