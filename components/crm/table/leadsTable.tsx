'use client'

import React, { Dispatch, SetStateAction, useState, useEffect } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Row } from '@tanstack/react-table'
import { Eye } from 'lucide-react'
import { Lead } from '@/hooks/business-logic-hooks/useLeads'
import DataTable from './table'
import { useUserDetail } from '@/hooks/business-logic-hooks/useUserDetail'
import { cn } from '@/lib/classMerge'

interface LeadsTableCoreProps {
  leads: Lead[]
  currentPage: number
  setCurrentPage: Dispatch<SetStateAction<number>>
  pageSize: number
  setPageSize: Dispatch<SetStateAction<number>>
  totalPages: number
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sortOrder: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSortOrder: (order: any) => void
  className?: string
  tableClassName?: string
  initialSelectedEmails?: string[]
  onRowClick?: (lead: Lead) => void
  onSelectionChange?: (selectedEmails: string[]) => void
}

export default function LeadsTableCore({
  leads,
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  totalPages,
  sortOrder,
  setSortOrder,
  className,
  tableClassName,
  onRowClick,
  onSelectionChange,
  initialSelectedEmails = []
}: LeadsTableCoreProps) {
  const {
    selectedEmails,
    hiddenColumns,
    searchTerm,
    isPopoverOpen,
    filteredUsers,
    filteredEmails,
    setSearchTerm,
    setIsPopoverOpen,
    handleEmailToggle,
    handleKeywordSelect,
    removeKeyword,
    handleSelectAll,
    toggleColumnVisibility
  } = useUserDetail(leads)

  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    if (!initialized && initialSelectedEmails.length > 0) {
      initialSelectedEmails.forEach(email => {
        if (!selectedEmails.includes(email)) {
          handleEmailToggle(email)
        }
      })
      setInitialized(true)
    }
  }, [initialSelectedEmails, initialized, selectedEmails, handleEmailToggle])

  useEffect(() => {
    if (onSelectionChange) {
      onSelectionChange(selectedEmails)
    }
  }, [selectedEmails, onSelectionChange])

  const columns = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className="border-gray-400 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white"
          checked={
            filteredEmails.length > 0 &&
            filteredEmails.every(email => selectedEmails.includes(email))
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<Lead> }) => (
        <Checkbox
          className="border-gray-300 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white"
          checked={selectedEmails.includes(row.original.userEmail)}
          onCheckedChange={() => handleEmailToggle(row.original.userEmail)}
        />
      ),
      enableSorting: false,
      enableHiding: false
    },
    {
      accessorKey: 'userEmail',
      enableSorting: true,
      header: 'Email',
      cell: ({ row }: { row: Row<Lead> }) => <div>{row.original?.userEmail || '-'}</div>
    },
    {
      accessorKey: 'firstName',
      header: 'First Name',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => <div>{row.original?.firstName || '-'}</div>
    },
    {
      accessorKey: 'lastName',
      header: 'Last Name',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => <div>{row.original?.lastName || '-'}</div>
    },
    {
      accessorKey: 'source',
      header: 'Source',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => <div className="text-[#2E6CFF]">{row.original?.formName || '-'}</div>
    },
    {
      accessorKey: 'phoneNumber',
      header: 'Phone Number',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => <div>{row.original?.phoneNumber || '-'}</div>
    },
    {
      accessorKey: 'tags',
      enableSorting: true,
      header: 'Tags',
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className="flex flex-wrap gap-1">
          {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          row.original?.tagAndLeads?.map((tag: any, index: number) => (
            <span
              key={index}
              className="rounded-[24px] bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]"
            >
              {tag.tagName}
            </span>
          ))}
        </div>
      )
    },    
    {
      accessorKey: 'actions',
      header: '',
      enableSorting: false,
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className="cursor-pointer text-gray-400" onClick={() => onRowClick?.(row.original)}>
          <Eye />
        </div>
      )
    }
  ]

  const visibleColumns = columns.filter(
    col => !hiddenColumns.includes(col.accessorKey || '')
  )

  const filteredData = [...(filteredUsers ?? [])]

  return (
    <div className={cn('mt-10', className)}>
      <DataTable
        columns={columns}
        visibleColumns={visibleColumns}
        filteredData={filteredData ?? []}
        title="Leads"
        handleSelectAll={handleSelectAll}
        removeKeyword={removeKeyword}
        handleKeywordSelect={handleKeywordSelect}
        handleEmailToggle={handleEmailToggle}
        toggleColumnVisibility={toggleColumnVisibility}
        filteredEmails={filteredEmails}
        setIsPopoverOpen={setIsPopoverOpen}
        isPopoverOpen={isPopoverOpen}
        selectedEmails={selectedEmails}
        selectedKeywords={[]}
        selectedData={[]}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        hiddenColumns={hiddenColumns}
        pagination={{
          currentPage,
          setCurrentPage,
          totalPages,
          pageSize,
          setPageSize
        }}
        sorting={sortOrder}
        setSorting={setSortOrder}
        className={tableClassName}
      />
    </div>
  )
}
