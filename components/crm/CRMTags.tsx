'use client'

import React, { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useCRM } from '@/context/crm-context/CRMContext'
import moment from 'moment'

interface TagRowProps {
  count: string
  tag: string
  onSendEmail: () => void
}

const TagRow = ({ count, tag, onSendEmail }: TagRowProps) => (
  <div className='flex items-center justify-between py-3'>
    <div className='flex items-center gap-4'>
      <span className='text-2xl font-medium'>{count}</span>
      <span className='cursor-pointer rounded-xl bg-[#F6F6F6] px-3 py-0.5 text-sm font-medium text-blue-500 hover:underline'>
        {tag}
      </span>
    </div>
    <Button
      variant='ghost'
      onClick={onSendEmail}
      className='flex items-center gap-2 text-gray-500 hover:bg-transparent'
    >
      <Send className='h-5 w-5' />
      Send Email
    </Button>
  </div>
)

export function CRMTags() {
  const navigate = useRouter()
  const { crmState, crmDispatch } = useCRM()
  const [formattedDateRange, setFormattedDateRange] = useState('')

    useEffect(() => {
      if (crmState?.datePicker?.dateRange[0]) {
        const startDate = moment(crmState?.datePicker?.dateRange[0]?.startDate).format('DD MMM HH:mm')
        const endDate = moment(crmState?.datePicker?.dateRange[0]?.endDate).format('DD MMM HH:mm')
        setFormattedDateRange(`${startDate} - ${endDate}`)
      }
    }, [crmState?.datePicker.dateRange])

  return (
    <div className='mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {/* Tags Section */}
      <div className='rounded-xl border sm:col-span-2'>
        <div className='flex items-center justify-between p-4'>
          <div>
            <h2 className='text-lg font-semibold 2xl:text-xl'>Tags</h2>
            <p className='mt-1 text-sm text-gray-500'>
              Your contacts, organized by your tags.
            </p>
          </div>
          <Button
            onClick={() => navigate.push('/crm/tags')}
            className='bg-transparent text-base font-semibold text-blue-500 hover:bg-transparent hover:text-blue-600'
          >
            View All
          </Button>
        </div>
        <hr className='border-gray-200' />

        <div className='p-4'>
          <TagRow
            count='46'
            tag='Influencer'
            onSendEmail={() =>
              // crmDispatch({ type: 'SET_COMPAIGN_TYPE_MODAL', payload: true })
              crmDispatch({
                type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                payload: true
              })
            }
          />
          <TagRow
            count='46'
            tag='2025'
            onSendEmail={() =>
              // crmDispatch({ type: 'SET_COMPAIGN_TYPE_MODAL', payload: true })
              crmDispatch({
                type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                payload: true
              })
            }
          />
          <TagRow
            count='578'
            tag='New Commers'
            onSendEmail={() =>
              // crmDispatch({ type: 'SET_COMPAIGN_TYPE_MODAL', payload: true })
              crmDispatch({
                type: 'SET_IS_COMPAIGN_CREATE_MODAL',
                payload: true
              })
            }
          />
        </div>
      </div>

      {/* Audience Growth Section */}
      <div className='rounded-xl border p-3 flex flex-col justify-between'>
        <div className='flex  flex-col'>
          <h2 className='text-lg font-semibold 2xl:text-xl'>Audience growth</h2>
          <p className='mt-1 text-sm text-gray-500'>{formattedDateRange}</p>

          <div className='mt-6'>
            <div className='flex items-baseline justify-between'>
              <span className='text-2xl font-bold xl:text-4xl'>892</span>
              <span className='text-lg text-green-500'>+12,5 %</span>
            </div>
          </div>
        </div>
        <div className='relative mt-6 h-[120px]'>
          <img
            src='/images/growth-chart.png'
            alt='Audience Growth Chart'
            className='h-full w-full object-cover'
          />
        </div>
      </div>

      {/* Send Mass Emails Card */}
      <div className='rounded-xl bg-[#4169E1] p-4 text-white'>
        <div className='h-28 md:h-32 flex items-start justify-start relative'>
          <img
            src='/images/email-icon.svg'
            alt='Email Icon'
            className='h-28 md:h-32 md:w-32 object-cover absolute -left-6 md:-left-6'
          />
        </div>
        <h2 className='mb-3 text-base font-semibold'>Send Mass Emails</h2>
        <p className='mb-3 text-sm text-white/90'>
          Just in one minut you can send your email over all leads
        </p>
        <Button
          className='bg-transparent p-0 text-lg text-white underline underline-offset-4 hover:bg-transparent hover:text-white/90'
        >
          Send Now
        </Button>
      </div>
    </div>
  )
}
