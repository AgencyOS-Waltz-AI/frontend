'use client'

import ConnectionDetailsPage from '@/components/calcom/connections/ConnectionDetailsPage'

export default function Page({ params }: { params: { id: string } }) {
  return <ConnectionDetailsPage params={params} />
}
