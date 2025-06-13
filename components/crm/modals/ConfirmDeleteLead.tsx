import React from 'react'
import { X } from 'lucide-react'
import { useIsMobile } from '@/hooks/use-mobile'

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
  const isMobile = useIsMobile()
  
  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-[999] flex items-end md:items-center justify-center bg-black bg-opacity-50'>
      <div className='w-full md:max-w-[600px] bg-white rounded-t-2xl md:rounded-2xl p-4 sm:p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex w-full items-center justify-end mb-4'>
          <button 
            className='rounded-full p-2 hover:bg-gray-100'
            onClick={onClose}
          >
            <X className='h-5 w-5 text-gray-500' />
          </button>
        </div>
        
        <div className='text-center'>
          <h2 className='mb-3 text-xl font-medium text-[#1D2126]'>{title}</h2>
          <p className='text-sm font-medium text-[#5C6167]'>
            {message}
          </p>
        </div>
        
        <div className='flex items-center justify-center mt-6'>
          <div className='flex gap-3 w-full justify-between md:justify-center'>
            <button
              className='md:hidden rounded-[50px] border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 w-full'
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className='rounded-[50px] bg-[#EB0004] px-4 py-2 text-sm font-medium text-white hover:bg-[#EB0004]/90 w-full md:w-auto'
              onClick={onConfirm}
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
