import { ResponseStatus } from './common'

export interface IDayAvailability {
  name: string
  available: boolean
  start?: string
  end?: string
}

export interface IAvailabilitySummaryProps {
  days: IDayAvailability[]
  location: string
  scheduleId: number
}

export interface ITimeRange {
  start: string
  end: string
}

export interface IOverride {
  date: string
  timeRanges: ITimeRange[]
  isUnavailable: boolean
}

export interface IDaySchedule {
  name: string
  available: boolean
  ranges?: ITimeRange[]
}

export interface ICalendarOverrideModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (
    date: string,
    timeRanges: ITimeRange[],
    isUnavailable: boolean
  ) => void
  disabledDates?: string[]
  editMode?: boolean
  editData?: IOverride | null
}

export interface IWorkingHours {
  days: number[]
  startTime: number
  endTime: number
  userId: number
}

export interface IScheduleSlot {
  id: number
  userId: number
  eventTypeId: number | null
  days: number[]
  startTime: string
  endTime: string
  date: string | null
  scheduleId: number
}

export interface IDateOverride {
  date: string
  startTime: string
  endTime: string
}

export interface IDateOverrideResponse {
  ranges: {
    start: string
    end: string
  }[]
}

export interface ISchedule {
  id: number
  name: string
  isManaged: boolean
  workingHours: IWorkingHours[]
  schedule: IScheduleSlot[]
  availability: ITimeRange[][]
  timeZone: string
  dateOverrides?: IDateOverrideResponse[]
  overrides?: IDateOverride[]
  isDefault: boolean
  isLastSchedule: boolean
  readOnly: boolean
  locations?: string
  days: IDaySchedule[]
}

export interface IScheduleDeleteResponse {
  success: ResponseStatus
  newDefaultId?: number
  message: string
}
