'use client'
import React from 'react'
import Button from '@/components/ui/Button'

export default function JourneyHeader() {
  return (
    <div className='mb-4 flex items-center justify-between'>
      <h1 className='text-2xl font-bold'>All Journeys</h1>
      <Button
        variant='primary'
        className='rounded-full bg-blue-500 px-4 py-2 text-white hover:bg-blue-600'
        onClick={() => {}}
      >
        Create journey
      </Button>
    </div>
  )
}
