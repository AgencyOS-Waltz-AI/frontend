import { Dayjs } from 'dayjs'
import { ReactNode } from 'react'
import { IEventType } from './event'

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
  rescheduleBooking?: IApiBookingResponse | null
  disableAllFields?: boolean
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
    label?: string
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
  selectedDate: Dayjs | string
  onDateSelect: (date: Dayjs) => void
  className?: string
  className2?: string
  className3?: string
  disabledDates?: string[]
  onMonthChange?: (date: Dayjs) => void
  minDate?: Dayjs
}

export interface IEditLocationModalProps {
  open: boolean
  currentLocation: string
  onClose: () => void
  onSubmit: (
    newLocation: string,
    credentialId?: number | null
  ) => Promise<boolean>
}

export interface IApiBookingResponse {
  id: number | string
  uid?: string
  title: string
  description?: string
  hosts?: Array<{
    id: number
    name: string
    email: string
    username?: string
    timeZone?: string
  }>
  status?: string
  start: string
  end: string
  duration?: number
  eventTypeId?: number
  eventType?: {
    id: number
    slug: string
  }
  meetingUrl?: string
  location?: string
  absentHost?: boolean
  createdAt?: string
  updatedAt?: string
  metadata?: {
    notes?: string
    title?: string
    description?: string
    rescheduleReason?: string
    attendeeInPersonAddress?: string
    phoneNumber?: string
    somewhereElseLocation?: string
  }
  rating?: {
    rating: number
    comment?: string
  }
  icsUid?: string
  attendees?: Array<{
    name: string
    email: string
    timeZone?: string
    language?: string
    absent?: boolean
  }>
  guests?: string[]
  bookingFieldsResponses?: Record<string, unknown>
  reschedulingReason?: string
  rescheduledFromUid?: string | null
  rescheduledByEmail?: string | null
  cancellationReason?: string | null
}

export interface IMeetingScheduledConfirmationProps {
  booking: IApiBookingResponse
  onBackToBookings: () => void
  onCancelClick: () => void
  showCancellationForm: boolean
  onNevermind: () => void
  onCancelEvent: (reason: string) => void
  rescheduleBooking?: IApiBookingResponse | null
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
  selectedTimezone?: string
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
  customInputs?: Record<string, unknown>
  start: string
  createdAt: string
  updatedAt: string
  end: string
  metadata?: Record<string, unknown>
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
  fromReschedule: unknown
  rescheduled: unknown
  isRecorded: boolean
  routedFromRoutingFormReponse: unknown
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
    team: unknown
  }
  references: Array<{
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
  }>
  payment: Array<{
    id: string
    amount: number
    currency: string
    status: string
  }>
  user: IUser
  attendees: IAttendee[]
  seatsReferences: Array<{
    id: string
    seatId: string
    bookingId: number
  }>
  assignmentReason: Array<{
    id: string
    reason: string
    bookingId: number
  }>
  rescheduler: unknown
  rescheduledFromUid?: string | null
  rescheduledByEmail?: string | null
}

export type TFormatBookingDateParams = {
  bookingStartTime: string
  bookingEndTime: string
  userTimeZone?: string
  language?: string
}

export type THost = {
  id: number
  name: string
  email: string
  username?: string
  timeZone?: string
}

export type TAttendee = {
  name: string
  email: string
  timeZone?: string
  language?: string
  absent?: boolean
}

export interface IFormData {
  name: string
  email: string
  guests: string[]
  location: string
  notes: string
  rescheduleReason?: string
  title: string
  attendeeInPersonAddress: string
  phoneNumber: string
  somewhereElseLocation: string
  [key: string]: string | string[] // For dynamic fields from bookingFields
}

export interface IBookingConfirmationFormPropsFixed
  extends Omit<IBookingConfirmationFormProps, 'onSubmit'> {
  onSubmit: (data: IApiBookingResponse) => void
}

export interface IBookingEventType {
  id: number
  slug: string
}

export interface IBookingMetadata {
  notes?: string
  title?: string
  description?: string
  rescheduleReason?: string
  attendeeInPersonAddress?: string
  somewhereElseLocation?: string
}

export interface ITransformedAttendee {
  name: string
  email: string
}

export type FilterOperator =
  | 'is'
  | 'is not'
  | 'contains'
  | 'does not contain'
  | 'starts with'
  | 'ends with'
  | 'is empty'
  | 'not empty'

export type Option = { value: string; label: string }

export type Filter =
  | {
      type: 'Event Type' | 'Member'
      value: string[]
      operator: null
      search?: string
    }
  | {
      type: 'Attendee Email'
      value: string
      operator: FilterOperator
      search?: string
    }

