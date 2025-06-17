'use client'
import React from 'react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
export default function JourneyHeader() {
  const router = useRouter()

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
      >
        Create journey
      </Button>
    </div>
  )
}
