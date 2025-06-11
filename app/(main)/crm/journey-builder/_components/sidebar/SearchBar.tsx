import React from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  activeTab: 'Triggers' | 'Actions' | 'Rules'
}

const JourneyBuilderSearchBar = ({
  value,
  onChange,
  activeTab
}: SearchBarProps) => {
  const placeholderMap = {
    Triggers: 'Search for trigger',
    Actions: 'Search for action',
    Rules: 'Search for rule'
  }

  return (
    <div className='p-4'>
      <div className='relative rounded-full border bg-white'>
        <div className='pointer-events-none absolute inset-y-0 left-3 flex items-center'>
          <Search className='h-5 w-5 text-[#646363]' />
        </div>
        <input
          type='text'
          placeholder={placeholderMap[activeTab]}
          className='w-full rounded-full border-none bg-transparent px-3 py-3 pl-10 text-base font-medium text-[#646363] focus:outline-none focus:ring-0'
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  )
}

export default JourneyBuilderSearchBar
