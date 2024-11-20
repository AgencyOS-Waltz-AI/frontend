'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader, Trash2 } from 'lucide-react'
import Button from '@/components/ui/Button'

interface IModalProps {
  onClose: () => void
  handleSubmit: () => void | Promise<void>
}

const deleteReminders: string[] = [
  'My landing page will be unpublished',
  'Everyone in the workspace will lose access to this site ',
  'The waltz.Ai domain will remain reserved '
]

export default function ModalDeletelanding({
  onClose,
  handleSubmit = () => {}
}: IModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const startLoading = () => {
    setIsSubmitting(true)
  }
  const endLoading = () => {
    setIsSubmitting(false)
  }
  const handleSubmitAction = async () => {
    startLoading()
    await handleSubmit()
    endLoading()
  }
  return (
    <Modal TitleIcon={Trash2} title='Delete landing' onClose={onClose}>
      <div>
        <p className='mb-3 text-sm font-normal text-[#646363]'>
          Deleting this landing page e will immediately remove it from your
          dashboard
        </p>
        <p className='text-[15px] font-medium text-[#212121]'>
          I understand that:
        </p>
        {deleteReminders.map((option, index) => (
          <p key={index} className='my-1 text-sm font-normal text-[#646363]'>
            {option}
          </p>
        ))}
      </div>
      <div className='flex items-center justify-end gap-3'>
        <Button
          disabled={isSubmitting}
          onClick={onClose}
          variant='cta'
          size='cta'
        >
          Cancel
        </Button>
        <Button
          className='bg-[#E85434] text-white hover:bg-red-600'
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={handleSubmitAction}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Delete'}
        </Button>
      </div>
    </Modal>
  )
}
