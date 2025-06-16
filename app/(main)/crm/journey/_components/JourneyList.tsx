'use client'

import JourneyCard from './JourneyCard'
import { JourneyPagination } from './Pagination'
import { useState, useCallback } from 'react'
import JourneyEmptyState from './JourneyEmptyState'
import { useJourneys } from '@/hooks/useJourneys'
import { debounce } from 'lodash'
import { useSearchParams } from 'next/navigation'

const JourneyList = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const searchParams = useSearchParams()
  const name = searchParams.get('name') || undefined
  const status = searchParams.get('status') || undefined

  const { data, isLoading, isFetching } = useJourneys(currentPage, pageSize, {
    name,
    status
  })

  const debouncedSetPageSize = useCallback(
    debounce((newSize: number) => {
      setPageSize(newSize)
      setCurrentPage(1)
    }, 300),
    []
  )

  if (isLoading || isFetching) {
    return (
      <div className='flex min-h-[200px] items-center justify-center'>
        <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600'></div>
      </div>
    )
  }

  if (!data?.data.length) {
    return <JourneyEmptyState />
  }

  return (
    <div className='space-y-4'>
      {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data.data.map((journey: any) => (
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
        ))
      }
      <JourneyPagination
        pageSize={pageSize}
        setPageSize={debouncedSetPageSize}
        totalPages={data.meta.total_pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalJourneys={data.data.length}
      />
    </div>
  )
}

export default JourneyList
