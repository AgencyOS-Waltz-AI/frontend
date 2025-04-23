'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Send, ChevronDown, ChevronUp } from 'lucide-react'
import Title from '@/components/ui/Title'
import { useCRM } from '@/context/crm-context/CRMContext'
import Image from 'next/image'
interface CRMHeaderProps {
  onAddContact: () => void
  onSendEmail?: () => void
  onImportContacts: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export function CRMHeader({
  onAddContact,
  onSendEmail,
  onImportContacts
}: CRMHeaderProps) {
  const { crmDispatch } = useCRM()
  const [isDropdownVisible, setIsDropdownVisible] = React.useState(false)

  let leaveTimeout: NodeJS.Timeout

  const handleMouseEnter = () => {
    if (leaveTimeout) clearTimeout(leaveTimeout) // Cancel hiding when re-entering
    setIsDropdownVisible(true)
  }

  const handleMouseLeave = () => {
    leaveTimeout = setTimeout(() => {
      setIsDropdownVisible(false)
    }, 100)
  }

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

        {/* <Button
          onClick={onAddContact}
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3'
        >
          <Plus className='h-4 w-4' />
          Add Contact
          <ChevronDown className='h-4 w-4' />
          <ChevronUp className='h-4 w-4' />
        </Button> */}

        <div
          className='relative'
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Toggle Button */}
          <button
            onClick={() => setIsDropdownVisible(prev => !prev)}
            className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[999px] border border-solid border-neutral-100 bg-white px-4 py-3'
          >
            <Plus className='h-4 w-4' />
            Add Contact
            <div className='mx-2 h-[22px] w-[1px] bg-neutral-300' />
            {isDropdownVisible ? (
              <ChevronUp className='h-4 w-4' />
            ) : (
              <ChevronDown className='h-4 w-4' />
            )}
          </button>

          {/* Dropdown */}
          {isDropdownVisible && (
            <div className='absolute left-0 z-10 mt-2 w-48 rounded-md border border-neutral-100 bg-[#F6F6F6] shadow-lg'>
              <ul className='py-2'>
                <li
                  className='flex cursor-pointer items-center gap-2 px-4 py-2 text-sm text-[#646363] hover:bg-gray-100'
                  onClick={() => {
                    crmDispatch({
                      type: 'SET_IMPORT_DATA_MODAL',
                      payload: true
                    })
                  }}
                >
                  <Image
                src="https://ogynjtpkjmuesfhvzluk.supabase.co/storage/v1/object/public/templates/document-upload.svg"
                alt="Import"
                width={20}
                height={20}
              />
                  Import Contacts
                </li>
                <li
                  className='flex cursor-pointer items-center gap-2 px-4 py-2 text-sm text-[#646363] hover:bg-gray-100'
                  onClick={onAddContact}
                >
                  <Plus className='h-4 w-4' />
                  Add Manually
                </li>
              </ul>
            </div>
          )}
        </div>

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
