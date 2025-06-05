import { X } from 'lucide-react'

interface HeaderProps {
  nodeId: string
  onClose: () => void
}

export const Header= ({ nodeId, onClose }: HeaderProps) => (
  <div className='border-b p-4'>
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex h-12 w-12 items-center justify-center rounded-full bg-blue-100'>
          <svg
            width="24" height="24" viewBox="0 0 24 24" fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 6C2 4.34315 3.34315 3 5 3H19C20.6569 3 22 4.34315 22 6V18C22 19.6569 20.6569 21 19 21H5C3.34315 21 2 19.6569 2 18V6ZM5 5C4.44772 5 4 5.44772 4 6V6.33105L12 11.4916L20 6.33105V6C20 5.44772 19.5523 5 19 5H5ZM20 8.99481L13.3994 13.6079C12.8819 13.9372 12.1181 13.9372 11.6006 13.6079L4 8.9948V18C4 18.5523 4.44772 19 5 19H19C19.5523 19 20 18.5523 20 18V8.99481Z"
              fill="#1D4ED8"
            />
          </svg>
        </div>
        <div>
          <h2 className='text-xl font-medium text-gray-900'>Send an email</h2>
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