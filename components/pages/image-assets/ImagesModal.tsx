'use client'

import React, { useEffect, useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'

interface ImagesModalProps {
  onClose: () => void
  title: string
  label: string
  placeholder?: string
  onSubmit: (value: string) => void
  submitLabel?: string
  cancelLabel?: string
  cancelBtn?: boolean
  value?: string
}

const ImagesModal: React.FC<ImagesModalProps> = ({
  onClose,
  title,
  label,
  placeholder = '',
  onSubmit,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
  cancelBtn,
  value
}) => {
  const [inputValue, setInputValue] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (value) {
      setInputValue(value)
    }
  }, [value])
  const handleSubmit = async () => {
    if (inputValue.trim()) {
      setIsSubmitting(true)
      await onSubmit(inputValue)
      setIsSubmitting(false)
      setInputValue('')
      onClose()
    }
  }

  const handleInputChange = (value: string) => {
    // Only allow letters, numbers, and spaces
    const sanitizedValue = value.replace(/[^a-zA-Z0-9\s]/g, '');
    setInputValue(sanitizedValue);
    if (sanitizedValue.length > 30) {
      setError('Folder name cannot exceed 30 characters.');
    } else {
      setError('');
    }
  }


  return (
    <Modal onClose={onClose} title={title}>
      <div onMouseDown={e => e.stopPropagation()}>
      <Input
        name='image-modal'
        id='image-modal-input'
        type='text'
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        className='w-full'
        label={label}
        disabled={isSubmitting}
      />
      {error && <p className='mt-1 text-sm text-red-500'>{error}</p>}
      <div className='mt-6 flex justify-end gap-3'>
        {cancelBtn && (
          <Button
            variant='ghost'
            onClick={onClose}
            className='w-[132px] rounded-full bg-[#EAF0FF] py-3 text-[#2E6CFF]'
          >
            {cancelLabel}
          </Button>
        )}
        <Button
          variant='primary'
          onClick={handleSubmit}
          disabled={isSubmitting || !inputValue.trim() || !!error} // add `!!error` here
          className='flex w-[132px] items-center justify-center rounded-full py-3 bg-[#FE6434]'
        >
          {isSubmitting ? <Loader className='animate-spin' /> : submitLabel}
        </Button>
      </div>
    </div>
    </Modal>
  )
}

export default ImagesModal