'use client'

import React, { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Row } from '@tanstack/react-table'
import ConfirmDeleteModal from '../../modals/ConfirmDeleteLead'
import { Eye, MoreVertical, Trash2 } from 'lucide-react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import { Lead, useLeads } from '@/hooks/business-logic-hooks/useLeads'
import DataTable from '../table'
import { useUserDetail } from '@/hooks/business-logic-hooks/useUserDetail'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/classMerge'
import { useToast } from '@/hooks/use-toast'
import { deleteLeads } from '@/lib/crm-services'

interface UsersPageProps {
  className?: string
  tableClassName?: string
}

export default function UsersPage({
  className,
  tableClassName
}: UsersPageProps) {
  const { crmState, crmDispatch } = useCRM()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [visibleCount, setVisibleCount] = useState<any>(5)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
  const { toast } = useToast()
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
    isLoading,
    searchLeadsResult,
    searchTerm,
    setSearchTerm,
    onShowMore,
    total,
    searchLoading,
    isPaginationClicked,
    setIsPaginationClicked,
    setPaginationLoading,
    paginationLoading,
    fetchLeads,
    setFilterField,
    loadMorePopover,
    setIsSearchingInPopover,
    setSearchLeadsResult,
    setSearchCurrentPage,
  } = useLeads()

  const {
    selectedEmails,
    selectedUsers,
    selectedKeywords,
    hiddenColumns,
    // searchTerm,
    isPopoverOpen,
    filteredUsers,
    filteredSearchUsers,
    filteredEmails,
    // setSearchTerm,
    setIsPopoverOpen,
    handleEmailToggle,
    handleKeywordSelect,
    removeKeyword,
    handleSelectAll,
    toggleColumnVisibility
  } = useUserDetail(leads, searchLeadsResult)

  const handleDeleteLead = async (leadId: string) => {
    try {
      const response = await deleteLeads([leadId])

      if (response && response.status === 'success') {
        toast({
          title: 'Success',
          description: 'Contact deleted successfully',
          duration: 3000,
          className: 'border-green-500'
        })

        fetchLeads()
      } else {
        throw new Error(response?.error || 'Failed to delete contact')
      }
    } catch (error) {
      console.error('Error deleting lead:', error)
      toast({
        title: 'Error',
        description: 'Failed to delete contact',
        duration: 3000,
        className: 'border-red-500'
      })
    } finally {
      setDeleteModalOpen(false)
      setSelectedLeadId(null)
    }
  }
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
      accessorKey: 'lpSource',
      header: 'Source',
      enableSorting: true,
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className='text-[#2E6CFF]'>
          {row?.original?.tagAndLeads?.[0]?.lpSource || '-'}
        </div>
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
      accessorKey: 'name',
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
      cell: ({ row }: { row: Row<Lead> }) => {
        return (
          <Popover>
            <PopoverTrigger asChild>
              <div className='cursor-pointer text-gray-400'>
                <MoreVertical className='h-5 w-5 cursor-pointer' />
              </div>
            </PopoverTrigger>
            <PopoverContent
              className='w-[160px] rounded-[4px] p-0'
              align='end'
              sideOffset={5}
            >
              <div className='py-2'>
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
                  className='flex cursor-pointer items-center px-4 py-2 text-sm hover:bg-gray-50'
                >
                  <Eye className='mr-2 h-5 w-5 text-[#6B7280]' />
                  <span className='text-[#6B7280]'>Preview</span>
                </div>
                <div
                  className='flex cursor-pointer items-center px-4 py-2 text-sm hover:bg-gray-50'
                  onClick={() => {
                    setSelectedLeadId(row.original.leadsId)
                    setDeleteModalOpen(true)
                  }}
                >
                  <Trash2 className='mr-2 h-5 w-5 text-[#6B7280]' />
                  <span className='text-[#6B7280]'>Delete</span>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )
      },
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
      <div className='p-4'>
        <div className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead>
              <tr>
                {[
                  'Email',
                  'First Name',
                  'Last Name',
                  'Source',
                  'Phone Number',
                  'Tags'
                ].map(header => (
                  <th
                    key={header}
                    scope='col'
                    className='bg-gray-50 px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500'
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-200 bg-white'>
              {Array.from({ length: 5 }).map((_, index) => (
                <tr key={index}>
                  {Array.from({ length: 6 }).map((__, cellIndex) => (
                    <td key={cellIndex} className='px-6 py-4'>
                      <div className='h-4 w-3/4 animate-pulse rounded bg-gray-200'></div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className={cn('mt-10', className)}>
        <DataTable
          columns={columns}
          visibleColumns={visibleColumns}
          filteredData={filteredData ?? []}
          title='Contacts'
          handleSelectAll={handleSelectAll}
          removeKeyword={removeKeyword}
          handleKeywordSelect={handleKeywordSelect}
          handleEmailToggle={handleEmailToggle}
          toggleColumnVisibility={toggleColumnVisibility}
          filteredEmails={filteredEmails}
          filteredSearchUsers={filteredSearchUsers}
          isLoading={isLoading}
          isPaginationClicked={isPaginationClicked}
          setIsPaginationClicked={setIsPaginationClicked}
          searchLoading={searchLoading}
          onShowMore={onShowMore}
          setVisibleCount={setVisibleCount}
          setPaginationLoading={setPaginationLoading}
          paginationLoading={paginationLoading}
          visibleCount={visibleCount}
          total={total}
          setIsPopoverOpen={setIsPopoverOpen}
          isPopoverOpen={isPopoverOpen}
          selectedEmails={selectedEmails}
          selectedKeywords={selectedKeywords}
          selectedData={selectedUsers}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          hiddenColumns={hiddenColumns}
          setFilterField={setFilterField}
          loadMorePopover={loadMorePopover}
          setIsSearchingInPopover={setIsSearchingInPopover}
          setSearchLeadsResult={setSearchLeadsResult}
          setSearchCurrentPage={setSearchCurrentPage}
          pagination={{
            setIsPaginationClicked,
            isPaginationClicked,
            setVisibleCount,
            setPaginationLoading,
            visibleCount,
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
      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={() => selectedLeadId && handleDeleteLead(selectedLeadId)}
      />
    </>
  )
}
