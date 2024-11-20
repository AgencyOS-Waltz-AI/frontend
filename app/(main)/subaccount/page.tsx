import React from 'react'
import LandingsOverview from '@/app/(main)/subaccount/[subaccountId]/landings/[landingId]/landings/page'

export default async function Home() {
  return (
    <div className='flex h-full flex-col'>
      <LandingsOverview />
    </div>
  )
}
