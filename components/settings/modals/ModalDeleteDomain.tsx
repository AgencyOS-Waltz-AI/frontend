'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { deleteDomain } from '@/lib/crm-services'
import { useToast } from '@/hooks/use-toast'
// import { getAgencyUserForm } from '@/lib/queries'
import { getAgencyUserData } from '@/app/(main)/agency/(auth)/helper'

interface ModalDeleteDomainProps {
  onClose: () => void
  onSuccess: (taskId: string) => void
}

export default function ModalDeleteDomain({
  onClose,
  onSuccess
}: ModalDeleteDomainProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmitAction = async () => {
    setIsSubmitting(true)
    try {
      const agencyUser = getAgencyUserData()
      const response = await deleteDomain({
        agency_id: agencyUser?.agencyId || '',
        agency_user_id: agencyUser?.userId || ''
      })

      if (!response || !response.taskId) {
        toast({
          title: 'Error',
          description: 'Failed to delete domain',
          variant: 'destructive'
        })
        return
      }

      onSuccess(response.taskId)
      onClose()
    } catch (error) {
      console.error('Error deleting domain:', error)
      toast({
        title: 'Error',
        description: 'Something went wrong while deleting the domain',
        variant: 'destructive'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal title='Delete Subdomain' hideHeaderMargin={true} className='max-w-[420px]' headerClassName='mb-8' onClose={onClose}>
      <div className="relative w-full">
        <p className="mb-4 text-gray-500 text-base break-words">
          Are you sure you want to delete your subdomain? This action cannot be undone and will affect all your email campaigns.
        </p>

        <div className='mt-6 flex justify-end gap-3'>
          <Button
            variant='cta'
            size='cta'
            className='float-end mt-6 bg-[#E05D44] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'
            onClick={handleSubmitAction}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center"><Loader className="h-5 w-5 animate-spin mr-2" />Deleting...</span>
            ) : (
              'Delete'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
} 