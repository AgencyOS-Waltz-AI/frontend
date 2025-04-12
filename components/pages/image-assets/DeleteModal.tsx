'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'

interface DeleteModalProps {
  onClose: () => void
  onSubmit: () => void
  type?: 'file' | 'folder'
  assetCount?: number
  title?: string
  confirmLabel?: string
  cancelLabel?: string
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  onClose,
  onSubmit,
  type = 'file',
  assetCount = 0,
}) => {
  // console.log("assetCount==>", assetCount)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirm = async () => {
    setIsSubmitting(true)
    await onSubmit()
    setIsSubmitting(false)
    onClose()
  }

  return (
    <Modal 
      onClose={onClose} 
      title=""
      className="text-center"
      hideHeaderMargin={true}
    >
      <div className='flex flex-col items-center text-center px-4'>
        <h6 className={`text-[20px] font-semibold leading-6 text-[#363636]`}>
          {type === 'folder' 
            ? 'Are you sure you want to delete folder?' 
            : 'Are you sure you want to delete an image?'
          }
        </h6>
        
        <p className={`mt-2 text-[14px] leading-5 text-[#646363]`}>
          {type === 'folder' ? (
            <>
              Deleting a folder that contains {assetCount} assets is not reversible.
              <br />
              Are you sure you want to delete this folder?
            </>
          ) : (
            'Deleting an image is not reversible. Are you sure you want to delete this image?'
          )}
        </p>

        <div className='mt-6 flex justify-center'>
          <Button
            onClick={handleConfirm}
            disabled={isSubmitting}
            className='w-[132px] rounded-[40px] bg-[#EA4335] py-3 text-white hover:bg-[#EA4335]/90'
          >
            {isSubmitting ? (
              <Loader className='animate-spin' />
            ) : (
              type === 'folder' ? 'Delete folder' : 'Delete image'
            )}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default DeleteModal