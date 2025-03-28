'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Check, Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useCRM } from '@/context/crm-context/CRMContext'

interface IModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
}

export default function ModalSuccessCompaign({
  onClose,
  handleSubmit = () => {}
}: IModalProps) {
  const { crmDispatch } = useCRM()
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const startLoading = () => {
    setIsSubmitting(true)
  }
  const endLoading = () => {
    setIsSubmitting(false)
  }
  const handleSubmitAction = async () => {
    startLoading()
    await handleSubmit()
    endLoading()
  }
  return (
    <Modal headerClassName='' onClose={onClose}>
      <div className='-mt-8 text-center'>
        <div className='mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#749E13] text-white'>
          <Check size={20} />
        </div>
        <p className='text-base font-semibold text-[#363636] lg:text-xl'>
          Your campaign has been successfully started!
        </p>

        <p className='text-sm font-medium text-[#646363]'>
          You can track campaign progress from{' '}
          <span
            onClick={() => {
              crmDispatch({
                type: 'SET_SUCCESS_COMPAIGN_MODAL',
                payload: false
              })
              crmDispatch({ type: 'SET_DETAIL_COMPAIGN_SCREEN', payload: true })
            }}
            className='cursor-pointer text-[#2E6CFF]'
          >
            details
          </span>
        </p>
      </div>
      <div className='flex items-center justify-center space-x-2'>
        <Button
          variant={'cta'}
          size={'cta'}
          className='mt-6 w-48 flex items-center justify-center bg-[#2E6CFF] py-3 text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Go to CRM'}
        </Button>
      </div>
    </Modal>
  )
}
