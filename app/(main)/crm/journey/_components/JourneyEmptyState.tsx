'use client'
import React from 'react'
import EmptyState from './EmptyState'
import { useRouter } from 'next/navigation'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'

export default function JourneyEmptyState() {
  const router = useRouter()
  const { plan, testmode, isLoading } = useSubscription()

  const isPlanPro = plan.toLowerCase().includes('pro')
  const canCreate = isPlanPro || testmode === 1
  const shouldDisable = isLoading || !canCreate

  return (
    <EmptyState
      imageSrc='/images/NoJounreyIcon.svg'
      title='No Journeys Yet'
      description='Create your first customer journey to guide users through key interactions with your product or service. Start building personalized experiences and driving conversions.'
      buttonText='Create journey'
      buttonAction={() => router.push('/crm/add-journey')}
      buttonDisabled={shouldDisable}
    />
  )
}
