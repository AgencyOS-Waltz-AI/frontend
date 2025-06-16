'use client'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useDebouncedCallback } from 'use-debounce'
import { Search } from 'lucide-react'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select'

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
    if (status === 'all') {
      params.delete('status')
    } else {
      params.set('status', status.toUpperCase())
    }
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className='mb-6 flex items-center space-x-4'>
      <div className='relative w-[300px]'>
        <Search className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
        <input
          type='text'
          placeholder='Search Journeys'
          className='w-full rounded-lg border border-gray-200 bg-white px-10 py-2.5 focus:outline-none focus:ring-0 focus:ring-offset-0'
          value={searchParams.get('search') || ''}
          onChange={e => handleSearch(e.target.value)}
        />
      </div>

      {/* Dropdown */}
      <div className='relative w-[180px]'>
        <Select
          value={searchParams.get('status')?.toLowerCase() || 'all'}
          onValueChange={value => handleStatusChange(value)}
        >
          <SelectTrigger className='w-full rounded-md border border-gray-300 bg-white px-2 py-1.5 text-gray-800 focus:outline-none focus:ring-0 focus:ring-offset-0'>
            <SelectValue placeholder='Select Status' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All</SelectItem>
            <SelectItem value='active'>Active</SelectItem>
            <SelectItem value='paused'>Paused</SelectItem>
            <SelectItem value='drafted'>Drafted</SelectItem>
            <SelectItem value='inactive'>Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
