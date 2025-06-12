import Reschedule from '@/components/calcom/bookings/reschedule'
import React from 'react'

export default function page({ params }: { params: { id: string } }) {
  return (
    <div className='m-auto h-[calc(100vh-66px)] w-full'>
      <Reschedule bookingId={params.id} />
    </div>
  )
}
