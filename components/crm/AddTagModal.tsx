import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { TagSelector } from './TagSelector'
import { useCRM } from '@/context/crm-context/CRMContext'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import { getAgencyTagsList } from '@/lib/crm-services'

interface AddTagModalProps {
  onClose: () => void
}

interface Tag {
  id: string
  name: string
}

export function AddTagModal({ onClose }: AddTagModalProps) {
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const { crmState,crmDispatch } = useCRM()

  useEffect(() => {
    (async () => {
      const currentUser = await getAgencyUser()
      if (currentUser?.agencyUserId?.id) {
        const payload = {
          agency_user_id: currentUser.agencyUserId.id,
          page: 1,
          items_per_page: 100
        }
        const response = await getAgencyTagsList(payload)
        console.log(response, 'response------------------');
        
        if (response) {
          crmDispatch({
            type: 'SET_TAGS_LIST',
            payload: {
              tags_list: response?.tags || []
            }
          })
        }
      }
    })();
  }, [])

  const handleSubmit = () => {
    crmDispatch({
      type: 'SET_SELECTED_TAGS',
      payload: {
        selectedTags: selectedTags
      }
    })
    onClose()
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'>
      <div className='w-[400px] rounded-[20px] bg-white p-6'>
        <div className='mb-4 flex items-center justify-between'>
          <h2 className='text-lg font-medium'>Add Tag</h2>
          <button
            onClick={onClose}
            className='rounded-full p-1 hover:bg-gray-100'
          >
            <X className='h-4 w-4 text-gray-500' />
          </button>
        </div>

        <div className='mb-4'>
          <label className='mb-1.5 block text-sm text-gray-700'>
            Select from existing tag
          </label>
          <TagSelector
            selectedTags={selectedTags}
            onTagSelect={setSelectedTags}
            tagsList={crmState.tags_list}
          />
        </div>

        <button className='mb-4 flex items-center text-sm font-medium text-[#2E6CFF]'>
          <span className='mr-2 text-lg'>+</span>
          Create new tag
        </button>

        <div className='flex justify-end'>
          <button
            type='button'
            onClick={handleSubmit}
            className='rounded-[50px] bg-[#2E6CFF] px-4 py-2 text-sm font-medium text-white hover:bg-blue-600'
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}
