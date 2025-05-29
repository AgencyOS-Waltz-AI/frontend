import React from 'react'
import { X } from 'lucide-react'

interface HeaderProps {
  nodeId: string
  onClose: () => void
}

export const Header: React.FC<HeaderProps> = ({ nodeId, onClose }) => (
  <div className='border-b p-4'>
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
          <svg
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M3 8.25V15.75C3 16.9926 4.00736 18 5.25 18H14.25C15.4926 18 16.5 16.9926 16.5 15.75V8.25C16.5 7.00736 15.4926 6 14.25 6H5.25C4.00736 6 3 7.00736 3 8.25Z'
              fill='#9E1D4C'
            />
            <path
              d='M18 8.25V15.75C18 17.8211 16.3211 19.5 14.25 19.5H5.25C3.17893 19.5 1.5 17.8211 1.5 15.75V8.25C1.5 6.17893 3.17893 4.5 5.25 4.5H14.25C16.3211 4.5 18 6.17893 18 8.25Z'
              stroke='#9E1D4C'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M22.5 9L22.5 15'
              stroke='#9E1D4C'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-medium text-gray-900'>
            Tag added/removed
          </h2>
          <p className='text-sm text-gray-500'>Step ID #{nodeId}</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className='rounded-full bg-gray-100 p-2 hover:bg-gray-200'
      >
        <X className='h-5 w-5 text-gray-500' />
      </button>
    </div>
  </div>
)