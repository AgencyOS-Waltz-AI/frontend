'use client'

import React, { useState, useEffect } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { cn } from '@/lib/classMerge'

interface IModalProps {
  onClose: () => void
  handleSubmit: (name: string) => void | Promise<void>
  mode?: 'create' | 'edit'
  initialValue?: string
  brandId?: string
}

export default function CreateBrandkitModal({
  onClose,
  handleSubmit,
  mode = 'create',
  initialValue = '',
  brandId
}: IModalProps) {
  const [value, setValue] = useState<string>(initialValue)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Update the value if initialValue changes
  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  const startSubmitting = () => setIsSubmitting(true)
  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    startSubmitting()
    await handleSubmit(value)
    endSubmitting()
    onClose()
  }

  const isEditMode = mode === 'edit'
  const title = isEditMode ? 'Rename Brand Kit' : 'Create New Brand Kit'
  const description = isEditMode 
    ? 'Change the name of your brand kit' 
    : 'Create Brand Kits for your agencies'
  const buttonLabel = isEditMode ? 'Rename' : 'Create'

  return (
    <Modal title={title} onClose={onClose}>
      <div className='px-1'>
        <p className='mb-6 text-sm font-medium text-[#646363]'>
          {description}
        </p>

        <label
          htmlFor='create-brand-kit-input'
          className='mb-2 block text-sm font-semibold text-[#1D2126]'
        >
          {isEditMode ? 'New Name' : 'Brand Kit Name'}
        </label>

        <input
          type='text'
          placeholder='Enter name'
          className={cn(
            'w-full rounded-xl border border-[#EAECF2] bg-transparent bg-white py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500'
          )}
          name='create-brandkit'
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={isSubmitting}
          id='create-brand-kit-input'
        />

        <Button
          variant='cta'
          size='cta'
          className='float-right mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-blue-700'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length === 0}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : buttonLabel}
        </Button>
      </div>
    </Modal>
  )
}