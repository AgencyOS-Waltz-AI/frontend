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
  isDeleting?: boolean
}

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure you want to delete contact?',
  message = 'Deleting a contact is not reversible. Are you sure you want to delete this contact?',
  confirmButtonText = 'Delete contact',
  isDeleting = false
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
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              className='rounded-[50px] bg-[#EB0004] px-4 py-2 text-sm font-medium text-white hover:bg-[#EB0004]/90 w-full md:w-auto flex items-center justify-center'
              onClick={onConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <span className="inline-block h-4 w-4 mr-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
              ) : null}
              {confirmButtonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDeleteModal
