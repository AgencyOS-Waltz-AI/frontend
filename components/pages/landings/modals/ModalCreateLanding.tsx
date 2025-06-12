'use client'

import React, { useRef, useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Folder, Loader } from 'lucide-react'
import anime from 'animejs'

interface IModalProps {
  onClose: () => void
  handleSubmit: (name: string) => void | Promise<void>
}

export default function ModalCreateLanding({
  onClose,
  handleSubmit
}: IModalProps) {
  const [value, setValue] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string>('')
  const inputWrapperRef = useRef<HTMLInputElement>(null)

  const maxLength = 50
  const validPageNameRegex = /^[a-zA-Z0-9_-]*$/

  const validatePageName = (name: string): string => {
    if (name.length > maxLength) {
      return `Page name must be ${maxLength} characters or less`
    }
    if (!validPageNameRegex.test(name)) {
      return 'Page name can only contain letters, numbers, hyphens, and underscores'
    }
    if (name.trim().length === 0) {
      return 'Page name cannot be empty'
    }
    return ''
  }

  const shakeInput = () => {
    if (inputWrapperRef.current) {
      anime({
        targets: inputWrapperRef.current,
        translateX: [0, 10, -10, 10, -10, 0],
        duration: 300,
        easing: 'easeInOutQuad'
      })
    }
  }

  const startSubmitting = () => setIsSubmitting(true)

  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    const validationError = validatePageName(value)
    if (validationError) {
      setError(validationError)
      shakeInput()
      return
    }
    setError('')
    startSubmitting()
    try {
      await handleSubmit(value.trim())
      onClose()
    } catch (err) {
      setError('An error occurred while creating the page')
      shakeInput()
    } finally {
      endSubmitting()
    }
  }
  return (
    <Modal TitleIcon={Folder} title='Create a new web page' onClose={onClose}>
      <div>
        <div ref={inputWrapperRef}>
          <Input
            id={'create-landing-modal-input'}
            type={'text'}
            value={value}
            onChange={(value: string) => setValue(value)}
            placeholder='eg. Brand Name'
            name={'create-landing'}
            label='Web Page Name'
            disabled={isSubmitting}
            error={error}
            className={!!error ? `border-2 border-red-400` : ``}
          />
        </div>
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 duration-100 ease-in-out hover:bg-ui-darkGray hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length === 0}
        >
          {isSubmitting ? (
            <Loader className='animate-spin' />
          ) : (
            'Create Web Page'
          )}
        </Button>
      </div>
    </Modal>
  )
}
