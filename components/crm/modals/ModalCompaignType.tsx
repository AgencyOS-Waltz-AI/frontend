'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import { Loader } from 'lucide-react'
import Button from '@/components/ui/Button'
import Image from 'next/image'

interface IModalProps {
  onClose: () => void
  handleSubmit: (data: IResponse) => Promise<void>
}

interface IResponse {
  compaign_type: string
}

export default function ModalCompaignType({
  onClose,
  handleSubmit
}: IModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const [isSelected, setIsSelected] = React.useState<string>('')
  const startLoading = () => {
    setIsSubmitting(true)
  }
  const endLoading = () => {
    setIsSubmitting(false)
  }
  const handleSubmitAction = async () => {
    startLoading()
    await handleSubmit({
      compaign_type: isSelected
    })
    // crmDispatch({ type: 'SET_IS_COMPAIGN_CREATE_MODAL', payload: true })

    endLoading()
  }

  const compaign_list = [
    'Welcome email marketing campaign',
    'Promotional email marketing campaign',
    'The re-engagement email campaign',
    'The abandoned cart email campaign',
    'Seasonal email campaign',
    'Automated email sequence',
    'The email newsletter'
  ]
  return (
    <Modal onClose={onClose} className='max-w-[680px]'>
      <div className='text-center'>
        <p className='mb-3 text-base font-semibold text-[#363636] lg:text-xl'>
          Let’s start to build your email campaign
        </p>
        <p className='text-sm font-medium text-[#646363]'>
          Let’s start with selection from type of campaign
        </p>
      </div>
      <div className='mt-10 grid grid-cols-2 gap-4 text-xs md:text-sm lg:text-base'>
        {compaign_list?.map((item, index) => (
          <div
            key={index}
            onClick={() => setIsSelected(item === isSelected ? '' : item)}
            className={`relative cursor-pointer rounded-xl px-8 py-5 text-center font-semibold ${isSelected === item ? 'bg-[#EAF0FF]' : 'bg-[#F6F6F6] hover:bg-[#EAF0FF]'}`}
          >
            {item === isSelected && (
              <div className='absolute right-1.5 top-1.5'>
                {' '}
                <Image
                  src='/images/checkbox-checked.svg'
                  alt='Selected'
                  width={24}
                  height={24}
                  className=''
                />
              </div>
            )}
            {item}
          </div>
        ))}
      </div>
      <div className='flex items-center justify-center'>
        <Button
          className={`${!isSelected ? 'mt-6 text-gray-500 duration-100 ease-in-out' : 'mt-6 bg-[#2E6CFF] text-white duration-100 ease-in-out hover:bg-ui-blue hover:text-white'} `}
          variant='cta'
          size='cta'
          disabled={isSubmitting || !isSelected}
          onClick={handleSubmitAction}
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Continue'}
        </Button>
      </div>
      
    </Modal>
  )
}
