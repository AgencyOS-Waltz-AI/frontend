'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader, PencilLine } from 'lucide-react'

interface IModalProps {
  onClose: () => void
  handleSubmit: (name: string) => void | Promise<void>
  currentName: string
}

export default function ModalRenameLanding({
  onClose,
  handleSubmit,
  currentName
}: IModalProps) {
  const [value, setValue] = useState<string>(currentName || '')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const startSubmitting = () => setIsSubmitting(true)
  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    if (value.trim() === currentName.trim()) {
      onClose()
      return
    }
    startSubmitting()
    await handleSubmit(value)
    endSubmitting()
    onClose()
  }

  return (
    <Modal TitleIcon={PencilLine} title='Rename landing page' onClose={onClose}>
      <div>
        <Input
          id={'rename-landing-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder='eg. Brand Name'
          name={'rename-landing'}
          label='New Landing Name'
          disabled={isSubmitting}
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 duration-100 ease-in-out hover:bg-ui-darkGray hover:text-white'
          onClick={handleSubmitAction}
          disabled={
            isSubmitting ||
            value.trim().length <= 0 ||
            value.trim() === currentName.trim()
          }
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Save'}
        </Button>
      </div>
    </Modal>
  )
}
