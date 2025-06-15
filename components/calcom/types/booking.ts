import { Dayjs } from 'dayjs'
import { IEventType } from './event'
import { ReactNode } from 'react'

export interface IBookingCancellationFormProps {
  bookingId?: string
  onNevermind: () => void
  onCancelEvent: (reason: string) => void // Function to handle cancellation with reason
}

export interface IBookingConfirmationFormProps {
  booking: IBooking
  selectedDate: Dayjs
  selectedSlot: Dayjs
  onBack: () => void
  onSubmit: (data: IBookingFormData) => void
  selectedTimezone?: string
}

export interface IBookingFormData {
  name: string
  email: string
  location: string
  notes: string
  guests?: string[]
}

export interface IBookingDetail {
  icon: React.ReactNode
  text: string | React.ReactNode
}

export interface IBooking {
  id: string
  user: string
  initials: string
  title: string
  details: {
    icon: ReactNode
    text: ReactNode
  }[]
  singleEvent?: IEventType
}

export interface IBookingDetailsProps {
  booking: IBooking
  className?: string
}

export interface ICalendarViewProps {
  selectedDate: Dayjs
  onDateSelect: (date: Dayjs) => void
  className?: string
  className2?: string
  disabledDates?: string[]
  onMonthChange?: (date: Dayjs) => void
  minDate?: Dayjs
}

export interface IEditLocationModalProps {
  open: boolean
  currentLocation: string
  onClose: () => void
  onSubmit: (location: string) => void
}

export interface IMeetingScheduledConfirmationProps {
  booking: IBooking
  scheduledTime: Dayjs
  onBackToBookings: () => void
  onCancelClick: () => void
  showCancellationForm: boolean
  onNevermind: () => void
  onCancelEvent: (reason: string) => void
}

export interface IRequestRescheduleModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (reason: string) => void
}

export interface ITimeSlotsProps {
  selectedDate: Dayjs
  selectedSlot: Dayjs | null
  slots?: Dayjs[]
  hourFormat: '12' | '24'
  onSlotSelect: (slot: Dayjs) => void
  onHourFormatChange: (format: '12' | '24') => void
  className?: string
  availableSlots?: Record<string, { start: string }[]>
  isLoadingSlots?: boolean
}

export interface IMetaData {
  videoCallUrl?: string
}

export interface IAttendee {
  id: number
  email: string
  name: string
  timeZone: string
  bookingId: number
  locale: string
  phoneNumber: string | null
  noShow: boolean
}

export interface IUser {
  id: number
  name: string | null
  email: string
}

export interface IAllBooking {
  id: number
  title: string
  userPrimaryEmail: string
  description: string
  customInputs: Record<string, null>
  startTime: string
  createdAt: string
  updatedAt: string
  endTime: string
  metadata: Record<string, null>
  uid: string
  responses: {
    name: string
    email: string
    notes?: string
    guests: string[]
  }
  recurringEventId: number | null
  location: string
  status: string
  paid: boolean
  //We Will to discuss this as we dont know the data which comes in this fields
  fromReschedule: null
  //We Will to discuss this as we dont know the data which comes in this fields
  rescheduled: null
  isRecorded: boolean
  //We Will to discuss this as we dont know the data which comes in this fields
  routedFromRoutingFormReponse: null
  eventType: {
    slug: string
    id: number
    title: string
    eventName: string | null
    price: number
    recurringEvent: string | null
    currency: string
    metadata: IMetaData
    disableGuests: boolean
    seatsShowAttendees: boolean
    seatsShowAvailabilityCount: boolean
    eventTypeColor: string | null
    customReplyToEmail: string | null
    allowReschedulingPastBookings: boolean
    hideOrganizerEmail: boolean
    disableCancelling: boolean
    disableRescheduling: boolean
    schedulingType: string
    length: number
    //We Will to discuss this as we dont know the data which comes in this fields
    team: null
  }
  references: {
    id: number
    type: string
    uid: string
    bookingId: number
    meetingId: string | null
    meetingPassword: string | null
    meetingUrl: string | null
    deleted: boolean | null
    externalCalendarId: string | null
    credentialId: string | null
    thirdPartyRecurringEventId: string | null
    domainWideDelegationCredentialId: string | null
    delegationCredentialId: string | null
  }[]
  //We Will to discuss this as we dont know the data which comes in this fields
  payment: string[]
  user: IUser
  attendees: IAttendee[]
  //We Will to discuss this as we dont know the data which comes in this fields
  seatsReferences: string[]
  //We Will to discuss this as we dont know the data which comes in this fields
  assignmentReason: string[]
  //We Will to discuss this as we dont know the data which comes in this fields
  rescheduler: null
}

export type TFormatBookingDateParams = {
  bookingStartTime: string
  bookingEndTime: string
  userTimeZone?: string
  language?: string
}
