import React from 'react'
import { X } from 'lucide-react'

interface HeaderProps {
  nodeId: string
  onClose: () => void
}

const Header: React.FC<HeaderProps> = ({ nodeId, onClose }) => {
  return (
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
                d='M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z'
                stroke='#EA580C'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M8.5 12H14.5'
                stroke='#EA580C'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <path
                d='M12 15V9'
                stroke='#EA580C'
                strokeWidth='1.5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </div>
          <div>
            <h2 className='text-xl font-medium text-gray-900'>A/B Split</h2>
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
}

export default Header
