'use client'
// import React, { useState, useCallback } from 'react'
import { SearchIcon, ChevronDownIcon } from '../_components/icons'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'

export default function JourneySearch() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams)
    if (term) {
      params.set('name', term)
    } else {
      params.delete('name')
    }
    router.push(`${pathname}?${params.toString()}`)
  }, 500)

  const handleStatusChange = (status: string) => {
    const params = new URLSearchParams(searchParams)
    if (status && status !== 'All') {
      params.set('status', status.toUpperCase())
    } else {
      params.delete('status')
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className='mb-6 flex max-w-[600px] gap-4'>
      {/* Search input */}
      <div className='relative w-[250px]'>
        <div className='pointer-events-none absolute inset-y-0 left-3 flex items-center'>
          <SearchIcon />
        </div>
        <input
          type='text'
          className='w-full rounded-full border border-gray-300 py-2 pl-10 pr-3 focus:outline-none'
          placeholder='Search for journey'
          onChange={e => handleSearch(e.target.value)}
          defaultValue={searchParams.get('name') ?? ''}
        />
      </div>

      {/* Dropdown */}
      <div className='relative w-[180px]'>
        <select
          className='w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-gray-800 focus:outline-none'
          value={searchParams.get('status')?.toLowerCase() || 'All'}
          onChange={(e) => handleStatusChange(e.target.value)}
        >
          <option value='All'>All</option>
          <option value='active'>Active</option>
          <option value='paused'>Paused</option>
          <option value='drafted'>Drafted</option>
          <option value='deactivated'>Deactivated</option>
        </select>
        <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center'>
          <ChevronDownIcon />
        </div>
      </div>
    </div>
  )
}
