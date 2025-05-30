'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { cn } from '@/lib/classMerge'

interface IModalProps {
  onClose: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleSubmit: (name: string) => Promise<any> | void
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
  const [error, setError] = useState<string | null>(null)

  // Update the value if initialValue changes
  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  // Use a stable reference to the onClose function
  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      onClose()
    }
  }, [onClose, isSubmitting])

  const handleSubmitAction = async (e: React.MouseEvent) => {
    e.preventDefault() // Prevent default behavior
    e.stopPropagation() // Stop event propagation
    
    if (value.trim().length === 0) return;
    
    try {
      setIsSubmitting(true)
      setError(null)
      
      await handleSubmit(value)
      
      // The parent component will handle closing the modal
    } catch (error) {
      console.error('Error submitting form:', error)
      setError("An error occurred. Please try again.")
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
    if (error) setError(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation()
    if (e.key === 'Enter' && !isSubmitting && value.trim().length > 0) {
      e.preventDefault()
      handleSubmitAction(e as unknown as React.MouseEvent)
    }
  }

  const isEditMode = mode === 'edit'
  const title = isEditMode ? 'Rename Brand Kit' : 'Create New Brand Kit'
  const description = isEditMode 
    ? 'Change the name of your brand kit' 
    : 'Create Brand Kits for your agencies'
  const buttonLabel = isEditMode ? 'Rename' : 'Create'

  return (
    <Modal title={title} onClose={handleClose}>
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
            'w-full rounded-xl border border-[#EAECF2] bg-transparent bg-white py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500',
            error ? 'border-red-500' : ''
          )}
          name='create-brandkit'
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={isSubmitting}
          id='create-brand-kit-input'
          autoFocus
        />
        
        {error && (
          <p className='mt-2 text-sm text-red-500'>{error}</p>
        )}

        <Button
          variant='cta'
          size='cta'
          className='float-right mt-6 rounded-full bg-blue-500 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-blue-700'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length === 0}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : buttonLabel}
        </Button>
      </div>
    </Modal>
  )
}