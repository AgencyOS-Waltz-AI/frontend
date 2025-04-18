'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
import { updateSenderEmail } from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'

interface ModalEditEmailProps {
  onClose: () => void
  initialValue: string
  emailId: string
  onSuccess?: () => void
  subdomain: string
}

export default function ModalEditEmail({
  onClose,
  initialValue,
  emailId,
  onSuccess,
  subdomain
}: ModalEditEmailProps) {
  const [prefix, setPrefix] = useState<string>(initialValue)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmitAction = async () => {
    setIsSubmitting(true)
    try {
      const response = await updateSenderEmail(emailId, prefix)

      if (response?.error) {
        toast({
          title: 'Error',
          description: response.error || 'Failed to update email',
          variant: 'destructive'
        })
        return
      }

      toast({
        title: 'Success',
        description: 'Email updated successfully',
        variant: 'default'
      })
      if (onSuccess) onSuccess()
      onClose()
    } catch (error) {
      console.error('Error updating email:', error)
      toast({
        title: 'Error',
        description: 'Something went wrong while updating the email',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal title='Edit email' onClose={onClose}>
      <div>
        <div className='relative w-full'>
          <Input
            id='edit-email-input'
            type='text'
            value={prefix}
            onChange={(val: string) => setPrefix(val)}
            placeholder='info'
            name='edit-email'
            label='Enter email'
            className='mb-4 w-full rounded border bg-white p-2 pr-32 placeholder:text-neutral-500'
            disabled={isSubmitting}
          />
          <div className='pointer-events-none absolute inset-y-0 right-3 mt-[10px] flex items-center text-neutral-500'>
            @{subdomain}.wz.tc  
          </div>
        </div>

        <Button
          variant='cta'
          size='cta'
          className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || prefix.trim().length <= 0}
        >
          {isSubmitting ? (
            <Loader className='h-4 w-4 animate-spin' />
          ) : (
            'Update'
          )}
        </Button>
      </div>
    </Modal>
  )
}
