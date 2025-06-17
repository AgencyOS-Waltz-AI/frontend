import React from 'react'

interface FooterProps {
  onClose: () => void
}

const Footer = ({ onClose }: FooterProps) => {
  return (
    <div className='border-t bg-white p-4'>
      <div className='flex justify-end gap-3'>
        <button
          onClick={onClose}
          className='border-1 rounded-[28px] border border-[#D3D6DA] bg-[#FFF] px-4 py-2 text-sm font-medium text-gray-700'
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className='rounded-[28px] bg-[#FE6434] px-4 py-2 text-sm font-medium text-white'
        >
          Save
        </button>
      </div>
    </div>
  )
}

export default Footer
