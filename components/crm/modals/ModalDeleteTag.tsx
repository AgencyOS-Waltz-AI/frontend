'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { deleteTags } from '@/lib/crm-services'

interface ModalDeleteTagProps {
  onClose: () => void
  tagId: string | null
  onDeleted?: () => Promise<void>
}

export default function ModalDeleteTag({
  onClose,
  tagId,
  onDeleted
}: ModalDeleteTagProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDelete = async () => {
    try {
      setIsSubmitting(true)
      await deleteTags([tagId as string])
      onDeleted?.()
      onClose()
    } catch (error) {
      console.error('Error deleting tag:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal onClose={onClose}>
      <div className='text-center'>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          Are you sure you want to delete tag?
        </p>
        <p className='text-sm font-medium text-[#646363]'>
          Deleting a tag is not reversible. Are you sure you want to delete this tag?
        </p>
      </div>
      <div className='flex items-center justify-center'>
        <Button
          className='mt-6 bg-[#E85434] text-white hover:bg-red-600'
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={handleDelete}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Delete tag'}
        </Button>
      </div>
    </Modal>
  )
}
