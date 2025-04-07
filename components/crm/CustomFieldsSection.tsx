import { Info } from 'lucide-react'

interface CustomFieldsSectionProps {
  onAddField: () => void
}

export function CustomFieldsSection({ onAddField }: CustomFieldsSectionProps) {
  return (
    <div>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <h3 className='text-[15px] font-medium text-gray-900'>
            Custom Fields
          </h3>
          <Info className='h-5 w-5 text-gray-400' />
        </div>
        <button
          type='button'
          onClick={onAddField}
          className='flex items-center gap-2 text-[15px] font-medium text-[#2E6CFF]'
        >
          <span className='text-xl'>+</span> Create new Field
        </button>
      </div>
    </div>
  )
}
