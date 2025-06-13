'use client'

import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useIsMobile } from '@/hooks/use-mobile'

interface IModalProps {
  onClose: () => void
}

export default function ModalGetCampaignName({
  onClose
}: IModalProps) {
  const [value, setValue] = useState<string>('')
  const navigate = useRouter()
  const { crmDispatch } = useCRM()
  const isMobile = useIsMobile()

  const [isSubmitting, setIsSubmitting] = useState(false)

  const startSubmitting = () => setIsSubmitting(true)

  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    startSubmitting()
    crmDispatch({ type: 'SET_IS_TEMPLATE_NAME', payload: value })
    crmDispatch({ type: 'SET_BUILDER_LOADING', payload: true })
    const globalLoader = document.createElement('div')
    globalLoader.id = 'global-navigation-loader'
    globalLoader.className =
      'fixed inset-0 z-[9999] flex h-screen w-full items-center justify-center bg-white bg-opacity-80'
    globalLoader.innerHTML = `
      <div class="h-32 w-32 animate-spin rounded-full border-b-2 border-t-2 border-blue-500"></div>
    `
    document.body.appendChild(globalLoader)
    endSubmitting()
    navigate.push('/crm/builder')
    onClose()
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Campaign Name</h3>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
        
        <div>
          <Input
            id={'create-tag-modal-input'}
            type={'text'}
            value={value}
            onChange={(value: string) => setValue(value)}
            placeholder='Type name here'
            name={'create-tag'}
            label='Name'
            className='text-sm text-[#9BA2AB] bg-white border border-[#D3D6DA] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FE6434] hover:border-[#FE6434]'
            labelClassName='text-sm text-[#1D2126]'
            disabled={isSubmitting}
          />
          
           
            <Button
              variant={'orange'}
              size={'cta'}
              className='float-end mt-6 bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
              onClick={handleSubmitAction}
              disabled={isSubmitting || value.trim().length <= 0}
            >
              {isSubmitting ? <Loader className='animate-spin' /> : 'Create'}
            </Button>
          </div>
        </div>
    </div>
  )
}
