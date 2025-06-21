'use client'

import Button from '@/components/ui/Button'
import { Pencil, Trash2 } from 'lucide-react'
import { FontListProps } from './types'

export default function FontList({ fonts, onEdit, onDelete }: FontListProps) {
  if (fonts.length === 0) {
    return null
  }

  return (
    <div className='space-y-4'>
      <h2 className='text-lg font-semibold text-gray-900'>Your Custom Fonts</h2>
      <div className='space-y-2'>
        {fonts.map(font => (
          <div
            key={font.id}
            className='flex items-center justify-between rounded-md border p-4'
          >
            <div>
              <p className='font-medium'>{font.name}</p>
              <p className='text-sm text-gray-500'>
                {font.family}, {font.weight}, {font.style}
              </p>
            </div>
            <div className='flex gap-2'>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => onEdit(font)}
                className='h-8 w-8'
              >
                <Pencil className='h-4 w-4' />
                <span className='sr-only'>Edit</span>
              </Button>
              <Button
                variant='ghost'
                size='icon'
                onClick={() => onDelete(font.id)}
                className='h-8 w-8 text-red-500 hover:text-red-600'
              >
                <Trash2 className='h-4 w-4' />
                <span className='sr-only'>Delete</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
