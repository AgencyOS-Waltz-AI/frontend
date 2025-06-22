'use client'

import { useState } from 'react'
import Modal from '@/components/shared/Modal'
import { X, Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/classMerge'

interface ActionModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
  title: string
  description: React.ReactNode
  actionLabel: string | React.ReactNode
  variant?: 'delete' | 'share'
  actionColor?: string
}

export default function ActionModal({
  onClose,
  handleSubmit,
  title,
  description,
  actionLabel,
  variant,
  actionColor
}: ActionModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitAction = async () => {
    setIsSubmitting(true)
    await handleSubmit()
    setIsSubmitting(false)
  }

  return (
    <Modal onClose={onClose}>
      <div className='-mt-5'>
        <h2 className='mb-2 text-center text-lg font-semibold text-[#363636] md:text-xl'>
          {title}
        </h2>

        <p className='text-center text-sm text-gray-500'>{description}</p>
      </div>

      <div className='mb-5 mt-9 flex justify-center'>
        <Button
          className={cn(
            'rounded-full px-6 py-2 text-sm font-medium',
            variant === 'delete'
              ? 'bg-[#EA4335] text-white hover:bg-red-600'
              : 'bg-orange-500 text-white hover:bg-orange-600',
            actionColor && 'bg-[${actionColor}]'
          )}
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={handleSubmitAction}
        >
          {isSubmitting ? (
            <Loader className='h-4 w-4 animate-spin' />
          ) : (
            actionLabel
          )}
        </Button>
      </div>
    </Modal>
  )
}
