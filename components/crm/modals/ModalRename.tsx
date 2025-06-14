'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
import { useCRM } from '@/context/crm-context/CRMContext'

interface IModalProps {
  onClose: () => void
  handleSubmit: (name: string) => void | Promise<void>
  title: string
  label: string
  name: string
  placeholder: string
}

export default function ModalRename({
  onClose,
  handleSubmit,
  title,
  label,
  name,
  placeholder
}: IModalProps) {
  const { crmState } = useCRM()
  const [value, setValue] = useState<string>(crmState.tempStoreRename || '')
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
    <Modal title={title} onClose={onClose}>
      <div>
        <Input
          id={'create-tag-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder={placeholder}
          name={name}
          label={label}
          disabled={isSubmitting}
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 bg-[#FE6434] text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length <= 0}
        >
          {isSubmitting ? (
            <Loader className='animate-spin' />
          ) : (
            'Rename'
          )}
        </Button>
      </div>
    </Modal>
  )
}
