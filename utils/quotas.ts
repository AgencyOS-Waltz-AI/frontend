export interface Quota {
  total: number
  used: number
  remaining: number
}

export const isQuotaValid = (quota: Quota | undefined): quota is Quota =>
  !!quota &&
  typeof quota.total === 'number' &&
  typeof quota.used === 'number' &&
  quota.total >= 0

export const getUsagePercentage = (quota: Quota): number => {
  if (quota.total === 0) return 0
  return (quota.used / quota.total) * 100
}

export const isQuotaWarningThreshold = (
  quota: Quota,
  threshold: number = 85
): boolean => quota.total > 0 && getUsagePercentage(quota) >= threshold

export const isQuotaLimitReached = (quota: Quota): boolean =>
  quota.total > 0 && quota.remaining <= 0
