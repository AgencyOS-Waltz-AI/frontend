'use client'
import React, { useEffect } from 'react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useSubscription } from '@/context/subscription-context/SubscriptionContext'

export default function JourneyHeader() {
  const {plan, isLoading, testmode, error} = useSubscription();
  const isPlanPro = plan.toLowerCase().includes('pro')
  const router = useRouter()
  // console.info("testmode", testmode, typeof testmode)

  const handleCreateJourney = () => {
    router.push('/crm/add-journey')
  }
  return (
    <div className='mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-0'>
      <div>
        <h1 className='text-2xl font-bold'>All Journeys</h1>
        <p className='mt-1 text-sm text-gray-500'>
          Manage and monitor all your customer journeys in one place.
        </p>
      </div>
      <Button
        className='mt-2 rounded-full bg-[#FE6434] px-4 py-2 text-[14px] font-[600] text-white sm:mt-0'
        onClick={handleCreateJourney}
        disabled={isLoading || !(isPlanPro || testmode === 1)}
      >
        Create journey
      </Button>
    </div>
  )
}
