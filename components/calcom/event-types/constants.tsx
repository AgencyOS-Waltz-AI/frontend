import Button from '@/components/ui/Button'
import {
  ExternalLink,
  Link as LinkIcon,
  MapPin,
  Phone,
  Users
} from 'lucide-react'
import { useCal } from '@/components/calcom/UnifiedCalProvider'
import React from 'react'
import GoogleMeetIcon from '@/components/icons/GoogleMeetIcon'
import ZoomVideoIcon from '@/components/icons/ZoomVideoIcon'
import Clock3 from '@/components/icons/Clock3'
import CalendarIcon from '@/components/icons/CalendarIcon'
import { toast } from '@/hooks/use-toast'

export const PreviewButton: React.FC<{
  slug: string
  className?: string
  userName?: string
}> = ({ slug, className, userName }) => {
  const { handlePreview } = useCal()

  const handleClick = () => {
    try {
      if (userName) {
        const url = `${window.location.origin}/cal/${userName}/${slug}`
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
    } catch (error) {
      console.error('Error accessing user data:', error)
    }

    // Fallback to original behavior if user data is not found or invalid
    handlePreview(slug)
  }

  return (
    <Button
      onClick={handleClick}
      className={
        className ||
        'flex h-9 w-9 items-center justify-center rounded-28 bg-inherit p-0.5 hover:bg-gray-200'
      }
      tooltip='Preview'
      aria-label='Preview event booking page'
    >
      <ExternalLink size={20} />
    </Button>
  )
}

export const CopyButton: React.FC<{
  slug: string
  className?: string
  userName?: string
}> = ({ slug, className, userName }) => {
  const handleCopy = async () => {
    try {
      if (userName) {
        const url = `${window.location.origin}/cal/${userName}/${slug}`
        await navigator.clipboard.writeText(url)
        toast({
          title: 'Link copied!',
          description: 'The event link has been copied to your clipboard.',
          variant: 'default'
        })
        return
      }
    } catch (error) {
      console.error('Error accessing user data:', error)
    }
  }

  return (
    <Button
      onClick={handleCopy}
      className={
        className ||
        'flex h-9 w-9 items-center justify-center rounded-28 bg-inherit p-0.5 hover:bg-gray-200'
      }
      tooltip='Copy link'
      aria-label='Copy event booking link'
    >
      <LinkIcon size={20} />
    </Button>
  )
}

// Common tab configuration used in edit page
export const TABS = [
  {
    label: 'Event Setup',
    value: 'setup',
    icon: <LinkIcon />,
    description: '15 minutes'
  },
  {
    label: 'Availability',
    value: 'availability',
    icon: <CalendarIcon />,
    description: 'Working Hours'
  },
  {
    label: 'Limits',
    value: 'limits',
    icon: <Clock3 />,
    description: 'How often you can be booked'
  }
]

// Common button styles
export const commonButtonStyles = {
  primary:
    'flex h-9 w-9 items-center justify-center rounded-28 bg-inherit p-0.5 hover:bg-gray-200',
  newEventButton:
    'flex w-full items-center !rounded-full text-base font-semibold sm:w-auto'
}

export const LOCATION_GROUPED_OPTIONS = [
  {
    group: 'In Person',
    options: [
      {
        value: 'attendeeAddress',
        type: 'attendeeInPerson',
        integration: '',
        text: 'In Person (Attendee Address)',
        icon: <MapPin className='mr-2 h-4 w-4' />
      }
    ]
  },
  {
    group: 'Others',
    options: [
      {
        value: 'attendeeDefined',
        type: 'somewhereElse',
        integration: '',
        text: 'Custom Attendee Location',
        icon: <Users className='mr-2 h-4 w-4' />
      }
    ]
  },
  {
    group: 'phone',
    options: [
      {
        value: 'phone',
        type: 'phone',
        integration: '',
        text: 'Attendee Phone Number',
        icon: <Phone className='mr-2 h-4 w-4' />
      }
    ]
  }
  // {
  //   group: "Organizer's Default App",
  //   options: [
  //     {
  //       value: 'organizersDefaultApp',
  //       type: 'organizersDefaultApp',
  //       integration: '',
  //       text: "Organizer's Default App",
  //       icon: <CalendarIcon className='mr-2 h-4 w-4' />
  //     }
  //   ]
  // }
]
