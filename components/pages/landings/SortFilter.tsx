'use client'

import { ISortOption } from '@/types/projectTypes'
import { landingPagesSortOptions } from '@/utils/constants'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function SortFilter() {
  const [activeSorting] = useState<ISortOption>(landingPagesSortOptions[0])

  return (
    <div className='flex w-full cursor-pointer items-center rounded-xl border border-[#EAECF2] px-4 py-3'>
      <div className='ml-2 flex w-full items-center justify-between gap-4'>
        <p>{activeSorting.title}</p>
        <ChevronDown />
      </div>
    </div>
  )
}
