'use client'
import React from 'react'
import { SearchIcon, ChevronDownIcon } from '../_components/icons'

export default function JourneySearch() {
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
        />
      </div>

      {/* Dropdown */}
      <div className='relative w-[180px]'>
        <select
          className='w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-gray-800 focus:outline-none'
          defaultValue='All'
        >
          <option value='All'>All</option>
          <option value='Active'>Active</option>
          <option value='Paused'>Paused</option>
          <option value='Inactive'>Inactive</option>
        </select>
        <div className='pointer-events-none absolute inset-y-0 right-3 flex items-center'>
          <ChevronDownIcon />
        </div>
      </div>
    </div>
  )
}
