'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import { Eye, Share2, Sparkles, Upload } from 'lucide-react'
import { CRMFilter } from './CRMFilter'
import { MetricCard } from './cards/campaign-card'
import { useCRM } from '@/context/crm-context/CRMContext'
import { useRouter } from 'next/navigation'
import moment from 'moment'

interface AddCampaignFormData {
  // send_to_emails: string[]
  // dont_send_to_emails: string[]
  sender_email?: string
  // sender_name: string
  subject?: string
  // time: 'send-now' | 'schedule'
  // delivery_date?: string
  trackClicks?: boolean
  trackOpens?: boolean
  name: string | undefined
  description: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  variables: Record<string, any>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: Record<string, any>
  scheduled: boolean | string
  scheduledAt: string // ISO 8601 date string
  isSentAll: boolean
  status: 'CREATED' | 'SENT' | 'FAILED' | 'CANCELLED' // Possible status values
  numberOfEmailsOpened: number
  numberOfLeadsCame: number
  numberOfEmailsWhenSending: number
  campaignType: 'Email'
  targetAudience: {
    emails: string[]
    exclude_tags: string[]
    exclude_emails: string[]
    tags: string[]
  }
  sentAt: string // ISO 8601 date string
  emailCampaignTagId: string
  startDate: string // ISO 8601 date string
  agencyUserId?: string
  template_id?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export function EditCompaignPage(props: { campaignDetail: AddCampaignFormData }) {
  const { crmDispatch } = useCRM()
  const navigate = useRouter()


  const handleNavigateFromAI = () => {
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    navigate.push('/crm/builder')
  }


  return (
    <div className='p-6'>
      <div className='mb-3 text-xs lg:text-sm'>
        <Link href='/crm/main' className='text-[#646363]'>
          CRM
        </Link>{' '}
        |{' '}
        <Link href='/crm/email-campaigns' className='text-[#646363]'>
          Email Campaign
        </Link>{' '}
        | <span className='text-[#2E6CFF]'>{props?.campaignDetail?.name}</span>
      </div>
      <div className='flex items-center justify-between'>
        <div className='text-2xl font-semibold'>{props?.campaignDetail?.name}</div>
        <div className='flex space-x-2'>
          <Button
            type='button'
            className='flex items-center space-x-2 rounded-[48px] border border-gray-200 bg-white px-4 py-2 text-[14px] text-sm font-medium text-gray-700 hover:bg-gray-50'
          >
            <Share2 size={18} />
            <div>Share Analytics</div>
          </Button>
          <Button onClick={handleNavigateFromAI} className='flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90'>
            <Sparkles className='h-4 w-4' />
            AI Campaign
          </Button>

          <Button className='flex items-center gap-2 rounded-full bg-[#2E6CFF] px-4 text-white hover:bg-[#4169E1]/90'>
            <Upload className='h-5 w-5' />
            Export
          </Button>
        </div>
      </div>
      <hr className='border-0.5 my-4 border-gray-200' />

      <div className='mb-3 grid gap-4 rounded-lg border border-gray-200 px-5 py-6 lg:grid-cols-2'>
        <div className=''>
          <div className='max-w-min rounded-md bg-[#EAF0FF] px-3 py-0.5 text-xs text-[#2E6CFF] lg:rounded-xl lg:text-sm'>
            {props?.campaignDetail?.status === 'SENT' ? 'Sent' : 'Draft'}
          </div>
          <div className='mt-2 text-2xl font-semibold'>{props?.campaignDetail?.senderEmail || 'Waltz Ai'}</div>
          <Button className='mt-5 flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-gray-700 hover:bg-[#4169E1]/90'>
            <Eye className='h-5 w-5' />
            Preview Campaign
          </Button>
        </div>
        <div className='space-y-4 text-xs lg:text-sm'>
          <div className='font-sm flex items-center justify-between'>
            <div>To</div>
            <div className='text-base text-[#646363]'>{props?.campaignDetail?.targetAudience?.emails || 1} leads</div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>From</div>
            <div className='text-base text-[#646363]'>{props?.campaignDetail?.senderEmail || 'buland@email.wz.tc'}</div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>Subject</div>
            <div className='text-base text-[#646363]'>{props?.campaignDetail?.subject || 'New Consultation'}</div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>Send Time</div>
            <div className='text-base text-[#646363]'>
              {moment(props?.campaignDetail?.sendTime).format('MMM DD, YYYY - hh:mm A [ET]') || 'Mar 10, 2025 - 05:51 PM ET'}
            </div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>Email Link</div>
            <div className='text-base text-[#646363]'>
              {props.campaignDetail?.emailLink || 'https://waltz.ai/'}
            </div>
          </div>
        </div>
      </div>

      <CRMFilter title='Campaigns' />
      <div className='grid grid-cols-1 gap-4 border-b pb-4 md:grid-cols-2 lg:grid-cols-4'>
        <MetricCard
          title='Open Rate'
          value='345'
          count='24'
          countType='opened'
          percentage='12,5 %'
          isPositive={true}
          bgColor='bg-[#EAF0FF]'
          tooltipText='Incoming Leads'
        />

        <MetricCard
          title='Click Rate'
          value='17%'
          count='6743'
          countType='clicks'
          bgColor='bg-[#EEF7E8]'
          tooltipText='Completed Leads'
        />

        <MetricCard
          title='Bounce Rate'
          value='4%'
          count='9'
          countType='bounced'
          percentage='1,5 %'
          isPositive={false}
          bgColor='bg-[#F5EEFF]'
          tooltipText='Completed Purchase'
        />

        <MetricCard
          title='Unsubscribed Rate'
          value='4%'
          count='1'
          countType='unsubscribed'
          percentage='1,5 %'
          isPositive={false}
          bgColor='bg-[#FEF3E6]'
          tooltipText=''
        />
      </div>
      <div className='mt-5 rounded-lg border border-gray-200 '>
        <div className='border-b border-gray-200 py-3  px-5 text-base font-semibold'>
          General Information
        </div>
        <div className='grid lg:grid-cols-2  gap-y-6 gap-x-8  text-xs lg:text-sm px-8 pt-3 py-4'>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Successful deliveries</div>
            <div>789</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Clicks per unique opens</div>
            <div>0%</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Total opens</div>
            <div>760</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Total clicks</div>
            <div>0</div>
          </div>
          <div className='flex items-center justify-between py-2'>
            <div>Last opened</div>
            <div>March 10 2025, 5:51 PM </div>
          </div>
          <div className='flex items-center justify-between py-2'>
            <div>Last clicked</div>
            <div>March 10 2025, 5:51 PM </div>
          </div>
        </div>
      </div>
    </div>
  )
}
