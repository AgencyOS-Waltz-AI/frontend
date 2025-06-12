import {
  BookingLimitType,
  DurationLimitType,
  IBookingLimits,
  IDurationLimits
} from '../types/event'
import {
  BUFFER_VALUES,
  INTERVAL_VALUES,
  BufferOption,
  IntervalOption
} from '../limits/constants'

// Find buffer option text by value
export const getBufferOption = (minutes: number): BufferOption => {
  return (
    (Object.entries(BUFFER_VALUES).find(
      ([_, value]) => value === minutes
    )?.[0] as BufferOption) || 'No buffer time'
  )
}

// Find interval option text by value
export const getIntervalOption = (minutes: number | null): IntervalOption => {
  return (
    (Object.entries(INTERVAL_VALUES).find(
      ([_, value]) => value === minutes
    )?.[0] as IntervalOption) || 'Use event length (default)'
  )
}

// Helper function to convert minutes to hours and determine unit
export const getNoticeTimeAndUnit = (
  minutes: number
): { time: string; unit: 'Minutes' | 'Hours' } => {
  if (minutes >= 60 && minutes % 60 === 0) {
    return { time: String(minutes / 60), unit: 'Hours' }
  }
  return { time: String(minutes), unit: 'Minutes' }
}

// Helper function to convert time and unit to minutes
export const convertToMinutes = (time: string, unit: string): number => {
  const value = Number(time)
  return unit === 'Hours' ? value * 60 : value
}

// Convert booking limits object to array format for UI
export const convertBookingLimitsToArray = (
  limits: IBookingLimits | null
): { type: BookingLimitType; value: string }[] => {
  if (!limits) return []
  return Object.entries(limits)
    .map(([type, value]) => ({
      type: type as BookingLimitType,
      value: String(value)
    }))
    .sort((a, b) => {
      const order = ['PER_DAY', 'PER_WEEK', 'PER_MONTH', 'PER_YEAR']
      return order.indexOf(a.type) - order.indexOf(b.type)
    })
}

// Convert array format back to booking limits object
export const convertArrayToBookingLimits = (
  items: { type: BookingLimitType; value: string }[]
): IBookingLimits => {
  return items.reduce((acc, item) => {
    acc[item.type] = Number(item.value)
    return acc
  }, {} as IBookingLimits)
}

// Convert duration limits object to array format for UI
export const convertDurationLimitsToArray = (
  limits: IDurationLimits | null
): { type: DurationLimitType; value: string }[] => {
  if (!limits) return []
  return Object.entries(limits)
    .map(([type, value]) => ({
      type: type as DurationLimitType,
      value: String(value)
    }))
    .sort((a, b) => {
      const order = ['PER_DAY', 'PER_WEEK', 'PER_MONTH', 'PER_YEAR']
      return order.indexOf(a.type) - order.indexOf(b.type)
    })
}

// Convert array format back to duration limits object
export const convertArrayToDurationLimits = (
  items: { type: DurationLimitType; value: string }[]
): IDurationLimits => {
  return items.reduce((acc, item) => {
    acc[item.type] = Number(item.value)
    return acc
  }, {} as IDurationLimits)
}
