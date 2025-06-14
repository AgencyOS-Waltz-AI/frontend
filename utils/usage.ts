import { DEFAULT_AI_CREDIT_CAP } from '@/config/credits'

interface CreditLog {
  id: string
  user_id: string
  user_name: string
  user_role: string
  feature: string
  credits_used: number
  used_at: string
  created_at: string
}

interface CreditSettings {
  autoRechargeEnabled: boolean
  rechargeThreshold: number
  rechargeAmount: number
  monthlySpendCap: number
  allowExcessCharges: boolean
  notificationCooldownMinutes: number
  emailNotificationsEnabled: boolean
  lastNotificationSent: string | null
}

const CREDIT_TO_DOLLAR = 0.01 // 1 credit = $0.01
const WARNING_THRESHOLD = 0.85 // 85% usage

const toSafeNumber = (value: any): number | undefined => {
  if (typeof value === 'number' && !isNaN(value)) {
    return value
  }
  if (value && typeof value.toNumber === 'function') {
    return value.toNumber()
  }
  if (value != null) {
    const num = Number(value)
    return isNaN(num) ? undefined : num
  }
  return undefined
}

const getCurrentMonthRange = (): { start: Date; end: Date } => {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
  const end = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999
  )
  return { start, end }
}

export const filterCurrentMonthLogs = (logs: CreditLog[]): CreditLog[] => {
  const { start, end } = getCurrentMonthRange()
  return logs.filter(log => {
    const usedAt = new Date(log.used_at)
    return usedAt >= start && usedAt <= end
  })
}

export const sumCreditsByFeature = (
  logs: CreditLog[],
  features: string[]
): number => {
  return logs
    .filter(log => features.includes(log.feature))
    .reduce((sum, log) => sum + log.credits_used, 0)
}

export const calculateTotalDollarsUsed = (logs: CreditLog[]): number => {
  const totalCredits = logs.reduce((sum, log) => sum + log.credits_used, 0)
  return totalCredits * CREDIT_TO_DOLLAR
}

export const isAICapReached = (
  logs: CreditLog[],
  monthlySpendCap?: number
): boolean => {
  const totalDollars = calculateTotalDollarsUsed(logs)
  const safeCap =
    toSafeNumber(monthlySpendCap) ?? DEFAULT_AI_CREDIT_CAP * CREDIT_TO_DOLLAR
  return totalDollars >= safeCap
}

export const getAIUsagePercentage = (
  logs: CreditLog[],
  monthlySpendCap?: number
): number => {
  const totalDollars = calculateTotalDollarsUsed(logs)
  const safeCap =
    toSafeNumber(monthlySpendCap) ?? DEFAULT_AI_CREDIT_CAP * CREDIT_TO_DOLLAR
  return Math.min((totalDollars / safeCap) * 100, 100)
}

export const isWarningThresholdReached = (
  logs: CreditLog[],
  monthlySpendCap?: number,
  threshold: number = WARNING_THRESHOLD
): boolean => {
  const percentage = getAIUsagePercentage(logs, monthlySpendCap)
  return percentage >= threshold * 100
}

export const getProgressBarColor = (percentage: number): string => {
  if (percentage <= 50) return '#2E6CFF'
  if (percentage <= 75) return '#FBBF24'
  return '#EF4444'
}

// Format percentage for display
export const formatPercentage = (value: number): string => {
  const rounded = Math.round(value * 10) / 10
  return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1)
}
