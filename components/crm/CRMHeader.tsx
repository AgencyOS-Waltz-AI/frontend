'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Send } from 'lucide-react'
import Title from '@/components/ui/Title'

interface CRMHeaderProps {
  onAddContact: () => void
  onSendEmail?: () => void
}

export function CRMHeader({ onAddContact, onSendEmail }: CRMHeaderProps) {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
      <div>
        <Title tag='h2' text='CRM' className='text-2xl leading-[56px]' />
          <h3 className='mt-1 text-sm text-ui-plainGrey'>
            Capture, manage, and engage leads with AI-powered email creation.
          </h3>
      </div>
      <div className='flex items-center gap-3'>
        <Button
          onClick={onAddContact}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3 whitespace-nowrap'
        >
          <Plus className='h-4 w-4' />
          Add Contact
        </Button>

        <Button
          onClick={onSendEmail}
          className='flex h-[40px] items-center justify-center gap-[8px] rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90 whitespace-nowrap'
        >
          <Send className='h-4 w-4' />
          Send Email
        </Button>
      </div>
    </div>
  )
}
