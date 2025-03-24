'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Send } from 'lucide-react'

interface CRMHeaderProps {
  onAddContact: () => void
  onSendEmail?: () => void
}

export function CRMHeader({ onAddContact, onSendEmail }: CRMHeaderProps) {
  return (
    <div className='flex items-center justify-between border-b pb-4'>
      <h1
        className='text-[24px] font-semibold leading-[120%] tracking-[-0.02em]'
        style={{
          fontWeight: 600
        }}
      >
        CRM
      </h1>

      <div className='flex items-center gap-3'>
        <Button
          onClick={onAddContact}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3'
        >
          <Plus className='h-4 w-4' />
          Add Contact
        </Button>

        <Button
          onClick={onSendEmail}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
        >
          <Send className='h-4 w-4' />
          Send Email
        </Button>
      </div>
    </div>
  )
}
