'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useIsMobile } from '@/hooks/use-mobile'

interface IModalProps {
  onEdit: () => void
  onClose: () => void
  handleSubmit: () => void | Promise<void>
  total: number | string
}

export default function ModalStartCompaign({
  onClose,
  onEdit,
  handleSubmit = () => { },
  total
}: IModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const isMobile = useIsMobile()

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
    <Modal
      headerClassName=''
      onClose={onClose}
      mobilePosition="bottom"
      className="rounded-t-2xl md:rounded-2xl"
    >
      <div className='text-center -mt-8'>
        <p className='text-base font-semibold text-[#1D2126] lg:text-xl'>
          Are you sure you want to start this campaign?
        </p>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          <span className='text-[#2E6CFF]'>{total || 1} {total === 1 ? 'customer' : 'customers'}</span> will receive this
          email.
        </p>
        <p className='text-sm font-medium text-[#5C6167]'>
          This action cannot be undone. The email will be sent in 10 seconds.
        </p>
      </div>
      <div className={`flex items-center justify-center space-x-2 ${isMobile ? 'mt-4' : 'mt-6'}`}>
        <Button
          variant={'cta'}
          size={'cta'}
          className={`w-48 flex items-center justify-center bg-[#FE6434] py-3 text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white`}
          onClick={handleSubmitAction}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Start Campaign'}
        </Button>

        <Button
          className={'w-48 flex items-center justify-center py-3 bg-white border border-[#D3D6DA] text-[#5C6167]'}
          variant='cta'
          size='cta'
          disabled={isSubmitting}
          onClick={onEdit}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Edit'}
        </Button>
      </div>
    </Modal>
  )
}
