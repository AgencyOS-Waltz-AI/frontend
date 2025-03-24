'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'

interface IModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
  title?: string
}

export default function ModalDelete({
  onClose,
  handleSubmit = () => {},
  title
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
    <Modal onClose={onClose}>
      <div className='text-center'>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          Are you sure you want to delete {title}?
        </p>
        <p className='text-sm font-medium text-[#646363]'>
          Deleting a {title} is not reversible. Are you sure you want to delete this
          {title}?
        </p>
      </div>
      <div className='flex items-center justify-center'>
        <Button
          className='mt-6 bg-[#E85434] text-white hover:bg-red-600'
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={handleSubmitAction}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : `Delete ${title}`}
        </Button>
      </div>
    </Modal>
  )
}
