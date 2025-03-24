'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'

interface DeleteModalProps {
  onClose: () => void
  onSubmit: () => void
  type?: 'file' | 'folder';
  title?: string
  confirmLabel?: string
  cancelLabel?: string
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  onClose,
  onSubmit,
  type = 'file',
  title = 'Delete',
  confirmLabel = 'Yes, delete',
  cancelLabel = 'Cancel'
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirm = async () => {
    setIsSubmitting(true)
    await onSubmit()
    setIsSubmitting(false)
    onClose()
  }

  return (
    <Modal onClose={onClose} title={title}>
      <p className='mt-2 text-sm text-gray-600'>
        Are you sure you want to delete this {type}?
      </p>
      <p className='mt-2 text-sm text-gray-600'>
        {' '}
        Deleting this can’t be undone.
      </p>

      <div className='mt-6 flex justify-end gap-3'>
        <Button
          variant='ghost'
          onClick={onClose}
          className='w-[132px] rounded-full bg-[#EAF0FF] py-3 text-[#2E6CFF]'
        >
          {cancelLabel}
        </Button>
        <Button
          variant='primary'
          onClick={handleConfirm}
          disabled={isSubmitting}
          className='flex w-[132px] items-center justify-center rounded-full py-3'
        >
          {isSubmitting ? <Loader className='animate-spin' /> : confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}

export default DeleteModal