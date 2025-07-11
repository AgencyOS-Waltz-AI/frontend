import { Dayjs } from 'dayjs'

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
  label?: string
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

export interface IEventTypeUser {
  name: string
  avatarUrl: string | null
  username: string
  id: number
  nonProfileUsername: string
  profile: {
    id: number | null
    upId: string
    username: string
    organizationId: number | null
    organization: Record<string, unknown>[] | null
  }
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
  userId: number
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
  // aiPhoneCallConfig: any | null
  assignAllTeamMembers: boolean
  isRRWeightsEnabled: boolean
  rescheduleWithSameRoundRobinHost: boolean
  recurringEvent: Record<string, unknown>[] | null
  locations: ILocationOption[] | null
  bookingFields: IBookingField[] | null
  useEventTypeDestinationCalendarEmail: boolean
  secondaryEmailId: number | null
  bookingLimits: IBookingLimits | null
  durationLimits: IDurationLimits | null
  eventTypeColor: string | null
  hideCalendarEventDetails: boolean
  rrSegmentQueryValue: string | null
  assignRRMembersUsingSegment: boolean
  maxLeadThreshold: number | null
  useEventLevelSelectedCalendars: boolean
  customReplyToEmail: string | null
  hashedLink: Record<string, unknown>[]
  users: IEventTypeUser[]
  children: Record<string, unknown>[]
  hosts: Record<string, unknown>[]
  safeDescription: string | null
  schedule: number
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

export interface IUserMetadata {
  email: string
  email_verified: boolean
  phone_verified: boolean
  sub: string
}

export interface IUserIdentity {
  id: string
  identity_id: string
  user_id: string
  identity_data: IUserMetadata
  provider: string
  created_at: string
  last_sign_in_at: string
  updated_at: string
}

export interface IUser {
  id: string
  app_metadata: {
    provider: string
    providers: string[]
  }
  user_metadata: IUserMetadata
  aud: string
  email: string
  phone: string
  created_at: string
  confirmed_at: string
  email_confirmed_at: string
  phone_confirmed_at: string | null
  last_sign_in_at: string
  role: string
  updated_at: string
  identities: IUserIdentity[]
  is_anonymous: boolean
  factors: null
}

export interface IUserSession {
  provider_token: string | null
  provider_refresh_token: string | null
  access_token: string
  refresh_token: string
  expires_in: number
  expires_at: number
  token_type: string
  user: IUser
}

export interface IUserInfo {
  session: IUserSession
  user: {
    userId: string
    agreeToTerms: boolean
    industry: string
    numOfEmployees: string
    firstName: string
    lastName: string
    email: string
    phone: string | null
    subscriptionId: string | null
    companyName: string
    address: string | null
    city: string | null
    state: string | null
    country: string | null
    cardHolderName: string | null
    cardNumber: string | null
    cardCvc: string | null
    validUpTo: string | null
    status: string | null
    createdAt: string
    updatedAt: string
    deletedAt: string | null
    agencyId: string
    avatarUrl: string | null
    roleName: string
    isResetPasswordCodeExpired: boolean | null
    resetPasswordCode: string | null
    stripeCustomerId: string
    subscriptionStatus: string | null
    aiUsageIntent: string[]
    businessRole: string
    businessTrial: boolean
    AgencyUser: null
    creditUsageLogs: null
    Agency: null
    role: null
    SubscriptionPlan: null
    Calcom: null
  }
}

export interface IPermission {
  id: string
  name: string
  description: string | null
  createdAt: string
  updatedAt: string
}

export interface ILocalStorageData {
  userInfo: IUserInfo
  agencyIds: string[]
  landingId: string | null
  eventId: string
  slug: string
}

export interface IEventTypeBookingProps {
  userName: string
  slug: string
}

export interface ITimezone {
  timezone: string
  city: string
}

export interface ICalcomAttendee {
  name: string
  email: string
  timeZone: string
  language: string
}

export interface ICalcomLocation {
  type: string
  address?: string
  phone?: string
  location?: string
}

export interface ICreateBookingData {
  start: Dayjs | string
  attendee: ICalcomAttendee
  eventTypeId?: number
  bookingFieldsResponses: Record<string, unknown>
  guests: string[]
  location: ICalcomLocation
}

export interface IConferencingItem {
  id: number
  type: string
  userId: number
  invalid: boolean
}

export interface IConferencingResponse {
  status: string
  data: IConferencingItem[]
}

export interface IConferencingAuthUrlResponse {
  url: string
  status: string | null
}

export interface IConferencingIntegration {
  id?: number | null
  value: string
  type: string
  integration: string
  text: string
  icon: React.ReactElement
}

export interface IEventTypeFormData {
  title: string
  description?: string
  length: number
  slug: string
  locations?: {
    type?: string
    value?: string
    integration?: string
  }[]
  hidden?: boolean
  bookingFields?: unknown[]
  beforeEventBuffer?: number
  afterEventBuffer?: number
  minimumBookingNotice?: number
  slotInterval?: number | null
  onlyShowFirstAvailableSlot?: boolean
  bookingLimits?: unknown
  durationLimits?: unknown
  periodType?: 'UNLIMITED' | 'ROLLING' | 'ROLLING_WINDOW' | 'RANGE'
  periodDays?: number
  periodStartDate?: string
  periodEndDate?: string
  periodCountCalendarDays?: boolean
  scheduleId?: number
  // Limits settings specific fields
  limitFreq?: boolean
  limitFreqList?: {
    type: string
    value: string
  }[]
  limitDuration?: boolean
  limitDurationList?: {
    type: string
    value: string
  }[]
  limitFuture?: boolean
  futureDays?: string
  isRollingWindow?: boolean
  showDateRange?: boolean
  dateStart?: string
  dateEnd?: string
  selectedEndDate?: unknown
}
