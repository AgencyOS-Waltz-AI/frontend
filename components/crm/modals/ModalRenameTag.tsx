'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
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
    <Modal title="Rename Tag" onClose={onClose}>
      <div>
        <Input
          id="rename-tag-input"
          type="text"
          value={value}
          onChange={(val: string) => setValue(val)}
          placeholder="Type new tag name"
          name="rename-tag"
          label="Tag name"
          className='mb-4 w-full rounded border p-2 placeholder:text-neutral-500 bg-white'
          disabled={isSubmitting}
        />
        <Button
          variant="cta"
          size="cta"
          className="float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white"
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length <= 0}
        >
          {isSubmitting ? <Loader className="animate-spin h-4 w-4" /> : 'Rename'}
        </Button>
      </div>
    </Modal>
  )
}
