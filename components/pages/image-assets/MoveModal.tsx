'use client'

import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { AssetInfo } from '@/types/design-center/assets'
import { Loader } from 'lucide-react'
import React, { useState } from 'react'
import SingleSelect from './SingleSelect'

interface MoveModelProps {
  onClose: () => void
  onSubmit: (destinationAssetId: string) => Promise<void>
  value?: string
  folders: AssetInfo[]
  assetId?: string
}

const MoveModel: React.FC<MoveModelProps> = ({
  onClose,
  onSubmit,
  folders,
  assetId
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedType, setSelectedType] = useState<
    | string
    | {
      label: string
      value: string
    }
    | null
  >(null)
  const [isOpen, setIsOpen] = useState(false)

  const handleSubmit = async () => {
    if (selectedType) {
      setIsSubmitting(true)
      await onSubmit(
        typeof selectedType === 'string' ? selectedType : selectedType.value
      )
      setIsSubmitting(false)
      setSelectedType(null)
      onClose()
    }
  }

  const folderOptions = folders
    .filter(folder => folder.assetId !== assetId)
    .map(folder => ({
      label: folder.assetName,
      value: folder.assetId
    }))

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
          className='w-[132px] rounded-full py-3 
          border-[#EAF0FF] border
          '
        >
          Cancel
        </Button>
        <Button
          variant='primary'
          onClick={handleSubmit}
          disabled={isSubmitting}
          className='flex w-[132px] items-center justify-center rounded-full py-3 bg-[#FE6434] border-none'
        >
          {isSubmitting ? <Loader className='animate-spin' /> : 'Move'}
        </Button>
      </div>
    </Modal>
  )
}

export default MoveModel
