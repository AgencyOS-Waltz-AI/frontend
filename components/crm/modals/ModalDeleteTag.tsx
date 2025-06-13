'use client'

import React, { useState } from 'react'
import { Loader, X } from 'lucide-react'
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
          <p className='mb-3 text-base font-bold text-[#1D2126] lg:text-xl'>
            Are you sure you want to delete tag?
          </p>
          <p className='text-sm font-medium text-[#5C6167]'>
            Deleting a tag is not reversible. Are you sure you want to delete this tag?
          </p>
        </div>
        
        <div className='flex items-center justify-center mt-6'>
          <div className='flex gap-3 w-full justify-between md:justify-center'>
            <Button
              className='md:hidden rounded-[50px] border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50'
              variant='ghost'
              size='cta'
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              className='rounded-[50px] bg-[#EB0004] text-white hover:bg-red-600'
              variant='cta'
              size='cta'
              disabled={isSubmitting}
              onClick={handleDelete}
            >
              {isSubmitting ? <Loader className='animate-spin' /> : 'Delete tag'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
