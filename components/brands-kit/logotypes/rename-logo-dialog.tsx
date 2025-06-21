'use client'

import React, { useEffect, useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { cn } from '@/lib/classMerge'
import { Logo } from './types'
interface RenameLogoDialogProps {
  open: boolean
  logo: Logo | null
  onOpenChange: (open: boolean) => void
  onRename: (logo: Logo, newName: string) => void | Promise<void>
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
      setValue(logo.name.split('.')[0])
    }
  }, [logo])

  const startSubmitting = () => setIsSubmitting(true)
  const endSubmitting = () => setIsSubmitting(false)

  const handleSubmitAction = async () => {
    if (!logo) return
    startSubmitting()
    await onRename(logo, value.trim())
    endSubmitting()
    onOpenChange(false)
  }

  if (!open) return null

  return (
    <Modal title='Rename Logotype' onClose={() => onOpenChange(false)}>
      <div className='px-1'>
        <p className='mb-6 text-sm font-medium text-[#646363]'>
          Enter the correct name of your image file
        </p>

        <label
          htmlFor='rename-logotype-input'
          className='mb-2 block text-sm font-semibold text-[#1D2126]'
        >
          New Name
        </label>

        <input
          type='text'
          placeholder='Placeholder'
          className={cn(
            'w-full rounded-xl border border-[#EAECF2] bg-transparent bg-white py-3 pl-2.5 pr-4 text-base font-medium outline-none focus:border-blue-500'
          )}
          name='rename-logotype'
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={isSubmitting}
        />

        <Button
          variant='cta'
          size='cta'
          className='float-right mt-6 rounded-full bg-primary-500 px-6 py-2 text-sm font-medium text-white shadow-md transition hover:bg-primary-600'
          onClick={handleSubmitAction}
          disabled={isSubmitting || value.trim().length === 0}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Rename'}
        </Button>
      </div>
    </Modal>
  )
}
