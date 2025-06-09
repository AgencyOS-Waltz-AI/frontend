export interface ILocationOption {
  type: string
  integration: string
  value: string
  address?: string
  customLocation?: string
}

export interface IBookingFieldSource {
  id: string
  type: string
  label: string
}

export interface IBookingFieldView {
  label: string
  id: string
}

export interface IBookingFieldOptionsInput {
  type: string
  required: boolean
  placeholder: string
}

export interface IBookingField {
  name: string
  type: string
  defaultLabel: string
  defaultPlaceholder?: string
  required: boolean
  hidden?: boolean
  editable: 'system' | 'system-but-optional'
  sources: IBookingFieldSource[]
  views?: IBookingFieldView[]
  getOptionsAt?: string
  optionsInputs?: {
    attendeeInPerson?: IBookingFieldOptionsInput
    somewhereElse?: IBookingFieldOptionsInput
    phone?: IBookingFieldOptionsInput
  }
  hideWhenJustOneOption?: boolean
}

export type BookingLimitType = 'PER_DAY' | 'PER_WEEK' | 'PER_MONTH' | 'PER_YEAR'

export interface IBookingLimits {
  PER_DAY?: number
  PER_WEEK?: number
  PER_MONTH?: number
  PER_YEAR?: number
}

export type DurationLimitType =
  | 'PER_DAY'
  | 'PER_WEEK'
  | 'PER_MONTH'
  | 'PER_YEAR'

export interface IDurationLimits {
  PER_DAY?: number
  PER_WEEK?: number
  PER_MONTH?: number
  PER_YEAR?: number
}

export type PeriodType = 'UNLIMITED' | 'ROLLING' | 'ROLLING_WINDOW' | 'RANGE'

export interface ILimitFreqItem {
  type: BookingLimitType
  value: string
}

export interface IDurationLimitItem {
  type: DurationLimitType
  value: string
}

export interface IEventType {
  id: number
  title: string
  description: string | null
  slug: string
  length: number
  hidden: boolean
  // Add other fields as needed
  teamId: number | null
  schedulingType: string | null
  userId: number | null
  metadata: Record<string, unknown> | null
  interfaceLanguage: string | null
  requiresConfirmation: boolean
  canSendCalVideoTranscriptionEmails: boolean
  requiresConfirmationForFreeEmail: boolean
  requiresConfirmationWillBlockSlot: boolean
  autoTranslateDescriptionEnabled: boolean
  position: number
  offsetStart: number
  profileId: number | null
  eventName: string | null
  parentId: number | null
  timeZone: string | null
  periodType: PeriodType
  periodStartDate: string | null
  periodEndDate: string | null
  periodDays: number | null
  periodCountCalendarDays: boolean
  lockTimeZoneToggleOnBookingPage: boolean
  requiresBookerEmailVerification: boolean
  disableGuests: boolean
  disableCancelling: boolean
  disableRescheduling: boolean
  hideCalendarNotes: boolean
  minimumBookingNotice: number
  beforeEventBuffer: number
  afterEventBuffer: number
  seatsPerTimeSlot: number | null
  onlyShowFirstAvailableSlot: boolean
  allowReschedulingPastBookings: boolean
  hideOrganizerEmail: boolean
  seatsShowAttendees: boolean
  seatsShowAvailabilityCount: boolean
  scheduleId: number | null
  instantMeetingScheduleId: number | null
  price: number
  currency: string
  slotInterval: number | null
  successRedirectUrl: string | null
  isInstantEvent: boolean
  instantMeetingExpiryTimeOffsetInSeconds: number
  instantMeetingParameters: string[]
  // aiPhoneCallConfig: Record<string, unknown> | null
  assignAllTeamMembers: boolean
  isRRWeightsEnabled: boolean
  rescheduleWithSameRoundRobinHost: boolean
  recurringEvent: Record<string, unknown> | null
  // add todo locations we have to check with adil
  locations?: ILocationOption[] | null
  bookingFields: IBookingField[] | null
  useEventTypeDestinationCalendarEmail: boolean
  secondaryEmailId: number | null
  bookingLimits: IBookingLimits | null
  durationLimits: IDurationLimits | null
  eventTypeColor: Record<string, unknown> | null // jsonb
  hideCalendarEventDetails: boolean
  rrSegmentQueryValue: Record<string, unknown> | null // jsonb
  assignRRMembersUsingSegment: boolean
  maxLeadThreshold: number | null
  useEventLevelSelectedCalendars: boolean
  customReplyToEmail: string | null
  // extra fields not in DB schema but present in your original interface
  hashedLink: Record<string, unknown>[]
  users: Record<string, unknown>[]
  children: Record<string, unknown>[]
  hosts: Record<string, unknown>[]
  safeDescription: string | null
}

export interface IGroupOption {
  value: string
  type?: string
  integration?: string
  text: string
  icon: React.ReactElement
}

export interface IEventTypeEditFormProps {
  event: IEventType | null
  eventTypeId: number | undefined
  updateEventType: (id: number, data: Partial<IEventType>) => void
  tabName: unknown
}

export type TCreateEventForm = {
  title: string
  description: string
  duration: string
  slug: string
  hasEditedSlug: boolean
}
