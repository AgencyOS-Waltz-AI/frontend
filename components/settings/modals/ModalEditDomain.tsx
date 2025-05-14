'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Loader } from 'lucide-react'
import { updateDomain } from '@/lib/crm-services'
import { useToast } from '@/hooks/use-toast'
// import { getAgencyUserForm } from '@/lib/queries'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

interface ModalEditDomainProps {
  onClose: () => void
  initialValue: string
  onSuccess: (taskId: string) => void
}

export default function ModalEditDomain({
  onClose,
  initialValue,
  onSuccess
}: ModalEditDomainProps) {
  const [subdomain, setSubdomain] = useState<string>(initialValue)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const validateInput = (value: string): boolean => {
    if (!value) {
      setError('Please enter a subdomain')
      return false
    }

    const validCharsRegex = /^[a-z0-9-]+$/
    if (!validCharsRegex.test(value)) {
      setError('Subdomain can only contain lowercase letters, numbers, and hyphens')
      return false
    }

    setError(null)
    return true
  }

  const handleInputChange = (value: string) => {
    setSubdomain(value.toLowerCase())
    validateInput(value.toLowerCase())
  }

  const handleSubmitAction = async () => {
    if (!validateInput(subdomain)) {
      return
    }
    setIsSubmitting(true)
    try {
      const agencyUser =  getAgencyUserData()
      const response = await updateDomain({
        agency_id: agencyUser?.agencyId || '',
        agency_user_id: agencyUser?.userId || '',
        new_subdomain: subdomain
      })

      if (!response || !response.taskId) {
        toast({
          title: 'Error',
          description: 'Failed to update domain',
          variant: 'destructive'
        })
        return
      }

      onSuccess(response.taskId)
      onClose()
    } catch (error) {
      console.error('Error updating domain:', error)
      toast({
        title: 'Error',
        description: 'Something went wrong while updating the domain',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal title='Edit Subdomain Name' hideHeaderMargin={true} className='max-w-[420px]' headerClassName='mb-8' onClose={onClose}>
      <div className="relative w-full">
        <p className="mb-4 text-gray-500 text-base break-words">
          Your subdomain affects all campaign emails. When you change it, all email addresses in your campaigns update automatically.
        </p>

        <label htmlFor="edit-domain-input" className="block text-sm font-medium mb-2">Enter your preferred name</label>

        <div className="relative flex items-center mb-2">
          <input
            id="edit-domain-input"
            type="text"
            value={subdomain}
            onChange={e => handleInputChange(e.target.value)}
            placeholder="your-subdomain"
            name="edit-domain"
            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 pr-20 text-base placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#7B61FF]"
            disabled={isSubmitting}
            maxLength={20}
            autoFocus
          />
          <span className="pointer-events-none absolute right-4 text-gray-400 text-base font-medium">wz.tc</span>
        </div>
        {error && <div className="mb-4 text-sm text-red-500">{error}</div>}
        <div className="flex justify-end mt-8">
          <Button
            variant='cta'
            size='cta'
            className='float-end mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
            onClick={handleSubmitAction}
            disabled={isSubmitting || subdomain.trim().length <= 0 || !!error}
          >
            {isSubmitting ? (
              <span className="flex items-center"><Loader className="h-5 w-5 animate-spin mr-2" />Saving...</span>
            ) : (
              'Save'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
} 