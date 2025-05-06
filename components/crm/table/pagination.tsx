import Button from '@/components/ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'

interface PaginationProps {
  pageSize: number
  setPageSize: ((value: number) => void) | React.Dispatch<React.SetStateAction<number>>
  totalPages: number
  currentPage: number
  setCurrentPage: ((value: number) => void) | React.Dispatch<React.SetStateAction<number>>
}

export const Pagination = ({
  pageSize,
  setPageSize,
  totalPages,
  currentPage,
  setCurrentPage
}: PaginationProps) => {
  const handlePageSizeChange = (value: string) => {
    const newPageSize = parseInt(value)
    setPageSize(newPageSize)
    setCurrentPage(1)
  }

  const handlePreviousPage = () => {
    const newPage = Math.max(currentPage - 1, 1)
    setCurrentPage(newPage)
  }

  const handleNextPage = () => {
    const newPage = Math.min(currentPage + 1, totalPages)
    setCurrentPage(newPage)
  }

  const handlePageClick = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <div className='my-2 flex items-center justify-between px-4 text-xs'>
      <span className='flex items-center space-x-2 text-sm text-gray-600'>
        <div> Items per page:</div>
        <div>
          <Select
            defaultValue={pageSize?.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className='w-[70px] border-none outline-none focus:outline-none focus:ring-0 focus:ring-offset-0'>
              <SelectValue placeholder='Page size' />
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
      <div className='flex gap-2'>
        {/* Prev Button */}
        <Button
          className='border-0 bg-transparent px-2 py-1 hover:bg-transparent'
          onClick={handlePreviousPage}
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, index) => index + 1)
          .filter(
            page =>
              page === 1 ||
              page === totalPages ||
              (page >= currentPage - 1 && page <= currentPage + 1)
          )
          .map((page, index, array) => (
            <React.Fragment key={page}>
              {/* Show "..." before the last page if there's a gap */}
              {index > 0 && page - array[index - 1] > 1 && <span>...</span>}

              <Button
                key={page}
                className={`border px-2 py-1 ${
                  page === currentPage
                    ? 'bg-blue-100 text-gray-600'
                    : 'border border-gray-200 bg-white text-gray-600'
                }`}
                onClick={() => handlePageClick(page)}
              >
                {page}
              </Button>
            </React.Fragment>
          ))}

        {/* Next Button */}
        <Button
          className='border-0 bg-transparent px-2 py-1 hover:bg-transparent'
          onClick={handleNextPage}
        >
          <ChevronRight className='h-4 w-4' />
        </Button>
      </div>
    </div>
  )
}
