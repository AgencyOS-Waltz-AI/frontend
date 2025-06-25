import React from 'react'
import { X } from 'lucide-react'
import { FilterValue } from './types'

interface ValuesInputProps {
  values: FilterValue[]
  onUpdate: (values: FilterValue[]) => void
}

export const ValuesInput: React.FC<ValuesInputProps> = ({ values, onUpdate }) => (
  <div className='relative w-[180px]'>
    <div className='scrollbar-none-custom flex overflow-x-auto whitespace-nowrap rounded-md border border-input bg-white p-1 [&::-webkit-scrollbar]:hidden'>
      {values.map((value, valueIndex) => (
        <div
          key={valueIndex}
          className='mr-1 inline-flex shrink-0 items-center gap-1 rounded-[4px] bg-[#4B4E52] px-2 py-1'
        >
          <span className='text-sm text-white'>{value.value}</span>
          <button
            onClick={() => {
              const newValues = values.filter((_, idx) => idx !== valueIndex)
              onUpdate(newValues)
            }}
            className='text-white hover:text-gray-200'
          >
            <X className='h-3 w-3' />
          </button>
        </div>
      ))}
      <input
        type='text'
        className='min-w-[60px] flex-shrink bg-transparent px-1 py-0.5 text-sm outline-none placeholder:text-muted-foreground'
        placeholder={values.length === 0 ? 'Enter value' : ''}
        onKeyDown={e => {
          if (e.key === 'Enter' && e.currentTarget.value.trim()) {
            e.preventDefault()
            const newValue = e.currentTarget.value.trim()
            onUpdate([...values, { value: newValue, label: newValue }])
            e.currentTarget.value = ''
          }
        }}
      />
    </div>
  </div>
)