'use client'

import React, { useEffect, useState } from 'react'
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
import { CRMState } from '@/context/crm-context/types'
import { filters } from 'fabric'

interface UsersPageProps {
  className?: string
  tableClassName?: string
}
interface CustomField {
  id: string
  name: string
  // add other relevant properties
}

export default function UsersPage({
  className,
  tableClassName
}: UsersPageProps) {
  const { crmState, crmDispatch } = useCRM()
  const columnVisibility = crmState.columnVisibility
  const [visibleCount, setVisibleCount] = useState<number>(5)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(false)
  const [isDeleting, setIsDeleting] = useState<boolean>(false)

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
    totalResults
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
  } = useUserDetail(crmState.leads, searchLeadsResult)
  // useEffect(() => {
  //   const fetchCustomFields = async () => {
  //     try {
  //       const response = await getCustomFields(
  //         {
  //           page: 1,
  //           items_per_page: 100,
  //           sort_order: 'asc'
  //         },
  //         ()=>{}
  //       )
  //       if (response?.data) {
  //         setCustomFields(response.data)
  //       }
  //     } catch (error) {
  //       console.error('Error fetching custom fields:', error)
  //     }
  //   }

  //   fetchCustomFields()
  // }, [setCustomFields])
    // Use global state instead:
    const customFields = crmState.customFields

  const handleDeleteLead = async (leadId: string) => {
    setIsDeleting(true)
    try {
      const response = await deleteLeads([leadId])

    

      if (response && response.status === 'success') {
        toast({
          title: 'Success',
          description: 'Contact deleted successfully',
          variant: 'success',
          duration: 3000,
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
        variant: 'destructive',
        duration: 3000,
      })
    } finally {
      setDeleteModalOpen(false)
      setSelectedLeadId(null)
      setIsDeleting(false)
    }
  }
  const columns = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={
            filteredEmails.length > 0 &&
            filteredEmails?.every(email => selectedEmails?.includes(email))
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<Lead> }) => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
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
        <div className='text-[#FE6434]'>
          {row?.original?.tagAndLeads?.[0]?.lpSource || row?.original?.leadToTag?.[0]?.lpSource}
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
      accessorKey: 'tags',
      enableSorting: true,
      header: 'Tags',
      cell: ({ row }: { row: Row<Lead> }) => (
        <div className='flex flex-wrap gap-1'>
        {// eslint-disable-next-line @typescript-eslint/no-explicit-any
        row?.original?.leadToTag?.map((tag: any, index: number) => (
          <>
            {row?.original?.leadToTag.length > 1 &&
            tag?.emailCampaignTag?.name ? (
              <span
                key={index}
                className='whitespace-nowrap rounded-lg border border-[#66ABFF] bg-transparent px-2.5 py-1 text-xs font-medium text-[#002E66]'
              >
                {tag?.emailCampaignTag?.name || 'N/A'}
              </span>
            ) : (
              row?.original?.leadToTag?.length <= 1 && (
                <span
                  key={index}
                  className='whitespace-nowrap rounded-lg border border-[#66ABFF] bg-transparent px-2.5 py-1 text-xs font-medium text-[#002E66]'
                >
                  {tag?.emailCampaignTag?.name || 'N/A'}
                </span>
              )
            )}
          </>
        ))}
      </div>
      )
    },

    // ...customFields.map(field => ({
    //   accessorKey: field.fieldName,
    //   header: field.fieldName,
    //   enableSorting: true,
    //   cell: ({ row }: { row: Row<Lead> }) => (
    //     <div className=''>{row?.original[field.fieldName as keyof Lead] || '-'}</div>
    //   )
    // })),

    ...customFields
  .filter(field => columnVisibility[field.fieldName])
  .map(field => ({
    accessorKey: field.fieldName,
    header: field.fieldName,
    enableSorting: true,
    cell: ({ row }: { row: Row<Lead> }) => (
      <div className=''>{row?.original[field.fieldName as keyof Lead] || '-'}</div>
    )
  })),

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
              className='w-[160px] rounded-[4px] p-0 border-none'
              align='end'
              sideOffset={5}
            >
              <div className='py-2'>
                <div
                  onClick={() => {
                    navigate.push(`/crm/leads/${row.original.LeadsId}`)
                    crmDispatch({
                      type: 'CONTACT_PROFILE_DETAIL_SCREEN_DATA',
                      payload: {
                        isContatProfileDetail: row.original
                      }
                    })
                  }}
                  className='flex cursor-pointer items-center px-4 py-2 bg-white text-sm hover:bg-gray-50'
                >
                  <Eye className='mr-2 h-5 w-5 text-[#5C6167]' />
                  <span className='text-[#5C6167]'>View</span>
                </div>
                <div
                  className='flex cursor-pointer items-center px-4 py-2 text-sm hover:bg-gray-50'
                  onClick={() => {
                    setSelectedLeadId(row.original.LeadsId || null)
                    setDeleteModalOpen(true)
                  }}
                >
                  <Trash2 className='mr-2 h-5 w-5 text-[#5C6167]' />
                  <span className='text-[#5C6167]'>Delete</span>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )
      },
      enableSorting: false
    }
  ]

 



  const visibleColumns = columns.filter(col => {
    const key = 'accessorKey' in col ? col.accessorKey : col.id
    if (typeof key !== 'string') return true // fallback

    // Show column if visible or not defined (default true for default fields)
    return columnVisibility[key] !== false
  })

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
      <div className='p-4 border border-1 border-gray-100 mt-5'>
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

  const {
    leadsPaginationMeta
  } = crmState as CRMState

  const {
    totalPages: leadsTotalPages,
    total: leadsTotal,
    pageSize: leadsPageSize
  } = leadsPaginationMeta

  return (
    <>
      <div className={cn('mt-10', className)}>
        <DataTable
          columns={columns}
          totalResults={totalResults}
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
          loading={crmState.isLoadingLeadsTable}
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
          pagination={{
            setIsPaginationClicked,
            isPaginationClicked,
            setVisibleCount,
            setPaginationLoading,
            visibleCount: leadsTotal,
            currentPage,
            setCurrentPage,
            totalPages: leadsTotalPages,
            pageSize: leadsPageSize,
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
        isDeleting={isDeleting}
      />
    </>
  )
}