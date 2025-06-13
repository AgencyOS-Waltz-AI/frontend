import { Info } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'
// import { AddTagModal } from './AddTagModal'

export function TagsSection() {
  const { crmDispatch } = useCRM()

  const handleAddTag = () => {
    crmDispatch({ type: 'SET_IS_ADDING_TAG_MODAL', payload: true })
  }

  return (
    <div className='space-y-8 border-t border-[#E3E5E8] pt-8'>
      <div>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <h3 className='text-[18px] text-[#1D2126] font-bold'>Tags</h3>
            <Info className='h-5 w-5 text-gray-400' />
          </div>
          <button
            type='button'
            onClick={handleAddTag}
            className='flex items-center gap-2 text-[13px] font-medium text-[#5C6167]'
          >
            <span className='text-xl'>+</span> Add Tag
          </button>
        </div>
      </div>
    </div>
  )
}
