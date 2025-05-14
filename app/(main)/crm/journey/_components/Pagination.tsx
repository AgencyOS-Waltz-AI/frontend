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
}

export const JourneyPagination = ({
  pageSize,
  setPageSize,
  totalPages,
  currentPage,
  setCurrentPage
}: JourneyPaginationProps) => {
  const handlePageSizeChange = (value: string) => {
    const newSize = parseInt(value)
    setPageSize(newSize)
    setCurrentPage(1) // reset to page 1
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
    <div className='my-2 flex items-center justify-between px-4 text-xs'>
      {/* Items per page */}
      <span className='flex items-center space-x-2 text-sm text-gray-600'>
        <div>Items per page:</div>
        <div>
          <Select
            value={pageSize.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className='w-[70px] border-none outline-none focus:outline-none focus:ring-0 focus:ring-offset-0'>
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
        </div>
      </span>

      {/* Pagination controls */}
      <div className='flex gap-2'>
        {/* Prev */}
        <Button
          disabled={currentPage === 1}
          className='border-0 bg-transparent px-2 py-1 hover:bg-transparent disabled:opacity-40'
          onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        {getVisiblePages().map((page, idx) =>
          typeof page === 'string' ? (
            <span key={idx} className='px-1 text-gray-500'>
              {page}
            </span>
          ) : (
            <Button
              key={page}
              className={`border px-2 py-1 ${
                page === currentPage
                  ? 'bg-blue-100 text-gray-600'
                  : 'border border-gray-200 bg-white text-gray-600'
              }`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          )
        )}

        {/* Next */}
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