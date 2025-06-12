'use client'

import { useCookieConsent } from '@/context/cookie-consent-context/CookieConsentContext'

/**
 * Hook to determine if analytics pages should be accessible based on cookie consent
 * Analytics pages are blocked if at least 1 cookie (analytics OR marketing) is not accepted
 */
export function useAnalyticsAccess() {
  const { consent, hasConsent } = useCookieConsent()

  // If no consent decision has been made yet, show the blocked page
  if (!consent) {
    // if (process.env.NODE_ENV === 'development') {
    //   console.log('🔒 Analytics Access: BLOCKED - No consent decision made yet')
    // }
    return {
      hasAccess: false,
      reason: 'no-consent'
    }
  }

  // Check if both analytics and marketing cookies are accepted
  const hasAnalytics = hasConsent('analytics')
  const hasMarketing = hasConsent('marketing')

  // Block access if at least 1 cookie (analytics OR marketing) is not accepted
  // This means allow access only if BOTH analytics AND marketing cookies are accepted
  const hasAccess = hasAnalytics && hasMarketing

  // Debug logging in development
  // if (process.env.NODE_ENV === 'development') {
  //   console.log('🔒 Analytics Access Check:', {
  //     hasAnalytics,
  //     hasMarketing,
  //     hasAccess,
  //     consentTimestamp: consent.timestamp,
  //     consentVersion: consent.version
  //   })
  // }

  return {
    hasAccess,
    reason: hasAccess ? null : 'cookies-rejected',
    missingConsent: {
      analytics: !hasAnalytics,
      marketing: !hasMarketing
    }
  }
}

export default useAnalyticsAccess 