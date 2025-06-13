'use client'

import React, { useState } from 'react'
import { Loader, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import { deleteCustomFields } from '@/lib/crm-services'
import { useIsMobile } from '@/hooks/use-mobile'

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
  const isMobile = useIsMobile()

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
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-end mb-4'>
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
            Deleting a field is not reversible. Are you sure you want to delete this field?
          </p>
        </div>
        
        <div className='flex items-center justify-center mt-6'>
          <Button
            className='bg-[#EB0004] text-white hover:bg-red-600'
            variant='cta'
            size='cta'
            disabled={isSubmitting}
            onClick={handleDelete}
          >
            {isSubmitting ? <Loader className='animate-spin' /> : 'Delete Field'}
          </Button>
        </div>
      </div>
    </div>
  )
}
