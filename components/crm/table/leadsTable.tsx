'use client'

import React, { Dispatch, SetStateAction, useState, useEffect } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Row, SortingState } from '@tanstack/react-table'
import { Eye } from 'lucide-react'
import { Lead } from '@/hooks/business-logic-hooks/useLeads'
import DataTable from './table'
import { useUserDetail } from '@/hooks/business-logic-hooks/useUserDetail'
import { cn } from '@/lib/classMerge'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter } from 'next/navigation'
import TooltipC from '../Tooltip'
import { LeadsMetaData } from '@/context/crm-context/types'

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
  pageMetaData ?: LeadsMetaData,
  handlePageChange?: (page: number) => void
  handlePageSizeChange?: (pageSize: number) => void
  handlePageSorting?: (sort: SortingState) => void
  onSelectionChange?: (selectedEmails: string[]) => void
  hidePagination?: boolean,
  totalResults?: number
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
  onSelectionChange,
  handlePageChange,
  handlePageSizeChange,
  handlePageSorting,
  pageMetaData,
  hidePagination = false,
  initialSelectedEmails = [],
  totalResults
}: LeadsTableCoreProps) {
  const { crmState, crmDispatch } = useCRM()
  const navigate = useRouter()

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
  } = useUserDetail(leads, [])

  const [initialized, setInitialized] = useState(false)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [visibleCount, setVisibleCount] = useState<any>(5)

  useEffect(() => {
    // First check if there are initialized values from localStorage
    try {
      const savedEmails = localStorage.getItem('selectedEmails');
      if (savedEmails && !initialized) {
        const parsedEmails = JSON.parse(savedEmails);
        if (Array.isArray(parsedEmails) && parsedEmails.length > 0) {
          // Combine with initialSelectedEmails without duplicates
          const combinedEmails = [...new Set([...initialSelectedEmails, ...parsedEmails])];
          
          // Mark as initialized to prevent duplicate initialization
          setInitialized(true);
          
          // For each email in combined list, toggle it if not already selected
          combinedEmails.forEach(email => {
            if (!selectedEmails.includes(email)) {
              handleEmailToggle(email);
            }
          });
        }
      }
      // Then handle any initialSelectedEmails that weren't loaded from localStorage
      else if (!initialized && initialSelectedEmails.length > 0) {
        initialSelectedEmails.forEach(email => {
          if (!selectedEmails.includes(email)) {
            handleEmailToggle(email);
          }
        });
        setInitialized(true);
      }
    } catch (error) {
      console.error('Error loading selected emails from localStorage:', error);
    }
  }, [initialSelectedEmails, initialized, selectedEmails, handleEmailToggle]);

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
          className='border-gray-400 data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={
            filteredEmails.length > 0 &&
            filteredEmails?.every(email => selectedEmails?.includes(email))
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<Lead> }) => (
        <Checkbox
          className='border-gray-300 data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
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
        <div className='text-[#FE6434]'>{row?.original?.formName || '-'}</div>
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
      cell: ({ row }: { row: Row<Lead> }) => {
        const tags = row?.original?.tagAndLeads || []
        const tagsToShow = tags.slice(0, 3)
        const extraCount = tags.length - 3
        /* eslint-disable @typescript-eslint/no-explicit-any */
        const hiddenTagsString = tags
          .slice(3)
          .map((t: any) => t?.emailCampaignTag?.name || 'N/A')
          .join(', ')
        /* eslint-enable @typescript-eslint/no-explicit-any */

        return (
          <div className='flex flex-wrap gap-1'>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {tagsToShow.map((tag: any, index: number) => (
              <span
                key={index}
                className='whitespace-nowrap rounded-[24px] bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
              >
                {tag?.emailCampaignTag?.name || 'N/A'}
              </span>
            ))}

            {tags.length > 3 && (
              <TooltipC tooltipText={hiddenTagsString}>
                <span className='cursor-pointer rounded-full bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'>
                  +{extraCount}
                </span>
              </TooltipC>
            )}
          </div>
        )
      }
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

  // if (isLoading) {
  //   return (
  //     <div className='flex h-[400px] items-center justify-center'>
  //       <div className='h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500'></div>
  //     </div>
  //   )
  // }

  return (
    <div className={cn(className)}>
      <DataTable
        columns={columns}
        visibleColumns={visibleColumns}
        filteredData={filteredData ?? []}
        visibleCount={pageMetaData?.total ?? visibleCount}
        totalResults={ pageMetaData?.total ?? totalResults }
        title='Leads'
        // title=""
        handleSelectAll={handleSelectAll}
        removeKeyword={removeKeyword}
        handleKeywordSelect={handleKeywordSelect}
        handleEmailToggle={handleEmailToggle}
        toggleColumnVisibility={toggleColumnVisibility}
        filteredEmails={filteredEmails}
        handlePageChange={handlePageChange}
        handlePageSizeChange={handlePageSizeChange}
        handlePageSorting={handlePageSorting}
        setIsPopoverOpen={setIsPopoverOpen}
        isPopoverOpen={isPopoverOpen}
        selectedEmails={selectedEmails}
        selectedKeywords={[]}
        selectedData={[]}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        hiddenColumns={hiddenColumns}
        pagination={{
          currentPage:pageMetaData?.current_page || currentPage,
          setCurrentPage,
          totalPages: pageMetaData?.total_pages || totalPages,
          pageSize:pageMetaData?.limit,
          setPageSize,
          setIsPaginationClicked: () => {},
          isPaginationClicked: false,
          setVisibleCount: () => {},
          setPaginationLoading: () => {}
        }}
        sorting={sortOrder}
        setSorting={setSortOrder}
        className={tableClassName}
        showHeader={false}
        tableType='leads'
        showPagination={!hidePagination}
      />
    </div>
  )
}
