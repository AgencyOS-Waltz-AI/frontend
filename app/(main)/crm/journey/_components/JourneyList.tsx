'use client'

import JourneyCard from './JourneyCard'
import { JourneyPagination } from './Pagination'
import { Journey } from '../_components/types'
import { useState } from 'react'
import JourneyEmptyState from './JourneyEmptyState'

const dummyJourneys: Journey[] = [
  {
    id: '1',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Active',
    stats: { started: 0, inProgress: 0, completed: 0 }
  },
  {
    id: '2',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Paused',
    stats: { started: 0, inProgress: 0, completed: 0 }
  },
  {
    id: '3',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Inactive',
    stats: { started: 0, inProgress: 0, completed: 0 }
  },
  {
    id: '4',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Inactive',
    stats: { started: 0, inProgress: 0, completed: 0 }
  },
  {
    id: '5',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Active',
    stats: { started: 0, inProgress: 0, completed: 0 }
  },
  {
    id: '6',
    title: 'Welcome message',
    startDate: 'March 4, 2025 6:49 am',
    status: 'Active',
    stats: { started: 0, inProgress: 0, completed: 0 }
  }
]

const JourneyList = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const startIndex = (currentPage - 1) * pageSize
  const visibleJourneys = dummyJourneys.slice(startIndex, startIndex + pageSize)
  const totalPages = Math.ceil(dummyJourneys.length / pageSize)

  const isEmpty = dummyJourneys?.length === 0

  if (isEmpty) {
    return <JourneyEmptyState />
  }

  return (
    <div className='space-y-4'>
      {visibleJourneys.map(journey => (
        <JourneyCard key={journey.id} journey={journey} />
      ))}
      <JourneyPagination
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
}

export default JourneyList
