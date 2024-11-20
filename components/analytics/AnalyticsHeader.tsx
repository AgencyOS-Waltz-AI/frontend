import { ExternalLink } from 'lucide-react'
import Button from '@/components/ui/Button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { SlidersHorizontal } from 'lucide-react'

export default function AnalyticsHeader() {
  return (
    <div className='flex items-center justify-between px-8 py-4'>
      <h1 className='text-[32px] font-semibold leading-[40px]'>Analytics</h1>

      <div className='flex items-center gap-6'>
        <Select defaultValue='all'>
          <SelectTrigger className='w-[240px]'>
            <SelectValue placeholder='Landing name' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>Landing Name</SelectItem>
            <SelectItem value='landing1'>Landing 1</SelectItem>
            <SelectItem value='landing2'>Landing 2</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant='ghost'
          className='flex items-center gap-2 border border-input text-gray-500 hover:bg-gray-100'
        >
          <SlidersHorizontal className='h-5 w-5' />
          Filter
        </Button>

        <Button className='flex items-center gap-2 rounded-full bg-[#4F46E5] px-4 text-white hover:bg-[#4338CA]'>
          <ExternalLink className='h-5 w-5' />
          Export
        </Button>
      </div>
    </div>
  )
}
