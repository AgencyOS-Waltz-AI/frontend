'use client'
import { EditCompaignPage } from '@/components/crm/EditCompaignPage'
import Button from '@/components/ui/Button'
import { useCRM } from '@/context/crm-context/CRMContext'
import {
  getSingleEmailCampaign,
  getSingleEmailCampaignStats
} from '@/lib/crm-services'
import { exportEmailHtml } from '@/utils/utils'
import moment from 'moment'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import React, { useState } from 'react'
import CampaignDetailSkeleton from '@/components/crm/CampaignDetailSkeleton'

type Props = {
  params: {
    campaignid: string | number
  }
}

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

export default function EditCampaign({ params }: Props) {
  const [formData, setFormData] = React.useState<AddCampaignFormData>()
  const [formStats, setFormStats] = React.useState()
  const [__html, setHtml] = useState('')
  const { crmState, crmDispatch } = useCRM()
  const navigate = useRouter()

  React.useEffect(() => {
    if (params.campaignid) {
      onGetCampaignDetail()
      onGetCampaignStats()
    }
  }, [params.campaignid])

  const onGetCampaignDetail = async () => {
    try {
      const response = await getSingleEmailCampaign({
        campaign_id: params.campaignid
      })
      if (response) {
        setFormData(response)

        const content =
          response?.content === 'string'
            ? JSON.parse(response?.content)
            : response?.content

        const contentHtml =
          response?.contentHtml === 'string'
            ? JSON.parse(response?.contentHtml)
            : response?.contentHtml

        const html =
          (content?.css &&
            content?.html &&
            exportEmailHtml(
              JSON.parse(content?.html),
              JSON.parse(content?.css)
            )) ||
          (contentHtml?.html && JSON.parse(contentHtml?.html))
        setHtml(html)
      }
    } catch (error) {
      console.error(error, 'error')
    }
  }

  const onGetCampaignStats = async () => {
    try {
      const response = await getSingleEmailCampaignStats({
        campaign_id: params.campaignid
      })
      if (response) {
        setFormStats(response)
      }
    } catch (error) {
      console.error(error, 'error')
    }
  }

  if (!formData) {
    return <CampaignDetailSkeleton />
  }

  if (crmState.isDetailCompaignScreen) {
    return (
      <div className='mt-5 flex w-full flex-col justify-between space-x-4 space-y-4 pl-3 pr-10 lg:flex-row lg:space-y-0'>
        <div className='lg:w-1/2'>
          <div className='mb-3 text-xs text-[#E3E5E8] lg:text-sm'>
            <Link href='/crm/main' className='text-sm text-[#5C6167]'>
              CRM
            </Link>{' '}
            |{' '}
            <Link
              href='/crm/email-campaigns'
              className='text-sm text-[#5C6167]'
            >
              Email Campaign
            </Link>{' '}
            | <span className='text-[#FE6434]'>Campaign Name</span>
          </div>
          <div className='rounded-lg border border-[#D3D6DA] p-4'>
            <div className='max-w-min rounded-md bg-[#E5F1FF] px-3 py-0.5 text-xs text-[#002E66] lg:rounded-xl lg:text-sm'>
              Sending
            </div>
            <div className='mt-2 text-2xl font-semibold text-[#1D2126]'>
              {formData?.senderName || 'Waltz Ai'}
            </div>
            <p className='text-sm font-medium text-[#5C6167]'>
              Provide email addresses, which will be using for email marketing
              campaign.
            </p>
            <div className='mt-10 space-y-4'>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>To</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.targetAudience?.emails?.length || 2} leads
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>From</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.senderEmail || 'no-reply@email.wz.tc'}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Subject</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {formData?.subject || 'New Consumer Sale'}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Send Time</div>
                <div className='text-base font-medium text-[#1D2126]'>
                  {moment(formData?.scheduledAt).format('MMM D, YYYY hh:mm a')}
                </div>
              </div>
              <div className='font-sm flex items-center justify-between text-[#5C6167]'>
                <div>Email Link</div>
                <div className='text-base font-medium text-[#1D2126]'>N/A</div>
              </div>
            </div>
          </div>
          <Button
            variant={'cta'}
            size={'cta'}
            onClick={() => {
              crmDispatch({
                type: 'SET_DETAIL_COMPAIGN_SCREEN',
                payload: false
              })
              navigate.push('/crm/email-campaigns')
            }}
            className='mt-6 bg-[#FE6434] py-3 text-white duration-100 ease-in-out hover:bg-[#FE6434]/90 hover:text-white'
          >
            Back to Campaigns
          </Button>
        </div>
        <div className='flex items-center justify-end lg:w-1/2'>
          <div className='pointer-events-none max-h-[600px] min-h-[500px] w-full select-none overflow-auto rounded-lg bg-[#FFF0EB] px-5 py-5 pb-0'>
            <div
              dangerouslySetInnerHTML={{
                __html
              }}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <EditCompaignPage
      campaignDetail={formData ?? ({} as AddCampaignFormData)}
      campaignStats={formStats}
      onPreviewTemplate={() => {
        crmDispatch({
          type: 'SET_DETAIL_COMPAIGN_SCREEN',
          payload: true
        })
      }}
    />
  )
}
