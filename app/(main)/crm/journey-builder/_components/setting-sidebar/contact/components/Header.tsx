import { X } from 'lucide-react'
import Image from 'next/image'

interface HeaderProps {
  nodeId: string
  title: string
  icon: string
  onClose: () => void
}

export const Header = ({ nodeId, title, icon, onClose }: HeaderProps) => (
  <div className='border-b p-4'>
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
          <Image 
            src={icon}
            alt='User'
            width={25}
            height={25}
          />
        </div>
        <div>
          <h2 className='text-xl font-medium text-gray-900'>{title}</h2>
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