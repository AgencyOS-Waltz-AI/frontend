'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { Plus, Send, ChevronDown, ChevronUp } from 'lucide-react'
import Title from '@/components/ui/Title'
import { useCRM } from '@/context/crm-context/CRMContext'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useIsMobile } from '@/hooks/use-mobile'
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
  const isMobile = useIsMobile()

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

  const router = useRouter()

  return (
    <div className='flex flex-col justify-between border-b border-gray-200 pb-5 md:flex-row md:items-center'>
      <div>
        <Title tag='h2' text='CRM' className='text-2xl leading-[56px]' />
        <h3 className='mb-4 mt-1 text-sm text-ui-plainGrey md:mb-0'>
          Capture, manage, and engage leads with AI-powered email creation.
        </h3>
      </div>
      <div className='mt-3 flex items-center gap-3 md:mt-0'>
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
            className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[999px] border border-solid border-neutral-100 bg-[#E3E5E8] px-4 py-3'
          >
            Add Contact
            {isDropdownVisible ? (
              <ChevronUp className='h-4 w-4' />
            ) : (
              <ChevronDown className='h-4 w-4' />
            )}
          </button>

          {/* Dropdown */}
          {isDropdownVisible && (
            <div className='absolute left-0 z-10 mt-2 w-44 rounded-md border border-neutral-100 bg-[#FFFFFF] shadow-lg'>
              <ul className='py-2'>
                <li
                  className='flex cursor-pointer items-center gap-2 px-4 py-2 text-sm text-[#646363] hover:bg-gray-100'
                  onClick={() => router.push('./import-contacts')}
                >
                  <Image
                    src='/images/document-upload.svg'
                    alt='Import'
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
          variant='orange'
          className='flex h-[40px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[48px] bg-[#FE6434] px-4 py-3 text-white hover:bg-[#FE6434]/90'
        >
          <Send className='h-4 w-4' />
          Create Campaign
        </Button>
      </div>
    </div>
  )
}
