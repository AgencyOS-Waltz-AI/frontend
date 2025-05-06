'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'

interface IModalProps {
  onClose: () => void
  // handleSubmit: (name: string) => void | Promise<void>
}

export default function ModalGetCampaignName({
  onClose
  // handleSubmit
}: IModalProps) {
  const [value, setValue] = useState<string>('')
  const navigate = useRouter()
  const { crmDispatch } = useCRM()

  const [isSubmitting, setIsSubmitting] = useState(false)

  const startSubmitting = () => setIsSubmitting(true)

  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    startSubmitting()
    // await handleSubmit(value)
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
    <Modal title='Campaign Name' onClose={onClose}>
      <div>
        <Input
          id={'create-tag-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder='Type name here'
          name={'create-tag'}
          label='Campaign Name'
          disabled={isSubmitting}
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length <= 0}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Create'}
        </Button>
      </div>
    </Modal>
  )
}
