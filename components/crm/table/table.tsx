'use client'

import React from 'react'
import { ColumnDef, SortingState } from '@tanstack/react-table'
import { Pagination } from './pagination'
import { TableHeader } from './theader'
import { Tbody } from './tbody'
import { BaseRecord } from '@refinedev/core'
// import useTableLogic from '@/hooks/tables/useTableLogic'
import { cn } from '@/lib/classMerge'

interface DataTableProps<T extends BaseRecord> {
  filteredData: T[]
  title: string
  columns: ColumnDef<T, unknown>[]
  hiddenColumns?: string[]
  visibleColumns?: ColumnDef<T, unknown>[]
  searchTerm?: string
  setSearchTerm?: (term: string) => void
  isPopoverOpen?: boolean
  setIsPopoverOpen?: (isOpen: boolean) => void
  filteredEmails?: string[]
  selectedEmails?: string[]
  selectedData: T[]
  handleSelectAll?: (checked: boolean) => void
  handleKeywordSelect?: (keyword: string) => void
  handleEmailToggle?: (email: string) => void
  toggleColumnVisibility?: (columnKey: string) => void
  selectedKeywords?: string[]
  removeKeyword?: (keyword: string) => void
  pagination: {
    pageSize: number
    setPageSize: React.Dispatch<React.SetStateAction<number>>
    totalPages: number
    currentPage: number
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  },
  setSorting: React.Dispatch<React.SetStateAction<SortingState>>
  sorting: SortingState
  loading?: boolean
  className?: string
  onBulkDelete?: (selectedData: T[]) => Promise<void>
  setFormattedDateRange?: (dateRange: string) => void
  showHeader?: boolean,
  showDateTimePickerActionBtn?: boolean
}

export default function DataTable<T extends BaseRecord>({
  filteredData = [] as T[],
  title,
  columns = [] as ColumnDef<T, unknown>[],
  visibleColumns = [] as ColumnDef<T, unknown>[],
  hiddenColumns,
  searchTerm,
  setSearchTerm,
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
  showDateTimePickerActionBtn
}: DataTableProps<T>) {
  return (
    <div  className={cn(
        'mt-4',
        className
      )}
    >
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
          title={title}
          onBulkDelete={onBulkDelete}
        />
      )}
      <div className='mt-0 rounded-lg border'>
        <Tbody
          visibleColumns={visibleColumns}
          paginatedData={filteredData}
          sorting={sorting}
          setSorting={setSorting}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isPopoverOpen={isPopoverOpen}
          setIsPopoverOpen={setIsPopoverOpen}
          filteredEmails={filteredEmails}
          selectedEmails={selectedEmails}
          handleSelectAll={handleSelectAll}
          handleKeywordSelect={handleKeywordSelect}
          handleEmailToggle={handleEmailToggle}
          loading={loading}
          setFormattedDateRange={setFormattedDateRange}
          showDateTimePickerActionBtn={showDateTimePickerActionBtn}
        />

        <Pagination
          pageSize={pagination?.pageSize}
          setPageSize={pagination?.setPageSize}
          totalPages={pagination?.totalPages}
          currentPage={pagination?.currentPage}
          setCurrentPage={pagination?.setCurrentPage}
        />
      </div>
    </div>
  )
}
