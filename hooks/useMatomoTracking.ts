'use client'

import { useEffect, useRef } from 'react'
import { useCookieConsent } from '@/context/cookie-consent-context/CookieConsentContext'

declare global {
  interface Window {
    _paq?: any[]
  }
}

export function useMatomoTracking() {
  const { hasConsent } = useCookieConsent()
  const matomoInitialized = useRef(false)

  const hasMarketingConsent = hasConsent('marketing')

  // Initialize Matomo only if marketing consent is given
  useEffect(() => {
    if (hasMarketingConsent && !matomoInitialized.current) {
      initializeMatomo()
    } else if (!hasMarketingConsent && matomoInitialized.current) {
      disableMatomo()
    }
  }, [hasMarketingConsent])

  const initializeMatomo = () => {
    if (typeof window === 'undefined' || matomoInitialized.current) return

    try {
      // Initialize Matomo tracking array
      window._paq = window._paq || []

      // Track page view
      window._paq.push(['trackPageView'])
      window._paq.push(['enableLinkTracking'])

      matomoInitialized.current = true
      // console.log('✅ Matomo tracking initialized with consent')
    } catch (error) {
      console.error('❌ Failed to initialize Matomo:', error)
    }
  }

  const disableMatomo = () => {
    if (typeof window === 'undefined') return

    try {
      // Disable tracking
      if (window._paq) {
        window._paq.push(['setDoNotTrack', true])
        window._paq.push(['optUserOut'])
      }

      matomoInitialized.current = false
      // console.log('🚫 Matomo tracking disabled - no marketing consent')
    } catch (error) {
      console.error('❌ Failed to disable Matomo:', error)
    }
  }

  const trackEvent = (
    category: string,
    action: string,
    name?: string,
    value?: number
  ) => {
    if (!hasMarketingConsent || typeof window === 'undefined' || !window._paq) {
      // console.log('🚫 Matomo event blocked - no marketing consent')
      return
    }

    try {
      window._paq.push(['trackEvent', category, action, name, value])
    } catch (error) {
      console.error('❌ Failed to track Matomo event:', error)
    }
  }

  const trackPageView = (customTitle?: string) => {
    if (!hasMarketingConsent || typeof window === 'undefined' || !window._paq) {
      // console.log('🚫 Matomo page view blocked - no marketing consent')
      return
    }

    try {
      if (customTitle) {
        window._paq.push(['setDocumentTitle', customTitle])
      }
      window._paq.push(['trackPageView'])
    } catch (error) {
      console.error('❌ Failed to track Matomo page view:', error)
    }
  }

  return {
    hasMarketingConsent,
    trackEvent,
    trackPageView,
    isInitialized: matomoInitialized.current
  }
}
