'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'

interface IModalProps {
  onEdit: () => void
  onClose: () => void
  handleSubmit: () => void | Promise<void>
  total: number | string
}

export default function ModalStartCompaign({
  onClose,
  onEdit,
  handleSubmit = () => {},
  total
}: IModalProps) {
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
        <p className='text-base font-semibold text-[#363636] lg:text-xl'>
          Are you sure you want to start this campaign?
        </p>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          <span className='text-[#2E6CFF]'>
            {total || 1} {total === 1 ? 'customer' : 'customers'}
          </span>{' '}
          will receive this email.
        </p>
        <p className='text-sm font-medium text-[#646363]'>
          This action cannot be undone. The email will be sent in 10 seconds.
        </p>
      </div>
      <div className='flex items-center justify-center space-x-2'>
        <Button
          variant={'cta'}
          size={'cta'}
          className='mt-6 flex w-48 items-center justify-center bg-[#2E6CFF] py-3 text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader className='animate-spin' />
          ) : (
            'Start Campaign'
          )}
        </Button>

        <Button
          className='mt-6 flex w-48 items-center justify-center border border-gray-200 bg-white py-3 text-[#646363]'
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={onEdit}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Edit'}
        </Button>
      </div>
    </Modal>
  )
}
