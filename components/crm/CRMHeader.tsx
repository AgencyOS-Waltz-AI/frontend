'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Send } from 'lucide-react'
import Title from '@/components/ui/Title'
import Image from 'next/image'

interface CRMHeaderProps {
  onAddContact: () => void
  onSendEmail?: () => void
  onImportContacts: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function CRMHeader({
  onAddContact,
  onSendEmail,
  onImportContacts
}: CRMHeaderProps) {
  return (
    <div className='flex items-center justify-between border-b border-gray-200 pb-5'>
      <div>
        <Title tag='h2' text='CRM' className='text-2xl leading-[56px]' />
        <h3 className='mt-1 text-sm text-ui-plainGrey'>
          Capture, manage, and engage leads with AI-powered email creation.
        </h3>
      </div>
      <div className='flex items-center gap-3'>
        <div className='group relative inline-block'>
          <input
            type='file'
            className='absolute inset-0 h-full w-full cursor-pointer opacity-0'
            onChange={onImportContacts}
            accept='.csv, .xlsx, .xls' // Adjust as needed for file types
          />
          <div className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3 transition-colors group-hover:border-gray-200 group-hover:bg-gray-100'>
            <Image
              src='https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates//document-upload.svg'
              alt='Import'
              width={20}
              height={20}
            />
            Import Contacts
          </div>
        </div>

        <Button
          onClick={onAddContact}
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3'
        >
          <Plus className='h-4 w-4' />
          Add Contact
        </Button>

        <Button
          onClick={onSendEmail}
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[48px] bg-[#2E6CFF] px-4 py-3 text-white hover:bg-[#2E6CFF]/90'
        >
          <Send className='h-4 w-4' />
          Send Email
        </Button>
      </div>
    </div>
  )
}
