'use client'

import React, { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { ColumnDef, Row } from '@tanstack/react-table'
import Image from 'next/image'
import DataTable from '../table'
import moment from 'moment'
import { Pencil, Mail, Trash2 } from 'lucide-react'
import ModalCreateTag from '../../modals/ModalCreateTag'
import ModalBulkTag from '../../modals/ModalBulkTag'
import ModalDeleteTag from '../../modals/ModalDeleteTag'
import ModalRenameTag from '../../modals/ModalRenameTag'
import ModalCreateEmailCampaign from '@/components/crm/modals/ModalCreateEmailCampaign'
import {
  Popover,
  PopoverTrigger,
  PopoverContent
} from '@/components/ui/popover'
import { useTags, ITag } from '@/hooks/business-logic-hooks/useTags'
import { deleteTags } from '@/lib/crm-services'
import { useCRM } from '@/context/crm-context/CRMContext'
import { clearSelectedEmails } from '@/utils/utils'
import ModalGetCampaignName from '../../modals/ModalGetTemplateName'
import { MainLoader } from '@/components/ui/loading_'

interface TagsPageProps {
  activeModal: 'create' | 'delete' | 'rename' | 'bulk' | null
  toggleModal: (modal: 'create' | 'delete' | 'rename' | 'bulk' | null) => void
}

export default function TagsPage({ activeModal, toggleModal }: TagsPageProps) {
  const { crmState, crmDispatch } = useCRM()
  const [selectedTags, setSelectedTags] = useState<ITag[]>([])
  const [tagToDelete, setTagToDelete] = useState<string | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [visibleCount] = useState<any>(5)
  const [tagToRename, setTagToRename] = useState<string>('')

  const {
    tags,
    isLoading,
    error,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalPages,
    sortOrder,
    setSortOrder,
    setSearchTerm,
    refetchTags,
    setFormattedDateRange
  } = useTags(false, true)

  const toggleSelect = (tag: ITag) => {
    setSelectedTags(prev => {
      const exists = prev.some(selectedTag => selectedTag.id === tag.id)
      return exists ? prev.filter(t => t.id !== tag.id) : [...prev, tag]
    })
  }

  const handleSelectAll = () => {
    if (selectedTags.length === tags?.length) {
      setSelectedTags([])
    } else {
      setSelectedTags(tags)
    }
  }

  const handleBulkDelete = async (selectedTags: ITag[]) => {
    try {
      const tagIds = selectedTags.map(tag => tag.id)
      await deleteTags(tagIds)
      // After deleting, refetch to reflect changes
      refetchTags()
    } catch (error) {
      console.error('Error bulk deleting tags:', error)
    }
  }

  const onSendEmailHandler = (tag: ITag) => {
    clearSelectedEmails()
    crmDispatch({
      type: 'SET_CAMPAIGN_INCLUDED_TAGS',
      payload: {
        campaignIncludedTags: [{ id: tag?.id, name: tag?.name }]
      }
    })
    localStorage.setItem('massEmail', 'false')
    crmDispatch({
      type: 'SET_IS_COMPAIGN_CREATE_MODAL',
      payload: true
    })
  }

  const isSelected = (id: string) => selectedTags.some(tag => tag.id === id)

  const tagColumns: ColumnDef<ITag>[] = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={selectedTags.length === tags?.length && tags?.length > 0}
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<ITag> }) => (
        <Checkbox
          className='border-none bg-[#DBDEE1] data-[state=checked]:bg-[#FE6434] data-[state=checked]:text-white'
          checked={isSelected(row.original.id)}
          onCheckedChange={() => toggleSelect(row.original)}
        />
      ),
      enableSorting: false
    },
    {
      accessorKey: 'name',
      header: 'Tag Name',
      cell: ({ row }: { row: Row<ITag> }) => (
        <span className='rounded-[24px] border border-[#66ABFF] bg-white px-2.5 py-1 text-xs font-medium text-[#002E66]'>
          {row.original.name}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'leadsCount',
      header: 'Associated Leads',
      cell: ({ row }: { row: Row<ITag> }) => <>{row.original.leadsCount}</>,
      enableSorting: true
    },
    {
      accessorKey: 'createdDate',
      header: 'Created Date',
      cell: ({ row }: { row: Row<ITag> }) => (
        <span className='text-xs'>
          {row.original.createdAt
            ? moment(row.original.createdAt).format('MMM D, YYYY hh:mm a')
            : '-'}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'actions',
      header: '',
      cell: ({ row }) => (
        <Popover>
          <PopoverTrigger asChild>
            <button className='flex cursor-pointer items-center justify-center rounded-full p-1 text-[#646363] hover:bg-gray-200'>
              <Image
                src={'/images/dots-v.svg'}
                alt='dots'
                width={20}
                height={20}
              />
            </button>
          </PopoverTrigger>
          <PopoverContent
            align='end'
            className='w-40 whitespace-nowrap rounded-md border bg-gray-100 p-0 py-2 text-xs shadow-lg 2xl:text-sm'
          >
            <div
              onClick={() => {
                setTagToRename(row.original.id)
                toggleModal('rename')
              }}
              className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <Pencil size={20} />
              <div>Rename</div>
            </div>
            <div
              onClick={() => onSendEmailHandler(row.original)}
              className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <Mail size={20} />
              <div>Send Email</div>
            </div>
            <div
              onClick={() => {
                setTagToDelete(row.original.id)
                toggleModal('delete')
              }}
              className='flex h-8 cursor-pointer items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <Trash2 size={20} />
              <div>Delete</div>
            </div>
          </PopoverContent>
        </Popover>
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
            <MainLoader />
          </div>
        )}

        {error && <div className='mb-2 text-red-500'>Error: {error}</div>}
        <DataTable
          columns={tagColumns}
          visibleColumns={tagColumns}
          visibleCount={visibleCount}
          filteredData={tags}
          title='Tags'
          selectedData={selectedTags}
          setSearchTerm={setSearchTerm}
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
          onBulkDelete={handleBulkDelete}
          setFormattedDateRange={setFormattedDateRange}
          showDateTimePickerActionBtn={false}
          tableType='tags'
        />

        {/* Modals */}
        {activeModal === 'create' && (
          <ModalCreateTag
            onClose={() => toggleModal(null)}
            // Example: after creation, refetch so the list updates
            onCreated={() => refetchTags()}
          />
        )}

        {activeModal === 'delete' && (
          <ModalDeleteTag
            onClose={() => {
              toggleModal(null)
              setTagToDelete(null)
            }}
            onDeleted={() => refetchTags()}
            tagId={tagToDelete}
          />
        )}

        {activeModal === 'rename' && (
          <ModalRenameTag
            onClose={() => {
              toggleModal(null)
              setTagToRename('')
            }}
            onRenamed={() => refetchTags()}
            tagId={tagToRename}
            initialValue={tags.find(t => t.id === tagToRename)?.name || ''}
          />
        )}

        {activeModal === 'bulk' && (
          <ModalBulkTag
            onClose={() => toggleModal(null)}
            onBulkAction={() => refetchTags()}
          />
        )}
      </div>
      {crmState.isCompaignCreateModal && (
        <ModalCreateEmailCampaign
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_COMPAIGN_CREATE_MODAL',
              payload: false
            })
          }
        />
      )}
      {crmState.isShowingTemplateNameModal && (
        <ModalGetCampaignName
          onClose={() =>
            crmDispatch({
              type: 'SET_IS_SHOWING_TEMPLATE_NAME_MODAL',
              payload: false
            })
          }
        />
      )}
    </>
  )
}
