'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { deleteTeamMembers } from '@/lib/invitations-service'

interface ModalDeleteTeamMemberProps {
  email: string
  onClose: () => void
  onSuccess: ()=> void
}

export default function ModalDeleteTeamMember({
  email,
  onClose,
  onSuccess
}: ModalDeleteTeamMemberProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleDelete = async () => {
    setIsSubmitting(true)
    try {
      await deleteTeamMembers(email)

      toast({
        title: 'Team member has been removed successfully',
        variant: 'default'
      })
      onClose()
      onSuccess()
    } catch (error) {
      console.error('Error deleting team member:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      title='Remove team member?'
      hideHeaderMargin
      className='max-w-[420px]'
      headerClassName='mb-8'
      onClose={onClose}
    >
      <div className='relative w-full'>
        <p className='mb-4 break-words text-base text-gray-500'>
          Removing a team member is not reversible. Are you sure you want to
          remove team member?
        </p>

        <div className='mt-6 flex justify-end gap-3'>
          <Button
            variant='danger'
            size='cta'
            onClick={handleDelete}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className='flex items-center'>
                <Loader className='mr-2 h-5 w-5 animate-spin' />
                Removing...
              </span>
            ) : (
              'Remove'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
