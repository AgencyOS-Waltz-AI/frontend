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
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
          >
            <path
              d='M16.5 7C16.5 9.76142 14.2614 12 11.5 12C8.73858 12 6.5 9.76142 6.5 7C6.5 4.23858 8.73858 2 11.5 2C14.2614 2 16.5 4.23858 16.5 7Z'
              fill='#9E1D4C'
            />
            <path
              d='M22.0303 9.46967C22.3232 9.76256 22.3232 10.2374 22.0303 10.5303L19.0541 13.5065C18.7684 13.7922 18.3078 13.8003 18.0123 13.5247L16.4885 12.1036C16.1856 11.8211 16.169 11.3465 16.4515 11.0436C16.734 10.7407 17.2086 10.7241 17.5115 11.0066L18.5056 11.9337L20.9697 9.46967C21.2626 9.17678 21.7374 9.17678 22.0303 9.46967Z'
              fill='#9E1D4C'
            />
            <path
              d='M11.5 22C15.9183 22 19.5 19.9853 19.5 17.5C19.5 15.0147 15.9183 13 11.5 13C7.08172 13 3.5 15.0147 3.5 17.5C3.5 19.9853 7.08172 22 11.5 22Z'
              fill='#9E1D4C'
            />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-medium text-gray-900'>
            User submit a form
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