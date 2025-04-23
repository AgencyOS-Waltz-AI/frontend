'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader, Mail } from 'lucide-react'
import { deleteSenderEmail } from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'

interface ModalDeleteEmailProps {
  onClose: () => void
  initialValue: string
  emailId: string
  onSuccess?: () => void
  fetchEmailCredits: () => void
}

export default function ModalDeleteEmail({
  onClose,
  initialValue,
  emailId,
  onSuccess,
  fetchEmailCredits
}: ModalDeleteEmailProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmitAction = async () => {
    setIsSubmitting(true)
    try {
      const response = await deleteSenderEmail(emailId)

      if (response?.error) {
        toast({
          title: 'Error',
          description: response.error || 'Failed to delete email',
          variant: 'destructive'
        })
        return
      }

      fetchEmailCredits()

      toast({
        title: 'Success',
        description: 'Email deleted successfully',
        variant: 'default'
      })
      if (onSuccess) onSuccess()
      onClose()
    } catch (error) {
      console.error('Error deleting email:', error)
      toast({
        title: 'Error',
        description: 'Something went wrong while deleting the email',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal title='Delete Email' onClose={onClose}>
      <div className='flex flex-col gap-4'>
        <div className='flex items-center gap-2'>
          <span className='text-gray-700'>You want to delete an email</span>
          <div className='inline-flex items-center gap-2 rounded bg-gray-100 px-4 py-2'>
            <Mail size={18} />
            <span>{initialValue}</span>
          </div>
        </div>

        <p className='text-gray-700'>
          Deleting your email will remove all of email connections from Wattz.
          This action can not be undone.
        </p>

        <div className='mt-6 flex justify-end gap-3'>
          <Button
            // variant='outline'
            size='default'
            onClick={onClose}
            disabled={isSubmitting}
            className='rounded-full border-gray-300 px-6 py-2'
          >
            Cancel
          </Button>

          <Button
            size='default'
            className='rounded-full bg-[#E05D44] px-6 py-2 text-white hover:bg-[#D04D34]'
            onClick={handleSubmitAction}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader className='h-4 w-4 animate-spin' />
            ) : (
              'Delete email'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
