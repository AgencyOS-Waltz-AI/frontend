'use client'

import React from 'react'
import { ColumnDef, SortingState } from '@tanstack/react-table'
import { Pagination } from './pagination'
import { TableHeader } from './theader'
import { Tbody } from './tbody'
import { BaseRecord } from '@refinedev/core'
import { cn } from '@/lib/classMerge'
import { LeadsMetaData } from '@/context/crm-context/types'

interface DataTableProps<T extends BaseRecord> {
  filteredData: T[]
  title: string
  columns: ColumnDef<T, unknown>[]
  hiddenColumns?: string[]
  visibleColumns?: ColumnDef<T, unknown>[]
  searchTerm?: string
  setSearchTerm?: (term: string) => void
  searchType?: string
  setSearchType?: (type: string) => void
  searchCreatedMethod?: string
  setSearchCreatedMethod?: (createdMethod: string) => void
  isPopoverOpen?: boolean
  setIsPopoverOpen?: (isOpen: boolean) => void
  filteredEmails?: string[]
  selectedEmails?: string[]
  selectedData: T[]
  handleSelectAll?: (checked: boolean) => void
  handleKeywordSelect?: (keyword: string) => void
  handlePageChange?: (page: number) => void
  handlePageSizeChange?: (pageSize: number) => void
  handlePageSorting?: (sort: SortingState) => void
  handleEmailToggle?: (email: string) => void
  toggleColumnVisibility?: (columnKey: string) => void
  selectedKeywords?: string[]
  removeKeyword?: (keyword: string) => void
  pagination: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setIsPaginationClicked: any
    isPaginationClicked: boolean
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setVisibleCount: any
    visibleCount?: number
    setPaginationLoading: React.Dispatch<React.SetStateAction<boolean>>
    pageSize?: number
    setPageSize?: React.Dispatch<React.SetStateAction<number>>
    totalPages: number
    currentPage: number
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  }
  // setFormattedDateRange?: (dateRange: string) => void,
  onShowMore?: (callback?: () => void) => void
  total?: number
  isLoading?: boolean
  searchLoading?: boolean
  filteredSearchUsers?: T[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setIsPaginationClicked?: any
  isPaginationClicked?: boolean
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setVisibleCount?: any
  visibleCount: number
  setPaginationLoading?: React.Dispatch<React.SetStateAction<boolean>>
  paginationLoading?: boolean,
  pageMetaData?:LeadsMetaData,
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>
  sorting: SortingState
  loading?: boolean
  className?: string
  onBulkDelete?: (selectedData: T[]) => Promise<void>
  setFormattedDateRange?: (dateRange: string) => void
  showHeader?: boolean
  showDateTimePickerActionBtn?: boolean
  setFilterField?: (field: string) => void
  loadMorePopover?: boolean
  tableType?: 'leads' | 'tags' | 'campaigns' | 'customFields'
  setIsSearchingInPopover?: (field: boolean) => void
  setSearchLeadsResult?: (field: []) => void
  showPagination?: boolean,
  totalResults?: number
}

export default function DataTable<T extends BaseRecord>({
  filteredData = [] as T[],
  title,
  columns = [] as ColumnDef<T, unknown>[],
  visibleColumns = [] as ColumnDef<T, unknown>[],
  hiddenColumns,
  searchTerm,
  setSearchTerm,
  searchType,
  setSearchType,
  searchCreatedMethod,
  setSearchCreatedMethod,
  isPopoverOpen,
  setIsPopoverOpen,
  filteredEmails,
  selectedData,
  selectedEmails,
  handleSelectAll,
  handleKeywordSelect,
  handleEmailToggle,
  toggleColumnVisibility,
  selectedKeywords,
  removeKeyword,
  pagination,
  sorting,
  setSorting,
  loading = false,
  className,
  onBulkDelete,
  setFormattedDateRange,
  showHeader = true,
  showDateTimePickerActionBtn,
  onShowMore,
  total,
  isLoading,
  searchLoading,
  handlePageChange,
  handlePageSizeChange,
  handlePageSorting,
  filteredSearchUsers,
  setIsPaginationClicked,
  isPaginationClicked,
  setPaginationLoading,
  pageMetaData,
  paginationLoading,
  setVisibleCount,
  visibleCount,
  setFilterField,
  loadMorePopover,
  tableType = 'leads',
  setIsSearchingInPopover,
  showPagination = true,
  setSearchLeadsResult,
  totalResults
}: DataTableProps<T>) {
  return (
    <div className={cn('mt-4', className)}>
      {showHeader && (
        <TableHeader
          selectedData={selectedData}
          columns={columns}
          toggleColumnVisibility={toggleColumnVisibility}
          hiddenColumns={hiddenColumns}
          selectedKeywords={selectedKeywords}
          removeKeyword={removeKeyword}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchType={searchType}
          setSearchType={setSearchType}
          searchCreatedMethod={searchCreatedMethod}
          setSearchCreatedMethod={setSearchCreatedMethod}
          title={title}
          onBulkDelete={onBulkDelete}
          tableType={tableType}
        />
      )}
      <div className='mt-0 overflow-hidden rounded-xl border border-[#E3E5E8]'>
        <div className='w-full overflow-x-auto'>
          <div className='min-w-[768px]'>
            <Tbody
              visibleColumns={visibleColumns}
              filteredSearchUsers={filteredSearchUsers}
              searchLoading={searchLoading}
              onShowMore={onShowMore}
              paginationLoading={paginationLoading}
              total={total}
              isLoading={isLoading}
              isPaginationClicked={isPaginationClicked}
              setIsPaginationClicked={setIsPaginationClicked}
              setVisibleCount={setVisibleCount}
              visibleCount={visibleCount}
              paginatedData={filteredData}
              sorting={sorting}
              setSorting={setSorting}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              isPopoverOpen={isPopoverOpen}
              setIsPopoverOpen={setIsPopoverOpen}
              pageMetaData={pageMetaData as LeadsMetaData}
              handlePageSorting={handlePageSorting}
              filteredEmails={filteredEmails}
              selectedEmails={selectedEmails}
              handleSelectAll={handleSelectAll}
              handleKeywordSelect={handleKeywordSelect}
              handleEmailToggle={handleEmailToggle}
              loading={loading}
              setFormattedDateRange={setFormattedDateRange}
              showDateTimePickerActionBtn={showDateTimePickerActionBtn}
              setFilterField={setFilterField}
              loadMorePopover={loadMorePopover}
              tableType={tableType}
              pageSize={pagination?.pageSize}
            />
          </div>
        </div>
      </div>
      {showPagination && !loading && (
        <Pagination
          pageSize={pagination?.pageSize}
          setPageSize={pagination?.setPageSize}
          handlePageChange={handlePageChange}
          handlePageSizeChange={handlePageSizeChange}
          totalPages={pagination?.totalPages || 1}
          currentPage={pagination?.currentPage || 1}
          setCurrentPage={pagination?.setCurrentPage}
          setIsPaginationClicked={setIsPaginationClicked}
          setVisibleCount={setVisibleCount}
          setPaginationLoading={setPaginationLoading}
          setIsSearchingInPopover={setIsSearchingInPopover}
          setSearchLeadsResult={setSearchLeadsResult}
          setSearchTerm={setSearchTerm}
          visibleCount={visibleCount}
          tableType={tableType}
          totalResults={totalResults}
        />
      )}
    </div>
  )
}
