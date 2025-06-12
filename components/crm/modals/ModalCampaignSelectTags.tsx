'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { TagSelector } from '../TagSelector'
import { useCRM } from '@/context/crm-context/CRMContext'

interface IModalProps {
  onClose: () => void
  tagsType: 'SET_CAMPAIGN_INCLUDED_TAGS' | 'SET_CAMPAIGN_EXCLUDED_TAGS'
}

interface Tag {
  id: string
  name: string
}

export default function ModalCompaignSelectedTags({
  tagsType,
  onClose
}: IModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)

  const { crmState, crmDispatch } = useCRM()
  const [selectedTags, setSelectedTags] = React.useState<Tag[]>([])

  React.useEffect(() => {
    setSelectedTags(tagsType === 'SET_CAMPAIGN_INCLUDED_TAGS' ? crmState?.campaignIncludedTags || [] : crmState?.campaignExcludedTags || [])
  }, [])

  const startLoading = () => {
    setIsSubmitting(true)
  }
  const endLoading = () => {
    setIsSubmitting(false)
  }

  const handleSubmitAction =  () => {
    startLoading()
    handleSubmit()
    endLoading()
  }

  const handleSubmit = () => {
    if (tagsType === 'SET_CAMPAIGN_INCLUDED_TAGS') {
      crmDispatch({
        type: 'SET_CAMPAIGN_INCLUDED_TAGS',
        payload: { campaignIncludedTags: selectedTags || [] }
      })
    } else {
      crmDispatch({
        type: 'SET_CAMPAIGN_EXCLUDED_TAGS',
        payload: { campaignExcludedTags: selectedTags || [] }
      })
    }
    onClose()
  }

  return (
    <Modal headerClassName='' onClose={onClose}>
      <div className='flex flex-col space-y-4 text-center'>
        <p className='text-base font-semibold text-[#363636] lg:text-xl'>
          Select the tags you want to{' '}
          {tagsType === 'SET_CAMPAIGN_INCLUDED_TAGS' ? 'include' : 'exclude'}
        </p>

        {/* Scrollable list container */}
        <div className="min-h-[200px]">
          <TagSelector
            selectedTags={selectedTags}
            onTagSelect={setSelectedTags}
            tagsList={crmState?.tags_list || []}
          />
        </div>
      </div>

      <div className='mt-10 flex items-center justify-center space-x-2'>
        <Button
          variant={'cta'}
          size={'cta'}
          className='mt-6 w-48 bg-[#2E6CFF] py-3 text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Submit'}
        </Button>

        <Button
          className='mt-6 w-48 border border-gray-200 bg-white py-3 text-[#646363]'
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={onClose}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Cancel'}
        </Button>
      </div>
    </Modal>
  )
}
