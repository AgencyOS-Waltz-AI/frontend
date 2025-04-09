'use client'

import Pricing from '@/components/pages/auth/pricing/pricing'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

export default function PricingPage() {
  return (
    <SettingsProvider>
      <Pricing />
    </SettingsProvider>
  )
}