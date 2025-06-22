import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'

interface PaginationProps {
  totalItems: number
  itemsPerPage: number
  currentPage: number
  onPageChange: (page: number) => void
  onPerPageChange?: (count: number) => void
  showPerPageOptions?: number[]
}

const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
  onPerPageChange,
  showPerPageOptions = [10, 20, 50]
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const generatePageNumbers = () => {
    const pages: (number | string)[] = []
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          '...',
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        )
      } else {
        pages.push(
          1,
          '...',
          currentPage - 1,
          currentPage,
          currentPage + 1,
          '...',
          totalPages
        )
      }
    }
    return pages
  }

  return (
    <div className='mt-6 flex items-center justify-end gap-6'>
      <div className='text-sm text-gray-500'>{totalItems} Results</div>

      {onPerPageChange && (
        <div className='flex items-center gap-2'>
          <span className='text-sm text-gray-500'>Show:</span>
          <select
            className='rounded border px-3 py-2 text-sm'
            value={itemsPerPage}
            onChange={e => onPerPageChange(Number(e.target.value))}
          >
            {showPerPageOptions.map(n => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className='flex items-center gap-1'>
        <Button
          className='flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100'
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          type='button'
        >
          <ChevronLeft className='h-4 w-4' />
        </Button>

        {generatePageNumbers().map((n, i) => (
          <Button
            key={i}
            className={`flex h-8 w-8 items-center justify-center rounded-full ${
              currentPage === n
                ? 'bg-orange-500 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            onClick={() => typeof n === 'number' && onPageChange(n)}
            disabled={n === '...'}
            type='button'
          >
            {n}
          </Button>
        ))}

        <Button
          className='flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100'
          disabled={currentPage === totalPages || totalItems === 0}
          onClick={() => onPageChange(currentPage + 1)}
          type='button'
        >
          <ChevronRight className='h-4 w-4' />
        </Button>
      </div>
    </div>
  )
}

export default Pagination
