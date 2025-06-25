import { Plus } from 'lucide-react'

import { Minus } from 'lucide-react'

import Button from '@/components/ui/Button'

export const FontSizeSelector = ({
  value,
  onIncrement,
  onDecrement,
  onChange
}: {
  value: number
  onIncrement: () => void
  onDecrement: () => void
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div className='mt-[-2px] flex flex-col'>
    <label className='mb-1 block text-xs font-semibold text-gray-700'>
      Select font size{' '}
    </label>
    <div className='flex flex-col items-stretch gap-2 overflow-hidden rounded-lg border border-gray-300 sm:flex-row sm:items-center sm:gap-0'>
      <Button
        variant='cta'
        size='icon'
        className='flex h-8 w-full items-center text-gray-700 justify-center rounded-none border-none bg-transparent sm:w-1/3 hover:bg-primary-500 hover:text-white'
        onClick={onDecrement}
      >
        <Minus className='h-3 w-3 sm:mr-4' />
      </Button>
      <input
        type='text'
        value={value.toString()}
        onChange={onChange}
        className='h-8 w-full border-none bg-transparent text-center text-sm outline-none sm:w-1/3'
        placeholder=''
        name='fontSize'
        id='fontSize'
      />
      <Button
        variant='cta'
        size='icon'
        className='flex h-8 w-full items-center text-gray-700 justify-center rounded-none border-none bg-transparent sm:w-1/3 hover:bg-primary-500 hover:text-white'
        onClick={onIncrement}
      >
        <Plus className='h-3 w-3 sm:ml-4' />
      </Button>
    </div>
  </div>
)

export default FontSizeSelector
