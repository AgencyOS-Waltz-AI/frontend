'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import Title from '@/components/ui/Title'

interface CustomFieldsPageProps {
  toggleModal: (modal: 'create' | 'delete' | 'update' | null) => void
}

export function CustomFieldsHeader({ toggleModal }: CustomFieldsPageProps) {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 pb-5 flex-wrap gap-4'>
      <div>
        <Title
          tag='h2'
          text='Custom Fields'
          className='text-2xl leading-[56px] text-[#1D2126]'
        />
        <p className='text-[#5C6167] text-sm'>Create and manage your custom fields for forms and CRM</p>
      </div>

      <div className='flex items-center gap-3'>
        <Button
          onClick={() => toggleModal('create')}
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90'
        >
          Create New Field
        </Button>
      </div>
    </div>
  )
}
