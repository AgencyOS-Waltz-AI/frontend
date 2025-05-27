'use client'

import type { BrandVoice } from './brand-voice-container'
import Button from '@/components/ui/Button'
import { Loader2, Pencil, Trash2, Wand2 } from 'lucide-react'

interface BrandVoiceListProps {
  voice: string
  onEdit: (voice: string) => void
  onDelete: (id: string) => void
  loading: boolean
}

export default function BrandVoiceList({
  voice,
  onEdit,
  onDelete,
  loading
}: BrandVoiceListProps) {
  return (
    <div className='space-y-4'>
      <div
        className='flex items-center justify-between'
        style={{
          width: '100%',
          maxWidth: '312px',
          height: '48px',
          borderRadius: '8px',
          border: '1px solid #D3D6DA',
          padding: '10px',
          gap: '10px',
          background: '#fff'
        }}
      >
        <span className='truncate text-[16px] font-normal'>{voice}</span>
        <div className='flex gap-[10px]'>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => onEdit(voice)}
            className='h-8 w-8'
          >
            <Pencil className='h-4 w-4' />
            <span className='sr-only'>Edit</span>
          </Button>
          <Button
            variant='ghost'
            size='icon'
            onClick={() => onDelete(voice)}
            className='h-8 w-8 text-red-500 hover:text-red-600'
          >
            {loading ? (
              <Loader2 className='h-4 w-4 animate-spin' />
            ) : (
              <Trash2 className='h-4 w-4' />
            )}
            <span className='sr-only'>Delete</span>
          </Button>
        </div>
      </div>

      <Button
        variant='default'
        className='mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 py-2 font-medium text-white hover:bg-[#1d4ed8] sm:w-auto'
      >
        <Wand2 className='h-5 w-5' />
        Try Your Brand Voice In Builder
      </Button>
    </div>
  )
}
