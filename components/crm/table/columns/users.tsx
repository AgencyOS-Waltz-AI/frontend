'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Row } from '@tanstack/react-table'
import { Eye } from 'lucide-react'
import { Lead, useLeads } from '@/hooks/business-logic-hooks/useLeads'
import DataTable from '../table'
import { useUserDetail } from '@/hooks/business-logic-hooks/useUserDetail'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/classMerge'

interface UsersPageProps {
  className?: string
  tableClassName?: string
}

export default function UsersPage({ className, tableClassName }: UsersPageProps) {
  const { crmState, crmDispatch } = useCRM()
  const navigate = useRouter()
  const {
    leads,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    setSortOrder,
    sortOrder,
    isLoading
  } = useLeads()

  const {
    selectedEmails,
    selectedUsers,
    selectedKeywords,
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

  const columns = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-gray-400 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={
            filteredEmails.length > 0 &&
            filteredEmails?.every(email => selectedEmails?.includes(email))
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<Lead> }) => (
        <Checkbox
          className='border-gray-300 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={selectedEmails?.includes(row.original.userEmail)}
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
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className=''>{row?.original?.userEmail || '-'}</div>
      )
    },
    {
      accessorKey: 'firstName',
      header: 'First Name',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className=''>{row?.original?.firstName || '-'}</div>
      )
    },
    {
      accessorKey: 'lastName',
      header: 'Last Name',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className=''>{row?.original?.lastName || '-'}</div>
      )
    },
    {
      accessorKey: 'source',
      header: 'Source',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => (
        // <div className='text-[#2E6CFF]'>{row?.original?.source || '-'}</div>
        <div className='text-[#2E6CFF]'>{row?.original?.formName || '-'}</div>
      )
    },
    {
      accessorKey: 'phoneNumber',
      header: 'Phone Number',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className=''>{row?.original?.phoneNumber || '-'}</div>
      )
    },
    {
      accessorKey: 'tags',
      enableSorting: true,
      header: 'Tags',
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className='flex flex-wrap gap-1'>
          {// eslint-disable-next-line @typescript-eslint/no-explicit-any
          row?.original?.tagAndLeads.map((tag: any, index: number) => (
            <span
              key={index}
              className='whitespace-nowrap rounded-[24px] bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
            >
              {tag?.emailCampaignTag?.name || 'N/A'}
            </span>
          ))}
        </div>
      )
    },
    {
      accessorKey: 'actions',
      header: '',
      cell: ({ row }: { row: Row<Lead> }) => (
        <div
          onClick={() => {
            navigate.push(`/crm/leads/${row.original.leadsId}`)
            crmDispatch({
              type: 'CONTACT_PROFILE_DETAIL_SCREEN_DATA',
              payload: {
                isContatProfileDetail: row.original
              }
            })
          }}
          className='cursor-pointer text-gray-400'
        >
          <Eye />
        </div>
      ),
      enableSorting: false
    }
  ]

  const visibleColumns = columns.filter(
    col => !hiddenColumns.includes(col.accessorKey || '')
  )

  const filteredData = (filteredUsers ?? []).filter(user =>
    crmState.crm_columns_selected.every(filter => {
      const userValue = String(
        user[filter?.key as keyof Lead] || ''
      ).toLowerCase()
      const filterValue = filter?.value?.toLowerCase()

      switch (filter?.filter) {
        case 'EQUAL_TO':
          return userValue === filterValue
        case 'NOT_EQUAL_TO':
          return userValue !== filterValue
        case 'CONTAINS':
          return userValue.includes(filterValue)
        case 'DOES_NOT_CONTAIN':
          return !userValue.includes(filterValue)
        case 'STARTS_WITH':
          return userValue.startsWith(filterValue)
        case 'ENDS_WITH':
          return userValue.endsWith(filterValue)
        case 'IS_BLANK':
          return userValue.trim() === ''
        case 'IS_NOT_BLANK':
          return userValue.trim() !== ''
        case 'IN':
          return filterValue
            .split(',')
            .map(v => v.trim())
            .includes(userValue)
        case 'NOT_IN':
          return !filterValue
            .split(',')
            .map(v => v.trim())
            .includes(userValue)
        default:
          return true
      }
    })
  )

  if (isLoading) {
    return (
      <div className='flex h-[400px] items-center justify-center'>
        <div className='h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
      </div>
    )
  }

  return (
    <div  className={cn(
        'mt-10',
        className
      )}
    >
    <DataTable
        columns={columns}
        visibleColumns={visibleColumns}
        filteredData={filteredData ?? []}
        title='Leads'
        handleSelectAll={handleSelectAll}
        removeKeyword={removeKeyword}
        handleKeywordSelect={handleKeywordSelect}
        handleEmailToggle={handleEmailToggle}
        toggleColumnVisibility={toggleColumnVisibility}
        filteredEmails={filteredEmails}
        setIsPopoverOpen={setIsPopoverOpen}
        isPopoverOpen={isPopoverOpen}
        selectedEmails={selectedEmails}
        selectedKeywords={selectedKeywords}
        selectedData={selectedUsers}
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
