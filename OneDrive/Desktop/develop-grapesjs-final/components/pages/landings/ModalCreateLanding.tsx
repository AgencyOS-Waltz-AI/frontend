'use client'

import { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { useRouter } from 'next/navigation'

interface IModalProps {
  onClose: () => void
}

export default function ModalCreateLanding({ onClose }: IModalProps) {
  const [value, setValue] = useState<string>('')
  const router = useRouter()

  const handleCreateNewLanding = () => {
    router.push('/builderOld')
  }

  return (
    <Modal title='Create a new landing' onClose={onClose}>
      <div>
        <Input
          id={'create-landing-modal-input'}
          type={'text'}
          value={value}
          onChange={(value: string) => setValue(value)}
          placeholder='eg. Brand Name'
          name={'create-landing'}
          label='Landing Name'
        />
        <Button
          variant={'cta'}
          size={'cta'}
          className='float-end mt-6 duration-100 ease-in-out hover:bg-ui-darkGray hover:text-white'
          onClick={handleCreateNewLanding}
        >
          Create Landing
        </Button>
      </div>
    </Modal>
  )
}
