'use client'

import ConnectionDetailsPage from '@/components/calcom/connections/ConnectionDetailsPage'

export default function Page({ params }: { params: { id: string } }) {
  return (
    <div className='m-auto h-[calc(100vh-66px)] w-full'>
      <ConnectionDetailsPage params={params} />
    </div>
  )
}
