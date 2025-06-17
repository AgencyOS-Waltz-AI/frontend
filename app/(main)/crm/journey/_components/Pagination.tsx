'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

interface JourneyPaginationProps {
  pageSize: number
  setPageSize: (value: number) => void
  totalPages: number
  currentPage: number
  setCurrentPage: (value: number) => void
  totalJourneys: number
}

export const JourneyPagination = ({
  pageSize,
  setPageSize,
  totalPages,
  currentPage,
  setCurrentPage,
  totalJourneys
}: JourneyPaginationProps) => {
  const handlePageSizeChange = (value: string) => {
    const newSize = parseInt(value)
    setPageSize(newSize)
    setCurrentPage(1)
  }

  const getVisiblePages = () => {
    const pages: (number | string)[] = []

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (currentPage > 3) pages.push('...')
      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) pages.push(i)
      if (currentPage < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className='my-2 flex flex-col items-center justify-between px-4 text-xs sm:flex-row sm:justify-end'>
      <div className='flex w-full items-center justify-center sm:w-auto sm:justify-start'>
        <div className='flex items-center gap-1'>
          <span className='text-sm text-gray-600'>{totalJourneys} Results</span>
          <span className='ml-2 flex items-center text-sm text-gray-600'>
            <div>Show:</div>
            <Select
              value={pageSize.toString()}
              onValueChange={handlePageSizeChange}
            >
              <SelectTrigger className='ml-1 w-[70px] rounded-md border border-gray-300 bg-white px-2 py-1 focus:outline-none focus:ring-0 focus:ring-offset-0'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 15, 20, 25, 50, 100].map(value => (
                  <SelectItem key={value} value={value.toString()}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </span>
        </div>
      </div>
      <div className='mt-4 flex w-full justify-center gap-2 sm:ml-4 sm:mt-0 sm:w-auto'>
        <Button
          disabled={currentPage === 1}
          className='border-0 bg-transparent px-2 py-1 hover:bg-transparent disabled:opacity-40'
          onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        {/* Show only current page number on mobile, full pagination on desktop */}
        <div className='hidden sm:flex'>
          {getVisiblePages().map((page, idx) =>
            typeof page === 'string' ? (
              <span key={idx} className='px-1 text-gray-500'>
                {page}
              </span>
            ) : (
              <Button
                key={page}
                className={`flex h-6 w-6 items-center justify-center rounded-full px-4 py-4 ${
                  page === currentPage
                    ? 'bg-[#FE6434] text-white'
                    : 'border border-gray-200 bg-white text-gray-600'
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            )
          )}
        </div>

        {/* Mobile current page display */}
        <div className='sm:hidden'>
          <Button className='flex h-6 w-6 items-center justify-center rounded-full bg-[#FE6434] px-4 py-4 text-white'>
            {currentPage}
          </Button>
        </div>

        <Button
          disabled={currentPage === totalPages}
          className='border-0 bg-transparent px-2 py-1 hover:bg-transparent disabled:opacity-40'
          onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
        >
          <ChevronRight className='h-4 w-4' />
        </Button>
      </div>
    </div>
  )
}
