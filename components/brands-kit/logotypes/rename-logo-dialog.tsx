'use client'

import React, { useEffect, useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { cn } from '@/lib/classMerge'
import type { Logo } from './logotypes-section'

interface RenameLogoDialogProps {
  open: boolean
  logo: Logo | null
  onOpenChange: (open: boolean) => void
  onRename: (logoId: string, newName: string) => void | Promise<void>
}

export function RenameLogoDialog({
  open,
  logo,
  onOpenChange,
  onRename
}: RenameLogoDialogProps) {
  const [value, setValue] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (logo) {
      setValue(logo.name)
    }
  }, [logo])

  const startSubmitting = () => setIsSubmitting(true)
  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    if (!logo) return
    startSubmitting()
    await onRename(logo.id, value.trim())
    endSubmitting()
    onOpenChange(false)
  }

  if (!open) return null

  return (
    <Modal title='Rename Logotype' onClose={() => onOpenChange(false)}>
      <div className='px-1'>
        <p className='text-sm text-[#646363] font-medium mb-6'>
          Enter the correct name of your image file
        </p>

        <label
          htmlFor='rename-logotype-input'
          className='text-sm font-semibold text-[#1D2126] block mb-2'
        >
          New Name
        </label>

        <input
          type='text'
          placeholder='Placeholder'
          className={cn(
            'w-full bg-transparent py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500 rounded-xl bg-white border border-[#EAECF2]'
          )}
          name='rename-logotype'
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={isSubmitting}
        />

        <Button
          variant='cta'
          size='cta'
          className='float-right mt-6 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm font-medium shadow-md transition'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length === 0}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Rename'}
        </Button>
      </div>
    </Modal>
  )
}