// Add pagination meta type for paginated bookings
export interface IBookingsPagination {
  totalItems: number
  remainingItems: number
  itemsPerPage: number
  currentPage: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

// Add paginated bookings response type
export interface IPaginatedBookingsResponse {
  data: IAllBooking[]
  pagination: IBookingsPagination
}

export interface IAddGuestsModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (emails: string[]) => Promise<boolean>
  currentEmails?: string[]
}

export interface IFormFieldProps {
  field?: IBookingField
  formData: IFormData
  errors: { [key: string]: string }
  booking: IBooking
  disableAllFields: boolean
  rescheduleBooking?: IApiBookingResponse | null
  onInputChange: (fieldName: string, value: string | string[]) => void
  onGuestChange: (idx: number, value: string) => void
  onAddGuest: () => void
  onRemoveGuest: (idx: number) => void
}

export interface IBookingFormDetailsProps {
  booking: IBooking
  rescheduleBooking?: IApiBookingResponse | null
  duration: number
  dateTimeStr: string
  userName: string
  timezoneToShow: React.ReactNode
}

export type IFilterOperator =
  | 'is'
  | 'is not'
  | 'contains'
  | 'does not contain'
  | 'starts with'
  | 'ends with'
  | 'is empty'
  | 'not empty'

export type IOption = { value: string; label: string }

export type IFilter =
  | {
      type: 'Event Type' | 'Member'
      value: string[]
      operator: null
      search?: string
    }
  | {
      type: 'Attendee Email' | 'Booking UID'
      value: string
      operator: FilterOperator
      search?: string
    }
  | {
      type: 'Date Range'
      value: {
        afterStart: string
        beforeEnd: string
        label: string
      }
      operator: null
      search?: string
    }

export interface IFilterBarProps {
  filters: IFilter[]
  setFilters: (filters: IFilter[]) => void
  availableMembers: IOption[]
  onApplyFilters?: (newFilters: IFilter[]) => void
  activeTab?: string
}

export interface IAttendeeEmailDropdownProps {
  filter: { type: string; value: string; operator: IFilterOperator }
  idx: number
  attendeeEmailDraft: {
    value: string
    operator: IFilterOperator
    idx: number | null
  }
  setAttendeeEmailDraft: (draft: {
    value: string
    operator: IFilterOperator
    idx: number | null
  }) => void
  handleFilterAction: (args: {
    action: 'clear' | 'cancel' | 'apply'
    filterType?: string
    idx?: number
    attendeeEmailDraftArg?: {
      value: string
      operator: IFilterOperator
      idx: number | null
    }
  }) => void
}

export interface IDateRangeDropdownProps {
  filter: IFilter
  filters: IFilter[]
  setFilters: (filters: IFilter[]) => void
  setOpenFilter: (type: string | null) => void
  setShowCustomRange: (show: boolean) => void
  setCustomRange: (range: { start: Date | null; end: Date | null }) => void
  setCalendarDisplayMonth: (date: Date) => void
  onApplyFilters?: (filters: IFilter[]) => void
  activeTab: string
  showCustomRange: boolean
  customRange: { start: Date | null; end: Date | null }
  calendarDisplayMonth: Date
  disablePrevMonth: boolean
  disableNextMonth: boolean
}

export interface IPresetDateRangeOption {
  label: string
  getRange: () => {
    afterStart: string
    beforeEnd: string
    label: string
    preset: string
  }
}

export interface IMultiSelectDropdownProps {
  filter: { type: string; search?: string; value: string[] }
  multiSelectDraft: { [key: string]: string[] }
  handleFilterSearchChange: (filterType: string, value: string) => void
  availableEventTypes: IOption[]
  availableMembers: IOption[]
  handleMultiSelectCheckboxChange: (
    filterType: string,
    optValue: string,
    checked: boolean
  ) => void
  handleFilterAction: (args: {
    action: 'clear' | 'cancel' | 'apply'
    filterType?: string
    multiSelectDraftArg?: { [key: string]: string[] }
  }) => void
  isLoadingEventTypes?: boolean
  eventTypesError?: string | null
}

export interface IFilterChipProps {
  filter: IFilter
  getSelectedLabels: (
    filter: IFilter,
    availableEventTypes: IOption[],
    availableMembers: IOption[]
  ) => string[]
  availableEventTypes: IOption[]
  availableMembers: IOption[]
  handleOpenFilter: (type: string) => void
  children?: React.ReactNode
}
