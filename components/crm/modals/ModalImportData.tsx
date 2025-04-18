'use client'

import React from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { formatFileSize } from '@/utils/formDataConverter'

interface ISelectedFile {
    name: string
    size: number
}

interface ModalImportDataProps {
  onClose: () => void
  onUpload: () => void
  isUploading: boolean
  selectedFile: ISelectedFile
}

const ModalImportData: React.FC<ModalImportDataProps> = ({
  onClose,
  isUploading,
  onUpload,
  selectedFile
}) => {
  return (
    <Modal title='' onClose={!isUploading ? onClose : () => null}>
      <div className='w-full max-w-[600px]'>
        <h2 className='mb-4 text-center text-2xl font-semibold'>
          File Imported
        </h2>
        <div className='mb-3 w-full justify-center text-center text-sm font-normal text-[#646363]'>
          <p>File Name: {selectedFile.name}</p>
          <p>Size: {formatFileSize(selectedFile.size)}</p>
        </div>
      </div>
      <div className='mt-10 flex w-full max-w-[600px] justify-center gap-3'>
        <Button
          onClick={onUpload}
          disabled={isUploading}
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
        >
          {isUploading ? 'Uploading...' : 'Upload'}
        </Button>
      </div>
    </Modal>
  )
}

export default ModalImportData
