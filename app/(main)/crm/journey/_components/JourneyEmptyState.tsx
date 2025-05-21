'use client'
import React from 'react'
import EmptyState from './EmptyState'
import { useRouter } from 'next/navigation'

export default function JourneyEmptyState() {
  const router = useRouter()
  return (
    <EmptyState
      imageSrc='/images/NoJounreyIcon.svg'
      title='No Journeys Yet'
      description='Create your first customer journey to guide users through key interactions with your product or service. Start building personalized experiences and driving conversions.'
      buttonText='Create journey'
      buttonAction={() => {
        router.push('/crm/add-journey')
      }}
    />
  )
}
