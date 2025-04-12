'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import Image from 'next/image'
import Title from '@/components/ui/Title'

interface TagsPageProps {
  toggleModal: (modal: 'create' | 'delete' | 'rename' | 'bulk' | null) => void
}

export function TagsHeader({ toggleModal }: TagsPageProps) {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
      <Title tag='h2' text='Tags' className='text-2xl leading-[56px]' />

      <div className='flex items-center gap-3'>
        <Button
          onClick={()=> toggleModal('bulk')}
          //   variant='outline'
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3 whitespace-nowrap'
        >
          <Image
            src={'/images/user-group-unfilled.svg'}
            alt={`user-group Icon`}
            width={24}
            height={24}
          />
          Bulk Tag
        </Button>

        <Button
          onClick={()=> toggleModal('create')}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90 whitespace-nowrap'
        >
          <Plus className='h-4 w-4' />
          Create new tag
        </Button>
      </div>
    </div>
  )
}
