import { X } from 'lucide-react'

interface HeaderProps {
  nodeId: string
  onClose: () => void
  title: string
  icon: React.ReactNode
}

export const Header = ({ nodeId, onClose, title, icon }: HeaderProps) => (
  <div className='border-b p-4'>
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-pink-100'>
          {icon}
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
