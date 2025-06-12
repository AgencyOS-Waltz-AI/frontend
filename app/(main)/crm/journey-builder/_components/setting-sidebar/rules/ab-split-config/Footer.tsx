import React from 'react'

interface FooterProps {
  onClose: () => void
}

const Footer: React.FC<FooterProps> = ({ onClose }) => {
  return (
    <div className='border-t bg-white p-4'>
      <div className='flex justify-end gap-3'>
        <button
          onClick={onClose}
          className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
        >
          Save
        </button>
      </div>
    </div>
  )
}

export default Footer
