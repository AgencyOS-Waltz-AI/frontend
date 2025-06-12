export type BufferOption =
  | 'No buffer time'
  | '5 minutes'
  | '10 minutes'
  | '15 minutes'
  | '30 minutes'
  | '1 hour'
export type IntervalOption =
  | 'Use event length (default)'
  | '5 minutes'
  | '10 minutes'
  | '15 minutes'
  | '30 minutes'
  | '1 hour'

export const bufferOptions = [
  'No buffer time',
  '5 minutes',
  '10 minutes',
  '15 minutes',
  '30 minutes',
  '1 hour'
] as const

export const intervalOptions = [
  'Use event length (default)',
  '5 minutes',
  '10 minutes',
  '15 minutes',
  '30 minutes',
  '1 hour'
] as const

export const BUFFER_VALUES: Record<BufferOption, number> = {
  'No buffer time': 0,
  '5 minutes': 5,
  '10 minutes': 10,
  '15 minutes': 15,
  '30 minutes': 30,
  '1 hour': 60
}

export const INTERVAL_VALUES: Record<IntervalOption, number | null> = {
  'Use event length (default)': null,
  '5 minutes': 5,
  '10 minutes': 10,
  '15 minutes': 15,
  '30 minutes': 30,
  '1 hour': 60
}

export const BOOKING_LIMIT_OPTIONS = [
  { label: 'Per Day', value: 'PER_DAY' as const },
  { label: 'Per Week', value: 'PER_WEEK' as const },
  { label: 'Per Month', value: 'PER_MONTH' as const },
  { label: 'Per Year', value: 'PER_YEAR' as const }
] as const

export const DURATION_LIMIT_OPTIONS = [
  { label: 'Per day', value: 'PER_DAY' as const },
  { label: 'Per week', value: 'PER_WEEK' as const },
  { label: 'Per month', value: 'PER_MONTH' as const },
  { label: 'Per year', value: 'PER_YEAR' as const }
] as const

export const PERIOD_UNIT_OPTIONS = [
  { label: 'Business days', value: false },
  { label: 'Calendar days', value: true }
] as const

export const freqUnits = ['Per day', 'Per week', 'Per month']
export const durationUnits = ['Minutes', 'Hours']
export const futureUnits = ['Per day', 'business day', 'Per week', 'Per month']
