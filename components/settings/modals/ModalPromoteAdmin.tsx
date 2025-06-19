'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { promoteTeamMember } from '@/lib/invitations-service'

interface ModalPromoteTeamMemberProps {
  email: string
  onClose: () => void
  onSuccess: ()=> void
}

export default function ModalPromoteTeamMember({
  email,
  onClose,
  onSuccess
}: ModalPromoteTeamMemberProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSuccess = async () => {
    setIsSubmitting(true)
    try {
      await promoteTeamMember(email)

      toast({
        variant: 'success',
        title: 'Team member successfully promoted'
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
      title='Promote Team Member'
      hideHeaderMargin
      className='max-w-[420px]'
      headerClassName='mb-8'
      onClose={onClose}
    >
      <div className='relative w-full'>
        <p className='mb-4 break-words text-base text-gray-500 text-center font-regular'>
          Are you sure you want to make this team member an administrator?
        </p>

        <div className='mt-6 flex justify-end gap-3'>
          <Button
            variant='plainOrange'
            size='cta'
            onClick={handleSuccess}
            disabled={isSubmitting}
            className='basis-1/2'
          >
            {isSubmitting ? (
              <span className='flex items-center'>
                <Loader className='mr-2 h-5 w-5 animate-spin' />
                Promoting
              </span>
            ) : (
              'Promote'
            )}
          </Button>
          <Button
            variant='plainOrangeOutlined'
            size='cta'
            onClick={onClose}
            className='basis-1/2'
          >
            Cancel
          </Button>
        </div>
      </div>
    </Modal>
  )
}
