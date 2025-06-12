'use client'

import PaymentCheckout from '@/components/pages/auth/payment-checkout/payment-checkout'
import { SettingsProvider } from '@/context/settings-context/SettingsContext'

export default function PricingPage() {
  return (
    <SettingsProvider>
      <PaymentCheckout />
    </SettingsProvider>
  )
}