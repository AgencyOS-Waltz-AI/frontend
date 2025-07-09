import React, { ReactNode } from 'react'
import { useAnalyticsAccess } from '@/hooks/useAnalyticsAccess'
import { AnalyticsBlockedPage } from '@/components/ui/AnalyticsBlockedPage'

interface AnalyticsPageWrapperProps {
  children: ReactNode
  pageName: string
}

/**
 * Wrapper component that conditionally renders analytics content or blocked page
 * based on cookie consent settings
 */
export function AnalyticsPageWrapper({
  children,
  pageName
}: AnalyticsPageWrapperProps) {
  const { hasAccess, reason, missingConsent } = useAnalyticsAccess()

  // Debug logging in development
  if (process.env.NODE_ENV === 'development') {
    // console.log(`🔒 AnalyticsPageWrapper [${pageName}]:`, {
    //   hasAccess,
    //   reason,
    //   missingConsent
    // })
  }

  if (!hasAccess) {
    return <AnalyticsBlockedPage pageName={pageName} />
  }

  return <>{children}</>
}

export default AnalyticsPageWrapper
