'use client'

import React, { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { ColumnDef, Row, SortingState } from '@tanstack/react-table'
import { Tag, tags } from '../data'
import Image from 'next/image'
import DataTable from '../table'
import moment from 'moment'
import { LogOut, Share2, Trash2 } from 'lucide-react'
import ModalCreateTag from '../../modals/ModalCreateTag'
import ModalDeleteTag from '../../modals/ModalDeleteTag'
import ModalRenameTag from '../../modals/ModalRenameTag'

interface TagsPageProps {
  activeModal: 'create' | 'delete' | 'rename' | null
  toggleModal: (modal: 'create' | 'delete' | 'rename' | null) => void
}

export default function TagsPage({ activeModal, toggleModal }: TagsPageProps) {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [totalPages] = useState(1)
  const [sortOrder, setSortOrder] = useState<SortingState>([
    {
      desc: true,
      id: 'createdAt'
    }
  ])

  const toggleSelect = (tag: Tag) => {
    setSelectedTags(prev => {
      const exists = prev.some(selectedTag => selectedTag.id === tag.id)
      return exists ? prev.filter(t => t.id !== tag.id) : [...prev, tag]
    })
  }

  const handleSelectAll = () => {
    if (selectedTags.length === tags.length) {
      setSelectedTags([])
    } else {
      setSelectedTags(tags)
    }
  }

  const isSelected = (id: number) => selectedTags.some(tag => tag.id === id)

  const tagColumns: ColumnDef<Tag>[] = [
    {
      id: 'select',
      header: () => (
        <Checkbox
          className='border-gray-400 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={selectedTags.length === tags.length}
          onCheckedChange={handleSelectAll}
        />
      ),
      cell: ({ row }: { row: Row<Tag> }) => (
        <Checkbox
          className='border-gray-300 data-[state=checked]:bg-[#2E6CFF] data-[state=checked]:text-white'
          checked={isSelected(row.original.id)}
          onCheckedChange={() => toggleSelect(row.original)}
        />
      ),
      enableSorting: false
    },
    {
      accessorKey: 'tagName',
      header: 'Tag Name',
      cell: ({ row }: { row: Row<Tag> }) => (
        <span
          key={row.original.tagName}
          className='rounded-[24px] bg-[#E0F4FF] px-2.5 py-1 text-xs font-semibold text-[#3762D0]'
        >
          {row.original.tagName}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'associatedLeads',
      header: 'Associated Leads',
      enableSorting: true
    },
    {
      accessorKey: 'createdDate',
      header: 'Created Date',
      cell: ({ row }: { row: Row<Tag> }) => (
        <span key={row.original.createdDate} className='text-xs'>
          {moment(row.original.createdDate).format('MMM D, YYYY hh:mm a')}
        </span>
      ),
      enableSorting: true
    },
    {
      accessorKey: 'actions',
      header: '',
      cell: () => (
        <div className='group relative cursor-pointer text-[#646363]'>
          <Image src={'/images/dots-v.svg'} alt='dots' width={20} height={20} />
          <div className='absolute right-0 z-10 mt-0 hidden w-40 whitespace-nowrap rounded-md border bg-gray-100 py-2 text-xs shadow-lg group-hover:block 2xl:text-sm'>
            <div
              onClick={() => toggleModal('rename')}
              className='flex h-8 items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <LogOut size={20} />
              <div>Rename</div>
            </div>
            <div
              // onClick={() => toggleModal('rename')}
              className='flex h-8 items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <Share2 size={20} />
              <div>Send Email</div>
            </div>
            <div
              onClick={() => toggleModal('delete')}
              className='flex h-8 items-center space-x-2 px-4 hover:bg-white 2xl:h-10'
            >
              <Trash2 size={20} />
              <div>Delete</div>
            </div>
          </div>
        </div>
      ),
      enableSorting: false
    }
  ]

  const filteredData =
  searchTerm.length > 0
    ? tags.filter(tag => tag?.tagName.toLowerCase().includes(searchTerm.toLowerCase()))
    : tags;

  return (
    <div className='mt-10'>
      <DataTable
        columns={tagColumns}
        visibleColumns={tagColumns}
        filteredData={filteredData ?? []}
        title='Tags'
        selectedData={selectedTags}
        setSearchTerm={setSearchTerm}
        searchTerm={searchTerm}
        pagination={{
          currentPage,
          setCurrentPage,
          totalPages,
          pageSize,
          setPageSize
        }}
        sorting={sortOrder}
        setSorting={setSortOrder}
      />
      {activeModal === 'create' && (
        <ModalCreateTag
          onClose={() => toggleModal(null)}
          handleSubmit={() => {}}
        />
      )}

      {/* Delete Tag Modal */}
      {activeModal === 'delete' && (
        <ModalDeleteTag
          onClose={() => toggleModal(null)}
          handleSubmit={() => {}}
        />
      )}

      {/* Rename Tag Modal */}
      {activeModal === 'rename' && (
        <ModalRenameTag
          onClose={() => toggleModal(null)}
          handleSubmit={() => {}}
        />
      )}
    </div>
  )
}
