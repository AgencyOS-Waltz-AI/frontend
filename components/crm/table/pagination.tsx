import Button from '@/components/ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { useCRM } from '@/context/crm-context/CRMContext'
import { CRMState } from '@/context/crm-context/types'
import { useIsMobile } from '@/hooks/use-mobile'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useEffect } from 'react'

interface PaginationProps {
  pageSize?: number
  setPageSize?:
    | ((value: number) => void)
    | React.Dispatch<React.SetStateAction<number>>
  totalPages: number
  currentPage: number
  setCurrentPage:
    | ((value: number) => void)
    | React.Dispatch<React.SetStateAction<number>>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setIsPaginationClicked?: any
  isPaginationClicked?: boolean | undefined
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setVisibleCount?: any
  visibleCount?: number
  setPaginationLoading?: React.Dispatch<React.SetStateAction<boolean>>
  setIsSearchingInPopover?: (field: boolean) => void
  setSearchTerm?: (field: string) => void
  setSearchLeadsResult?: (field: []) => void
}

export const Pagination = ({
  setPageSize,
  setCurrentPage,
  currentPage,
  setIsPaginationClicked,
  setVisibleCount,
  setPaginationLoading,
  setIsSearchingInPopover,
  setSearchLeadsResult,
  setSearchTerm,
  visibleCount
}: PaginationProps) => {
  const isMobile = useIsMobile()
  const { crmState } = useCRM()
  const handlePageSizeChange = (value: string) => {
    const newPageSize = parseInt(value)
    setPageSize?.(newPageSize)
    setCurrentPage(1)
    setIsPaginationClicked?.(true)
    setPaginationLoading?.(true)
    setVisibleCount?.(newPageSize)
    setIsSearchingInPopover?.(true)

    // Reset search state completely
    if (setSearchTerm) {
      setSearchTerm('') // Clear the search term
    }

    // Reset search results
    if (setSearchLeadsResult) {
      setSearchLeadsResult([])
    }
  }

  const {
    leadsPaginationMeta
  } = crmState as CRMState

  const {
    totalPages,
    total,
    pageSize
  } = leadsPaginationMeta

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [totalPages])

  useEffect(() => {
    if(leadsPaginationMeta.page !== currentPage){
      setCurrentPage(leadsPaginationMeta.page)
    }
  }, [leadsPaginationMeta])

  if(totalPages < 1 || crmState.isLoadingLeadsTable){
    return null
  }
  

  return (
    <div className='mt-4 flex flex-col gap-2'>
      {/* Results count - always visible */}
      <div className='text-sm text-[#5C6167] md:hidden'>
        {total} Results
      </div>
      
      <div className={`flex ${isMobile ? 'flex-col items-center' : 'items-center justify-end'} gap-4`}>
        {/* Only show on desktop */}
        <div className='hidden text-sm text-[#5C6167] md:block'>
          {total} Results
        </div>
        
        <div className={`flex ${isMobile ? 'w-full justify-between' : 'items-center justify-between flex-wrap'}`}>
          {/* Items per page selector */}
          <div className={`${isMobile ? '' : 'mr-4'} flex items-center`}>
            <span className='mr-2 text-sm font-semibold'>Show:</span>
            <Select
              defaultValue={pageSize?.toString()}
              value={pageSize?.toString()}
              onValueChange={handlePageSizeChange}
            >
              <SelectTrigger className='w-[60px] border border-[#D3D6DA] px-3 focus:outline-none focus:ring-0 focus:ring-offset-0'>
                <SelectValue placeholder='Page size' />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 15, 20, 25, 50, 100].map(value => (
                  <SelectItem 
                    key={value} 
                    value={value.toString()}
                    className="hover:bg-[#FFCFC0] focus:bg-[#FFCFC0] cursor-pointer"
                  >
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Pagination controls */}
          <div className='flex items-center space-x-1'>
            {/* Previous button */}
            <Button
              className='flex h-8 w-8 items-center justify-center rounded-full border-0 bg-transparent hover:bg-gray-100'
              disabled={currentPage === 1}
              onClick={() => {
                setCurrentPage(Math.max(currentPage - 1, 1))
                setIsPaginationClicked?.(true)
                setPaginationLoading?.(true)
              }}
            >
              <ChevronLeft className='h-4 w-4' />
            </Button>

            {/* Page numbers */}
            {isMobile ? (
              <Button
                className='flex h-8 w-8 items-center justify-center rounded-full bg-[#FE6434] text-white'
              >
                {currentPage}
              </Button>
            ) : (
              (() => {
                const pages: (number | string)[] = [];
                
                if (totalPages <= 7) {
                  for (let i = 1; i <= totalPages; i++) {
                    pages.push(i);
                  }
                } else {
                  pages.push(1);
                  
                  if (currentPage > 3) {
                    pages.push('...');
                  }
                  
                  const start = Math.max(2, currentPage - 1);
                  const end = Math.min(totalPages - 1, currentPage + 1);
                  
                  for (let i = start; i <= end; i++) {
                    pages.push(i);
                  }
                  
                  if (currentPage < totalPages - 2) {
                    pages.push('...');
                  }
                  
                  if (totalPages > 1) {
                    pages.push(totalPages);
                  }
                }
                
                return pages.map((page, index) => 
                  typeof page === 'string' ? (
                    <span key={`ellipsis-${index}`} className="px-1 text-gray-500">
                      ...
                    </span>
                  ) : (
                    <Button
                      key={page}
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${
                        currentPage === page
                          ? 'bg-[#FE6434] text-white'
                          : 'border-0 bg-transparent text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        setCurrentPage(page)
                        setIsPaginationClicked?.(true)
                        setPaginationLoading?.(true)
                      }}
                    >
                      {page}
                    </Button>
                  )
                );
              })()
            )}

            {/* Next button */}
            <Button
              className='flex h-8 w-8 items-center justify-center rounded-full border-0 bg-transparent hover:bg-gray-100'
              disabled={currentPage === totalPages || !totalPages}
              onClick={() => {
                setCurrentPage(Math.min(currentPage + 1, totalPages))
                setIsPaginationClicked?.(true)
                setPaginationLoading?.(true)
              }}
            >
              <ChevronRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}