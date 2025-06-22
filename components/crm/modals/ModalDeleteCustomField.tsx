'use client'

import React, { useState } from 'react'
import { Loader, X } from 'lucide-react'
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
    <div className='fixed inset-0 z-[999] flex items-end justify-center bg-black bg-opacity-50 md:items-center'>
      <div className='max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4 sm:p-6 md:max-w-[600px] md:rounded-2xl'>
        <div className='mb-4 flex w-full items-center justify-end'>
          <button
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>

        <div className='text-center'>
          <p className='mb-3 text-base font-semibold text-[#1D2126] lg:text-xl'>
            Delete field
          </p>
          <p className='text-sm font-medium text-[#5C6167]'>
            Deleting a field is not reversible. Are you sure you want to delete
            this field?
          </p>
        </div>

        <div className='mt-6 flex items-center justify-center space-x-4'>
          <Button
            className='min-w-[140px] border border-gray-300 bg-white text-gray-800 hover:bg-gray-100'
            variant='outline'
            size='cta'
            disabled={isSubmitting}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className='bg-[#EB0004] text-white hover:bg-red-600'
            variant='cta'
            size='cta'
            disabled={isSubmitting}
            onClick={handleDelete}
          >
            {isSubmitting ? (
              <Loader className='animate-spin' />
            ) : (
              'Delete Field'
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
