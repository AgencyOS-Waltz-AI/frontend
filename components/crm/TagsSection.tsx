import { Info } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'
import { AddTagModal } from './AddTagModal'

export function TagsSection() {
  const { crmState, crmDispatch } = useCRM()

  const handleAddTag = () => {
    crmDispatch({ type: 'SET_IS_ADDING_TAG_MODAL', payload: true })
  }

  return (
    <div className='space-y-8 border-t border-gray-200 pt-8'>
      <div>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <h3 className='text-[15px] font-medium text-gray-900'>Tags</h3>
            <Info className='h-5 w-5 text-gray-400' />
          </div>
          <button
            type='button'
            onClick={handleAddTag}
            className='flex items-center gap-2 text-[15px] font-medium text-[#2E6CFF]'
          >
            <span className='text-xl'>+</span> Add new tag
          </button>
        </div>
      </div>

      {crmState.isAddingTagModal && (
        <AddTagModal
          onClose={() =>
            crmDispatch({ type: 'SET_IS_ADDING_TAG_MODAL', payload: false })
          }
        />
      )}
    </div>
  )
}
