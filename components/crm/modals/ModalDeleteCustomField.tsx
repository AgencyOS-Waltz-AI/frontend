'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { deleteCustomFields } from '@/lib/crm-services'

interface ModalDeleteCustomFieldProps {
  onClose: () => void
  customFieldId: string | null
  onDeleted?: () => Promise<void>
}

export default function ModalDeleteCustomField({
  onClose,
  customFieldId,
  onDeleted
}: ModalDeleteCustomFieldProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleDelete = async () => {
    try {
      setIsSubmitting(true)
      await deleteCustomFields(customFieldId as string)
      onDeleted?.()
      onClose()
    } catch (error) {
      console.error('Error deleting field:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal onClose={onClose}>
      <div className='text-center'>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          Delete field
        </p>
        <p className='text-sm font-medium text-[#646363]'>
          Deleting a field is not reversible. Are you sure you want to delete this field?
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
          {isSubmitting ? <Loader className='animate-spin' /> : 'Delete field'}
        </Button>
      </div>
    </Modal>
  )
}
