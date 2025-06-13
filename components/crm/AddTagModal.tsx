import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { TagSelector } from './TagSelector'
import { useCRM } from '@/context/crm-context/CRMContext'
import { getAgencyUser } from '@/app/(main)/agency/(auth)/helper'
import { getAgencyTagsList } from '@/lib/crm-services'
import ModalSimpleCreateTag from './modals/ModalSimpleCreateTag'

interface AddTagModalProps {
  onClose: () => void
}

interface Tag {
  id: string
  name: string
}

export function AddTagModal({ onClose }: AddTagModalProps) {
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const [createTagModal, setCreateTagModal] = useState(false)
  const { crmState, crmDispatch } = useCRM()
  const [isLoading, setIsLoading] = useState(false)
  const [tagCreated, setTagCreated] = useState(false)

  useEffect(() => {
      (async () => {
      setIsLoading(true)
      const currentUser = getAgencyUser()
      if (currentUser?.agencyUserId?.id) {
        const payload = {
          agency_user_id: currentUser.agencyUserId.id,
          page: 1,
          items_per_page: 100
        }
        const response = await getAgencyTagsList(payload)
        if (response) {
          setIsLoading(false)
          crmDispatch({
            type: 'SET_TAGS_LIST',
            payload: {
              tags_list: response?.tags || []
            }
          })
          setTagCreated(false)
        }
        else {
          setIsLoading(false)
          setTagCreated(false)
        }
      }
    })()
  }, [tagCreated])

  const handleSubmit = () => {
    crmDispatch({
      type: 'SET_SELECTED_TAGS',
      payload: {
        selectedTags: selectedTags
      }
    })
    onClose()
  }

  if(createTagModal) {
    return (
      <ModalSimpleCreateTag
        onClose={() => setCreateTagModal(false)}
        onCreated={async () => {
          setCreateTagModal(false)
          setTagCreated(true)
        }}
      />
    )
  }
  

  return (
    <div className='fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50'>
      <div className='w-full md:w-[400px] rounded-t-[20px] md:rounded-[20px] bg-white p-6 max-h-[90vh] overflow-y-auto'>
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
          <label className='mb-1.5 block text-sm text-[#1D2126] font-medium'>
            Select from existing tag
          </label>
          <TagSelector
            selectedTags={selectedTags}
            onTagSelect={setSelectedTags}
            tagsList={crmState.tags_list}
            isLoading={isLoading}
          />
        </div>

        <button
          onClick={() => setCreateTagModal(true)}
          type='button'
          className='mb-4 flex items-center text-sm font-medium text-[#5C6167]'
        >
          <span className='mr-2 text-lg'>+</span>
          Create new tag
        </button>

        <div className='flex justify-between md:justify-end'>
          <button
            type='button'
            onClick={onClose}
            className='md:hidden rounded-[50px] text-[#5C6167] border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50'
          >
            Cancel
          </button>
          <button
            type='button'
            onClick={handleSubmit}
            className='rounded-[50px] bg-[#FE6434] px-4 py-2 text-sm font-medium text-white hover:bg-[#FE6434]/90'
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  )
}
