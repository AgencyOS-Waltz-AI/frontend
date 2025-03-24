'use client'

import React, { useEffect, useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import SingleSelect from './SingleSelect'

interface MoveModelProps {
  onClose: () => void
  onSubmit: (value: string) => void
  value?: string
  folders: Array<{ folder_name: string; path: string }>
  currentFolder?: string
}

const MoveModel: React.FC<MoveModelProps> = ({
  onClose,
  onSubmit,
  value,
  folders,
  currentFolder
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedType, setSelectedType] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
    if (value) {
      setSelectedType(value)
    }
  }, [value])
  const handleSubmit = async () => {
    if (selectedType.trim()) {
      setIsSubmitting(true)
      await onSubmit(selectedType)
      setIsSubmitting(false)
      setSelectedType('')
      onClose()
    }
  }

  const folderOptions = folders
    .filter(folder => folder.folder_name !== currentFolder)
    .map(folder => folder.folder_name)

  return (
    <Modal onClose={onClose} title={'Move to folder'}>
      <SingleSelect
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        options={folderOptions}
        placeholder='Select'
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
      <p className='mt-2 text-sm text-gray-600'>
        Select folder where you want to move an image
      </p>
      <div className='mt-6 flex justify-end gap-3'>
        <Button
          variant='ghost'
          onClick={onClose}
          className='w-[132px] rounded-full bg-[#EAF0FF] py-3 text-[#2E6CFF]'
        >
          Cancel
        </Button>
        <Button
          variant='primary'
          onClick={handleSubmit}
          disabled={isSubmitting}
          className='flex w-[132px] items-center justify-center rounded-full py-3'
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Move'}
        </Button>
      </div>
    </Modal>
  )
}

export default MoveModel
