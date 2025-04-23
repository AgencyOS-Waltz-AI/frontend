'use client'

import React from 'react'
import Modal from '@/components/shared/Modal'
import DragAndImport from '@/components/shared/DragAndImport'
import { downloadContactsCSVFromat } from '@/utils/csv'
import { ContactsCSVFormat, ContactsCSVHeaders } from '@/utils/csv/csvFormats'
interface ModalImportDataProps {
  onClose: () => void
  isUploading: boolean
  title: string
  onReceiveFile: (file: File) => void;
}

const ModalImportData: React.FC<ModalImportDataProps> = ({
  onClose,
  isUploading,
  title,
  onReceiveFile: onReceiveFileHandle
}) => {
  const onReceiveFile = (file: File) => {
    onReceiveFileHandle(file)
  }

  return (
    <Modal
      className='text-[#363636]'
      title={title}
      onClose={!isUploading ? onClose : () => null}
    >
      {isUploading ? (
        <p>Uploading...</p>
      ) : (
        <>
          {' '}
          <p className='text=[12px] leading-tight text-[#101928]'>
            Make sure your file is properly formatted to help avoid errors and
            speed up the import process.
          </p>
          <div className='my-8'>
            <DragAndImport onReceiveFile={onReceiveFile} />
          </div>
          <div className='flex gap-2'>
            <p className='text=[12px]'>Need help?</p>
            <p
              className='text=[12px] text-[#2E6CFF] underline'
              onClick={() =>
                downloadContactsCSVFromat(
                  ContactsCSVHeaders,
                  ContactsCSVFormat,
                  'sample_contacts.csv'
                )
              }
            >
              Download a sample CSV file
            </p>
          </div>
        </>
      )}

    </Modal>
  )
}

export default ModalImportData
