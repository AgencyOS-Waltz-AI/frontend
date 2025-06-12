'use client'

import AvailabilityDetailPage from '@/components/calcom/availability/AvailabilityDetailPage'

export default function Page({ params }: { params: { id: string } }) {
  return <AvailabilityDetailPage params={params} />
}
