

'use client'

import React, { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { ColumnDef, Row } from '@tanstack/react-table'
import DataTable from '../table'
import moment from 'moment'
import ModalCreateCustomField from '../../modals/ModalCreateCustomField'
import {
  useCustomFields,
  ICustomField
} from '@/hooks/business-logic-hooks/useCustomFields'
import ModalUpdateCustomField from '../../modals/ModalUpdateCustomField'
import ModalDeleteCustomField from '../../modals/ModalDeleteCustomField'
import Image from 'next/image'

interface CustomFieldsPageProps {
  activeModal: 'create' | 'delete' | 'update' | null
  toggleModal: (modal: 'create' | 'delete' | 'update' | null) => void
}

export default function CustomFieldsPage({
  activeModal,
  toggleModal
}: CustomFieldsPageProps) {
  const [selectedCustomFields, setSelectedCustomFields] = useState<
    ICustomField[]
  >([])
  const [customFieldToDelete, setCustomFieldToDelete] = useState<string | null>(
    null
  )
  const [customFieldToUpdate, setCustomFieldToUpdate] = useState<string>('')
  const [visibleCount, setVisibleCount] = useState<number>(5)

  const {
    customFields,
    isLoading,
    error,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    sortOrder,
    setSortOrder,
    setSearchName,
    setSearchType,
    setSearchCreatedMethod,
    refetchCustomFields
  } = useCustomFields()
  const toggleSelect = (tag: ICustomField) => {
    setSelectedCustomFields(prev => {
      const exists = prev.some(
        selectedCustomField => selectedCustomField.id === tag.id
      )
      return exists ? prev.filter(t => t.id !== tag.id) : [...prev, tag]
    })
  }
  
  const handleSelectAll = () => {
    if (selectedCustomFields.length === customFields?.length) {
      setSelectedCustomFields([])
    } else {
      setSelectedCustomFields(customFields)
    }
  }

  const isSelected = (id: string) =>
    selectedCustomFields.some(customField => customField.id === id)

  const customFieldColumns: ColumnDef<ICustomField>[] = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-gray-400 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={
            selectedCustomFields.length === customFields?.length &&
            customFields?.length > 0
          }
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<ICustomField> }) => (
        <Checkbox
          className='border-gray-300 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={isSelected(row.original.id)}
          onCheckedChange={() => toggleSelect(row.original)}
        />
      ),
      enableSorting: false
    },
    {
      accessorKey: 'name',
      header: 'Field Name',
      cell: ({ row }: { row: Row<ICustomField> }) => (
        <span className='text-sm font-medium text-[#1D2126]'>
          {row.original.name}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'type',
      header: 'Type',
      cell: ({ row }: { row: Row<ICustomField> }) => <>{row.original.type}</>,
      enableSorting: true
    },
    {
      accessorKey: 'createdMethod',
      header: 'Created Method',
      cell: ({ row }: { row: Row<ICustomField> }) => (
        <>{row.original.createdMethod}</>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'isActive',
      header: 'Active',
      cell: ({ row }: { row: Row<ICustomField> }) => (
        <>{row.original.isActive ? 'True' : 'False'}</>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'description',
      header: 'Description',
      cell: ({ row }: { row: Row<ICustomField> }) => (
        <>{row.original.description}</>
      ),
      enableSorting: true
    },
    // {
    //   accessorKey: 'createdAt',
    //   header: 'Created Date',
    //   cell: ({ row }: { row: Row<ICustomField> }) => (
    //     <span className='text-xs'>
    //       {row.original.createdAt
    //         ? moment(row.original.createdAt).format('MMM D, YYYY hh:mm a')
    //         : '-'}
    //     </span>
    //   ),
    //   enableSorting: true
    // },
    // {
    //   accessorKey: 'updatedAt',
    //   header: 'Update Date',
    //   cell: ({ row }: { row: Row<ICustomField> }) => (
    //     <span className='text-xs'>
    //       {row.original.updatedAt
    //         ? moment(row.original.updatedAt).format('MMM D, YYYY hh:mm a')
    //         : '-'}
    //     </span>
    //   ),
    //   enableSorting: true
    // },
    {
      id: 'actions',
      accessorKey: 'actions',
      header: '',
      cell: ({ row }) => (
        <div className='flex cursor-pointer flex-row items-center gap-3'>
          <div
            onClick={() => {
              setCustomFieldToUpdate(row.original.id)
              toggleModal('update')
            }}
            className='flex h-8 items-center space-x-2 2xl:h-10'
          >
            <Image src="/images/edit-alt.png" alt="" width={22} height={24} />
          </div>
          <div
            onClick={() => {
              setCustomFieldToDelete(row.original.id)
              toggleModal('delete')
            }}
            className='flex h-8 items-center space-x-2 text-red-500 2xl:h-10'
          >
            <Image src="/images/iconBtn.png" alt="" width={24} height={24} />
          </div>
        </div>
      ),
      enableSorting: false
    }
  ]

  return (
    <>
      <div className='relative mt-6'>
        {/* Loader Overlay */}
        {isLoading && (
          <div className='absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-50'>
            {/* You can replace this div with an animated spinner or any custom loader */}
            <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent' />
          </div>
        )}

        {error && <div className='mb-2 text-red-500'>Error: {error}</div>}
        <DataTable
          columns={customFieldColumns}
          visibleColumns={customFieldColumns}
          visibleCount={visibleCount}
          filteredData={customFields}
          title='Custom Fields'
          selectedData={selectedCustomFields}
          setSearchTerm={setSearchName}
          setSearchType={setSearchType}
          setSearchCreatedMethod={setSearchCreatedMethod}
          pagination={{
            currentPage,
            setCurrentPage,
            totalPages,
            pageSize,
            setPageSize,
            setIsPaginationClicked: () => {},
            isPaginationClicked: false,
            setVisibleCount: () => {},
            setPaginationLoading: () => {},
            visibleCount: 0
          }}
          sorting={sortOrder}
          setSorting={setSortOrder}
          /* onBulkDelete={handleBulkDelete} */
          /* setFormattedDateRange={setFormattedDateRange} */
          showDateTimePickerActionBtn={false}
          tableType='customFields'
        />

        {/* Modals */}
        {activeModal === 'create' && (
          <ModalCreateCustomField
            onClose={() => toggleModal(null)}
            // Example: after creation, refetch so the list updates
            onCreated={() => refetchCustomFields()}
          />
        )}

        {activeModal === 'update' && (
          <ModalUpdateCustomField
            onClose={() => {
              toggleModal(null)
              setCustomFieldToUpdate('')
            }}
            onUpdated={() => refetchCustomFields()}
            customFieldId={customFieldToUpdate}
            initialValue={customFields.find(t => t.id === customFieldToUpdate)!}
          />
        )}

        {activeModal === 'delete' && (
          <ModalDeleteCustomField
            onClose={() => {
              toggleModal(null)
              setCustomFieldToDelete(null)
            }}
            onDeleted={() => refetchCustomFields()}
            customFieldId={customFieldToDelete}
          />
        )}
      </div>
    </>
  )
}