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
    <div className='mb-4 flex items-center justify-between'>
      <h1 className='text-2xl font-bold'>All Journeys</h1>
      <Button
        variant='primary'
        className='rounded-full bg-blue-500 px-4 py-2 text-white hover:bg-blue-600'
        onClick={handleCreateJourney}
      >
        Create journey
      </Button>
    </div>
  )
}
