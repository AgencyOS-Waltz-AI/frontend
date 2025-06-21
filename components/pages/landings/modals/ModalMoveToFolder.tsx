'use client'

import * as React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { FolderInput } from 'lucide-react'
import InputField from '@/components/shared/InputField'

interface IModalProps {
  onClose: () => void
}

export default function ModalMoveToFolder({ onClose }: IModalProps) {
  return (
    <Modal TitleIcon={FolderInput} title='Move To Folder' onClose={onClose}>
      <div>
        <div className=''>
          <p className='my-1 text-sm font-medium text-[#646363]'>New folder:</p>
          <InputField placeholder='New Folder' />
        </div>
      </div>
      <div className='mt-4 flex items-center justify-end gap-3'>
        <Button onClick={onClose} variant='cta' size='cta'>
          Cancel
        </Button>
        <Button
          className='bg-orange-500 text-white hover:bg-orange-600'
          variant='cta'
          size='cta'
        >
          Create Folder
        </Button>
      </div>
    </Modal>
  )
}
