'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
import { createSenderEmail } from '@/lib/email-services'
import { useToast } from '@/hooks/use-toast'

interface ModalCreateEmailProps {
  onClose: () => void
  initialValue: string
  onSuccess?: () => void
  subdomain: string
  fetchEmailCredits: () => void
}

export default function ModalCreateEmail({
  onClose,
  initialValue,
  onSuccess,
  subdomain,
  fetchEmailCredits
}: ModalCreateEmailProps) {
  const [prefix, setPrefix] = useState<string>(initialValue)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const validateInput = (value: string): boolean => {
    if (value.includes('@')) {
      setError('Please enter only the email prefix (before the @ symbol)')
      return false
    }

    if (value.includes(`${subdomain}.wz.tc`)) {
      setError(
        'Please enter only the email prefix, not the complete email address'
      )
      return false
    }
    const a = /^[a-zA-Z0-9._-]+$/
    if (value && !a.test(value)) {
      setError(
        'Email prefix can only contain letters, numbers, periods, underscores, and hyphens'
      )
      return false
    }

    setError(null)
    return true
  }

  const handleInputChange = (value: string) => {
    setPrefix(value)
    validateInput(value)
  }

  const handleSubmitAction = async () => {
    if (!validateInput(prefix)) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await createSenderEmail(prefix)

      if (response && response.success) {
        fetchEmailCredits()
        toast({
          title: 'Success',
          description: 'Email created successfully',
          variant: 'default'
        })
        if (onSuccess) {
          try {
            onSuccess()
          } catch (err) {
            console.error('Error in onSuccess callback:', err)
          }
        }

        onClose()
      } else {
        toast({
          title: 'Error',
          description: response?.error || 'Failed to create email',
          variant: 'destructive'
        })
      }
    } catch (error) {
      console.error('Error creating email:', error)
      toast({
        title: 'Error',
        description: 'Something went wrong while creating the email',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal title='Add new email' onClose={onClose}>
      <div>
        <div className='relative w-full'>
          <Input
            id='create-email-input'
            type='text'
            value={prefix}
            onChange={(val: string) => handleInputChange(val)}
            placeholder='info'
            name='create-email'
            label='Enter email'
            className='mb-4 w-full rounded border bg-white p-2 pr-32 placeholder:text-neutral-500'
            disabled={isSubmitting}
          />
          <div className='pointer-events-none absolute inset-y-0 right-3 mt-[10px] flex items-center text-neutral-500'>
            @{subdomain}.wz.tc
          </div>
        </div>

        {error && <div className='mb-4 text-sm text-red-500'>{error}</div>}

        <Button
          variant='cta'
          size='cta'
          className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
          onClick={handleSubmitAction}
          disabled={isSubmitting || prefix.trim().length <= 0 || !!error}
        >
          {isSubmitting ? (
            <Loader className='h-4 w-4 animate-spin' />
          ) : (
            'Submit'
          )}
        </Button>
      </div>
    </Modal>
  )
}
