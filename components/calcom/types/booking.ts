import { Dayjs } from 'dayjs'

export interface IBookingCancellationFormProps {
  bookingId?: string
  onNevermind: () => void
  onCancelEvent: (reason: string) => void // Function to handle cancellation with reason
}

export interface IBookingConfirmationFormProps {
  booking: {
    user: string
    initials: string
    title: string
    details: Array<{
      icon: React.ReactNode
      text: string
    }>
  }
  selectedDate: Dayjs
  selectedSlot: Dayjs
  onBack: () => void
  onSubmit?: (formData: IBookingFormData) => void
}

export interface IBookingFormData {
  name: string
  email: string
  location: 'google-meet' | 'zoom'
  notes?: string
  guests?: string[]
}

export interface IBookingDetail {
  icon: React.ReactNode
  text: string
}

export interface IBooking {
  id: string
  user: string
  initials: string
  title: string
  details: IBookingDetail[]
}

export interface IBookingDetailsProps {
  booking: IBooking
  className?: string
}

export interface ICalendarViewProps {
  selectedDate: Dayjs | null
  onDateSelect: (date: Dayjs) => void
  className?: string
  className2?: string
  disabledDates?: string[]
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
  slots: Dayjs[]
  hourFormat: '12' | '24'
  onSlotSelect: (slot: Dayjs) => void
  onHourFormatChange: (format: '12' | '24') => void
  className?: string
}
