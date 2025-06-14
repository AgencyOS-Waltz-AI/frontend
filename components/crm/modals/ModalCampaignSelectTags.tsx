'use client'

import * as React from 'react'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { TagSelector } from '../TagSelector'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useIsMobile } from '@/hooks/use-mobile'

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
  const isMobile = useIsMobile()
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
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>
            {tagsType === 'SET_CAMPAIGN_INCLUDED_TAGS' ? 'Include Tags' : 'Exclude Tags'}
          </h3>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500">
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>

        <div className='flex flex-col space-y-4'>
          <p className='text-base font-medium text-[#363636]'>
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

        <div className='flex justify-end md:justify-end mt-6'>
          <Button
            type="button"
            variant={'cta'}
            size={'cta'}
            className="rounded-[50px] bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white"
            onClick={handleSubmitAction}
            disabled={isSubmitting}
          >
            {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Apply'}
          </Button>
        </div>
      </div>
    </div>
  )
}
