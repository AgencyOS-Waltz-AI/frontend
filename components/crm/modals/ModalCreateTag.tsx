'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'

interface IModalProps {
  onClose: () => void
  handleSubmit: (name: string) => void | Promise<void>
}

export default function ModalCreateTag({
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
    <Modal title='Create New Tag' onClose={onClose}>
      <div>
        <Input
          id={'create-tag-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder='Type tag here'
          name={'create-tag'}
          label='Tag name'
          disabled={isSubmitting}
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length <= 0}
        >
          {isSubmitting ? (
            <Loader className='animate-spin' />
          ) : (
            'Create'
          )}
        </Button>
      </div>
    </Modal>
  )
}
