import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'

const DOTS = '...'

interface PaginationProps {
  currentPage: number
  totalPages: number
  disabled: boolean
  onPageChange: (page: number) => void
  siblingCount?: number
}

interface GetPaginationRangeParams {
  currentPage: number
  totalPages: number
  siblingCount: number
}

const getPaginationRange = ({
  currentPage,
  totalPages,
  siblingCount
}: GetPaginationRangeParams): (number | string)[] => {
  const totalPageNumbers = siblingCount * 2 + 5

  if (totalPageNumbers >= totalPages) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1)
  }

  const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
  const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

  const showLeftDots = leftSiblingIndex > 2
  const showRightDots = rightSiblingIndex < totalPages - 1

  const firstPageIndex = 1
  const lastPageIndex = totalPages

  let pages: (number | string)[] = []

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 1 + 2 * siblingCount
    const leftRange = Array.from({ length: leftItemCount }, (_, idx) => idx + 1)
    pages = [...leftRange, DOTS, totalPages]
  } else if (showLeftDots && !showRightDots) {
    const rightItemCount = 1 + 2 * siblingCount
    const rightRange = Array.from(
      { length: rightItemCount },
      (_, idx) => totalPages - rightItemCount + idx + 1
    )
    pages = [firstPageIndex, DOTS, ...rightRange]
  } else if (showLeftDots && showRightDots) {
    const middleRange = Array.from(
      { length: rightSiblingIndex - leftSiblingIndex + 1 },
      (_, idx) => leftSiblingIndex + idx
    )
    pages = [firstPageIndex, DOTS, ...middleRange, DOTS, lastPageIndex]
  }

  return pages
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled,
  siblingCount = 1
}) => {
  const paginationRange = getPaginationRange({
    currentPage,
    totalPages,
    siblingCount
  })

  if (currentPage === 0 || paginationRange.length < 2) {
    return null
  }

  const onNext = () => {
    if (disabled) return
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const onPrevious = () => {
    if (disabled) return
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  return (
    <ul className='flex list-none gap-2'>
      <li
        className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded border text-neutral-700 ${
          currentPage === 1
            ? 'cursor-not-allowed opacity-50'
            : 'hover:bg-gray-200'
        }`}
        onClick={onPrevious}
      >
        <ChevronLeft className='h-4 w-4' />
      </li>

      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return (
            <li
              key={idx}
              className='flex h-5 w-5 items-center justify-center rounded border border-[#EAECF2] text-sm text-neutral-700'
            >
              &#8230;
            </li>
          )
        }
        return (
          <li
            key={idx}
            className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-[#EAECF2] text-sm text-neutral-700 ${
              pageNumber === currentPage
                ? 'bg-blue-100 text-ui-plainBlue'
                : 'hover:bg-gray-200'
            }`}
            onClick={() => onPageChange(Number(pageNumber))}
          >
            {pageNumber}
          </li>
        )
      })}

      <li
        className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded text-neutral-700 ${
          currentPage === totalPages
            ? 'cursor-not-allowed opacity-50'
            : 'hover:bg-gray-200'
        }`}
        onClick={onNext}
      >
        <ChevronRight className='h-4 w-4' />
      </li>
    </ul>
  )
}

export default Pagination
