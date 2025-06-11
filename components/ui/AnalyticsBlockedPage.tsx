import React from 'react'
import { Shield, Settings, Eye, BarChart3 } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useCookieConsent } from '@/context/cookie-consent-context/CookieConsentContext'

interface AnalyticsBlockedPageProps {
  pageName: string
}

export function AnalyticsBlockedPage({ pageName }: AnalyticsBlockedPageProps) {
  const { openPreferences, acceptAll } = useCookieConsent()

  const handleOpenSettings = () => {
    openPreferences()
  }

  const handleAcceptAll = () => {
    acceptAll()
  }

  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh] px-4">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center">
              <BarChart3 className="w-10 h-10 text-orange-500" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center border-2 border-white">
              <Shield className="w-4 h-4 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-gray-900">
            Analytics Restricted
          </h2>
          <p className="text-gray-600">
            We respect your privacy choices. To view {pageName}, please accept analytics and marketing cookies.
          </p>
        </div>

        {/* Description */}
        <div className="bg-gray-50 rounded-lg p-4 text-left space-y-2">
          <div className="flex items-start gap-3">
            <Eye className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-900">Why do we need these cookies?</p>
              <p className="text-sm text-gray-600">
                Analytics and marketing cookies help us understand how you interact with our platform and provide you with personalized insights.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={handleAcceptAll}
            variant="orange"
            size="outline"
            className="w-full"
          >
            Accept All Cookies & View Analytics
          </Button>
          
          <Button 
            onClick={handleOpenSettings}
            variant="outline"
            size="outline"
            className="w-full flex items-center justify-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Customize Cookie Settings
          </Button>
        </div>

        {/* Privacy Notice */}
        <p className="text-xs text-gray-500">
          You can change your cookie preferences at any time from the cookie settings.
        </p>
      </div>
    </div>
  )
}

export default AnalyticsBlockedPage 