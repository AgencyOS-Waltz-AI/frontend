import React from 'react'
import { Pencil, Trash2 } from 'lucide-react'

export interface EmailItem {
  id: number
  email: string
  name: string
  role: string
}

interface EmailListTableProps {
  emails: EmailItem[]
  onEdit: (email: EmailItem) => void
  onRemove: (id: number) => void
  disabled?: boolean
}

const EmailListTable: React.FC<EmailListTableProps> = ({
  emails,
  onEdit,
  onRemove,
  disabled = false
}) => {
  if (emails.length === 0) {
    return null
  }

  return (
    <div className='mb-4 rounded-lg border border-gray-200'>
      <div className='grid grid-cols-3 gap-2 bg-[#F9FAFA] p-2 text-sm text-gray-500'>
        <div className='truncate text-xs sm:text-sm'>FULL NAME</div>
        <div className='truncate text-xs sm:text-sm'>EMAIL</div>
        <div className='truncate text-xs sm:text-sm'>ROLE</div>
      </div>
      {emails.map(email => (
        <div
          key={email.id}
          className='grid grid-cols-3 items-center gap-2 border-t border-gray-200 p-2 sm:p-4'
        >
          <div className='truncate text-xs sm:text-sm'>{email.name}</div>
          <div className='truncate text-xs sm:text-sm'>{email.email}</div>
          <div className='flex items-center justify-between'>
            <span className='truncate text-xs sm:text-sm'>{email.role}</span>
            <div className='flex gap-1 sm:gap-2'>
              <button
                type='button'
                onClick={() => onEdit(email)}
                className={`${disabled ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-700'}`}
                disabled={disabled}
              >
                <Pencil size={16} className='h-3.5 w-3.5 sm:h-4 sm:w-4' />
              </button>
              <button
                type='button'
                onClick={() => onRemove(email.id)}
                className={`${disabled ? 'text-gray-300 cursor-not-allowed' : 'text-red-500 hover:text-red-700'}`}
                disabled={disabled}
              >
                <Trash2 size={16} className='h-3.5 w-3.5 sm:h-4 sm:w-4' />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EmailListTable
