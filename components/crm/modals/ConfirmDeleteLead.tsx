import React from 'react'
import { X } from 'lucide-react'

interface ConfirmDeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message?: string
  confirmButtonText?: string
}

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure you want to delete contact?',
  message = 'Deleting a contact is not reversible. Are you sure you want to delete this contact?',
  confirmButtonText = 'Delete contact'
}) => {
  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30'>
      <div
        className='relative bg-white shadow-lg'
        style={{
          maxWidth: '754px',
          width: '100%',
          borderRadius: '16px',
          padding: '48px 64px'
        }}
      >
        <button
          onClick={onClose}
          className='absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-500'
          style={{ backgroundColor: '#F5F5F5' }}
        >
          <X className='h-5 w-5' />
        </button>

        <div className='text-center'>
          <h2 className='text-2xl font-medium text-gray-800'>{title}</h2>
          <p className='mx-auto mt-3 max-w-lg text-base text-gray-600'>
            {message}
          </p>

          <div className='mt-10'>
            <button
              onClick={onConfirm}
              className='rounded-full bg-[#E74C3C] px-10 py-3 text-base font-medium text-white hover:bg-[#c0392b] focus:outline-none'
            >
              {confirmButtonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDeleteModal
