import { creditCosts, DEFAULT_AI_CREDIT_CAP } from '@/config/credits'
export interface Quotas {
  imageGeneration: { used: number; total: number; remaining: number }
  imageEditing: { used: number; total: number; remaining: number }
  landingPages: { used: number; total: number; remaining: number }
}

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

export const calculateAICreditsUsed = (quotas: Quotas): number => {
  return (
    (quotas?.imageGeneration?.used || 0) * creditCosts.imageGeneration +
    (quotas?.imageEditing?.used || 0) * creditCosts.imageEditing +
    (quotas?.landingPages?.used || 0) * creditCosts.pageGeneration.basic
  )
}

export const getAIUsagePercentage = (
  quotas: Quotas,
  monthlySpendCap?: any
): number => {
  const creditsUsed = calculateAICreditsUsed(quotas)
  const safeCap = toSafeNumber(monthlySpendCap)
  const cap = safeCap
    ? Math.min(DEFAULT_AI_CREDIT_CAP, safeCap * 100)
    : DEFAULT_AI_CREDIT_CAP
  return Math.min((creditsUsed / cap) * 100, 100) // Cap at 100%
}

export const getProgressBarColor = (percentage: number): string => {
  if (percentage <= 50) return '#2E6CFF'
  if (percentage <= 75) return '#FBBF24'
  return '#EF4444'
}

export const isAICapReached = (
  quotas: Quotas,
  monthlySpendCap?: any
): boolean => {
  const creditsUsed = calculateAICreditsUsed(quotas)
  const safeCap = toSafeNumber(monthlySpendCap)
  const cap = safeCap
    ? Math.min(DEFAULT_AI_CREDIT_CAP, safeCap * 100)
    : DEFAULT_AI_CREDIT_CAP
  return creditsUsed >= cap
}
