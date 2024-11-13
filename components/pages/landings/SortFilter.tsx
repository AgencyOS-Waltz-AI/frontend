'use client'

import { ISortOption } from '@/types/projectTypes'
import { landingPagesSortOptions } from '@/utils/constants'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function SortFilter() {
  const [activeSorting] = useState<ISortOption>(landingPagesSortOptions[0])

  return (
    <div className='flex items-center rounded-2xl bg-ui-lightGray px-4 py-3'>
      <p className='text-ui-gray'>Sort by:</p>
      <div className='ml-2 flex items-center gap-4'>
        <p>{activeSorting.title}</p>
        <ChevronDown />
      </div>
    </div>
  )
}
