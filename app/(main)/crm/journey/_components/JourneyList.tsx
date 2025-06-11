'use client'

import JourneyCard from './JourneyCard'
import { JourneyPagination } from './Pagination'
import { useState, useCallback } from 'react'
import JourneyEmptyState from './JourneyEmptyState'
import { useJourneys } from '@/hooks/useJourneys'
import { debounce } from 'lodash'
import { useSearchParams } from 'next/navigation'


const mockJourneys = {
  data: [
    {
      id: 1,
      name: 'Welcome Email Journey',
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startedCount: 150,
      completedCount: 120,
      activeCount: 30,
      startedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      steps: null,
      initialTriggers: ['FORM_SUBMISSION']
    },
    {
      id: 2,
      name: 'Abandoned Cart Recovery',
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startedCount: 80,
      completedCount: 45,
      activeCount: 35,
      startedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      steps: null,
      initialTriggers: ['CART_ABANDONED']
    },
    {
      id: 3,
      name: 'Customer Onboarding',
      status: 'DRAFTED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startedCount: 0,
      completedCount: 0,
      activeCount: 0,
      startedAt: null,
      steps: null,
      initialTriggers: ['SIGN_UP']
    },
    {
      id: 5,
      name: 'Re-engagement Campaign',
      status: 'ACTIVE',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startedCount: 200,
      completedCount: 180,
      activeCount: 20,
      startedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
      steps: null,
      initialTriggers: ['INACTIVITY']
    },
    {
      id: 6,
      name: 'Product Feedback',
      status: 'DRAFTED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startedCount: 0,
      completedCount: 0,
      activeCount: 0,
      startedAt: null,
      steps: null,
      initialTriggers: ['PURCHASE_COMPLETED']
    }
  ],
  meta: {
    total: 5,
    current_page: 1,
    limit: 10,
    total_pages: 1
  }
};

const JourneyList = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const searchParams = useSearchParams()
  const name = searchParams.get('name') || undefined
  const status = searchParams.get('status') || undefined

  // const { data, isLoading, isFetching } = useJourneys(currentPage, pageSize, {
  //   name,
  //   status
  // })

  const data = mockJourneys

  const debouncedSetPageSize = useCallback(
    debounce((newSize: number) => {
      setPageSize(newSize)
      setCurrentPage(1)
    }, 300),
    []
  )

  // if (isLoading || isFetching) {
  //   return (
  //     <div className='flex min-h-[200px] items-center justify-center'>
  //       <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600'></div>
  //     </div>
  //   )
  // }

  if (!data?.data.length) {
    return <JourneyEmptyState />
  }

  return (
    <div className='space-y-4'>
      {data.data.map(journey => (
          <JourneyCard
            key={journey.id}
            journey={{
            id: journey.id.toString(),
              title: journey.name,
              startDate:
                journey.startedAt !== null
                  ? new Date(journey.startedAt).toLocaleString()
                  : null,
              status: journey.status,
              stats: {
                started: journey.startedCount,
                inProgress: journey.activeCount,
                completed: journey.completedCount
              }
            }}
          />
      ))}
      <JourneyPagination
        pageSize={pageSize}
        setPageSize={debouncedSetPageSize}
        totalPages={data.meta.total_pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
}

export default JourneyList
