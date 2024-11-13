'use client'
import React from 'react'
import { ChevronDown, Search } from 'lucide-react'
import Input from '@/components/ui/Input.tsx'
import { AssetSearchState } from '@/types/projectTypes.ts'

const AssetsSearchHeader = () => {
  const [filter, setFilter] = React.useState<AssetSearchState>(
    {} as AssetSearchState
  )

  return (
    <div className='flex w-full flex-col gap-5 pb-5'>
      <div className='md:flex-col md:items-center flex w-full flex-row items-start gap-4'>
        <div className='md:flex-col flex w-auto flex-row gap-4'>
          <div className='relative flex-[1.5]'>
            <Input
              id={'asset-search-input'}
              type={'text'}
              className='font-inter h-12 w-full rounded-lg border border-[#EDEDED] bg-white px-4 py-3 pr-12 text-base text-[#646363] placeholder-[#646363] focus:outline-none focus:ring-1 focus:ring-[#EDEDED]'
              value={filter?.search || ''}
              onChange={(value: string) => {
                setFilter({ ...filter, search: value })
              }}
              placeholder='Search by assets name'
              name={'asset-search'}
              icon={Search}
              iconClassName='absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 transform text-[#646363]'
            />
          </div>
          <div className='relative flex-1'>
            <select
              value={filter?.range || ''}
              onChange={value => {
                setFilter({ ...filter, range: value?.target?.value })
              }}
              className='font-inter h-12 w-auto appearance-none rounded-lg border border-[#EDEDED] bg-white px-4 pr-12 text-base focus:outline-none focus:ring-1 focus:ring-[#EDEDED]'
            >
              <option value='' disabled hidden>
                Select a range
              </option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Custom Range</option>
            </select>
            <ChevronDown className='pointer-events-none absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 transform text-[#646363]' />
          </div>
          <div className='relative flex-1'>
            <select
              value={filter?.type || ''}
              onChange={value => {
                setFilter({ ...filter, type: value?.target?.value })
              }}
              className='font-inter h-12 w-auto appearance-none rounded-lg border border-[#EDEDED] bg-white px-4 pr-12 text-base focus:outline-none focus:ring-1 focus:ring-[#EDEDED]'
            >
              <option value='' disabled selected hidden>
                Select a type
              </option>
              <option>Type</option>
              <option>Image</option>
              <option>Video</option>
              <option>Document</option>
              <option>Audio</option>
            </select>
            <ChevronDown className='pointer-events-none absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 transform text-[#646363]' />
          </div>
        </div>
      </div>
      <div className='h-px w-full bg-[#EAECF2]' />
    </div>
  )
}

export default AssetsSearchHeader
