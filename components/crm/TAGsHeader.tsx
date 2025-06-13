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
    <div className='flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-5 gap-4'>
      <div className='flex flex-col items-start'>
        <Title tag='h2' text='Tags' className='text-2xl leading-[56px] text-[#1D2126]' />
        <p className='text-sm text-[#5C6167]'>Easily tag and organize your contacts for better targeting and smarter campaigns.</p>
      </div>
      <div className='flex items-center gap-3 mt-2 md:mt-0'>
        <Button
          onClick={() => toggleModal('bulk')}
          className='flex h-[40px] items-center justify-center gap-[8px] text-[#5C6167] rounded-[999px] border border-solid border-[#D3D6DA] bg-white px-6 py-3 whitespace-nowrap'
        >
          <Image
            src={'/images/user-group-unfilled.svg'}
            alt={`user-group Icon`}
            width={20}
            height={20}
          />
          Bulk Tag
        </Button>
        <Button
          onClick={() => toggleModal('create')}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90 whitespace-nowrap'
        >
          Create Tag
        </Button>
      </div>
    </div>
  )
}
