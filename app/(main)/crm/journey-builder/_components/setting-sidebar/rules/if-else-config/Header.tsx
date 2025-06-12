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
        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-orange-100'>
          <svg
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            <path
              d='M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z'
              stroke='#EA580C'
              strokeWidth='1.5'
              strokeMiterlimit='10'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5'
              stroke='#EA580C'
              strokeWidth='1.5'
              strokeMiterlimit='10'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M8 13H12'
              stroke='#EA580C'
              strokeWidth='1.5'
              strokeMiterlimit='10'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M8 17H16'
              stroke='#EA580C'
              strokeWidth='1.5'
              strokeMiterlimit='10'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-medium text-gray-900'>If / Else</h2>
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