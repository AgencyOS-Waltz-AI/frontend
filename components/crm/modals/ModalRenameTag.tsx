'use client'

import React, { useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader, X } from 'lucide-react'
import { updateTag } from '@/lib/crm-services'

interface ModalRenameTagProps {
  onClose: () => void
  tagId: string
  initialValue: string
  onRenamed?: () => Promise<void>
}

export default function ModalRenameTag({ onClose, tagId, initialValue, onRenamed }: ModalRenameTagProps) {
  const [value, setValue] = useState<string>(initialValue)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitAction = async () => {
    setIsSubmitting(true)
    try {
      await updateTag(tagId, { name: value })
      onRenamed?.()
      onClose()
    } catch (error) {
      console.error('Error updating tag:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-between mb-6'>
          <h3 className='text-xl font-semibold text-gray-900'>Rename Tag</h3>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
        
        <div>
          <Input
            id="rename-tag-input"
            type="text"
            value={value}
            onChange={(val: string) => setValue(val)}
            placeholder="Type new tag name"
            name="rename-tag"
            label="Tag name"
            labelClassName='text-[#1D2126] text-sm font-semibold'
            className='mb-4 w-full rounded border border-[#D3D6DA] p-2 placeholder:text-[#9BA2AB] bg-white'
            disabled={isSubmitting}
          />
          
          <div className='flex justify-between md:justify-end mt-6'>
            <button
              type='button'
              onClick={onClose}
              className='md:hidden rounded-[50px] border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50'
            >
              Cancel
            </button>
            <Button
              variant="orange"
              size="cta"
              className="rounded-[50px] bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white"
              onClick={handleSubmitAction}
              disabled={isSubmitting || value.trim().length <= 0}
            >
              {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Rename'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
