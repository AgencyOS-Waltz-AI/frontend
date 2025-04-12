'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Folder, Loader } from 'lucide-react'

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

  const startSubmitting = () => setIsSubmitting(true)

  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    startSubmitting()
    await handleSubmit(value)
    endSubmitting()
    onClose()
  }

  return (
    <Modal TitleIcon={Folder} title='Create a new web page' onClose={onClose}>
      <div>
        <Input
          id={'create-landing-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder='eg. Brand Name'
          name={'create-landing'}
          label='Web Page Name'
          disabled={isSubmitting}
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 duration-100 ease-in-out hover:bg-ui-darkGray hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length <= 0}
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
