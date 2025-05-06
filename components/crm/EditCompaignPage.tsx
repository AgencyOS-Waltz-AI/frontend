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
import ModalShareCampaignAnalytics from './modals/ModalShareCampaignAnalytics'
import { useToast } from '@/hooks/use-toast'
import { saveAs } from 'file-saver'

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

export function EditCompaignPage(props: {
  campaignDetail: AddCampaignFormData
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  campaignStats: any
  onPreviewTemplate: () => void
}) {
  const { toast } = useToast()
  const { crmDispatch } = useCRM()
  const navigate = useRouter()
  const [isShowAnalyticsModal, setIsShowAnalyticsModal] = React.useState(false)

  const handleNavigateFromAI = () => {
    crmDispatch({ type: 'SET_IS_SHOWING_COPILOT_SIDEBAR', payload: true })
    navigate.push('/crm/builder')
  }

  const handleCopyToClipboard = () => {
    const currentUrl = window.location.href
    setTimeout(() => {
      setIsShowAnalyticsModal(false)
    }, 2000)
    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        toast({
          description: 'Campaign link copied to clipboard',
          duration: 3000
        })
      })
      .catch(err => console.error('Failed to copy:', err))
  }

  const handleExportData = () => {
    const formData = props?.campaignDetail

    if (!formData) {
      alert('No campaign data available.')
      return
    }

    // Extract required fields
    const toEmails = formData?.targetAudience?.emails || 0
    const fromEmail = formData?.senderEmail || 'N/A'
    const subject = formData?.subject || 'N/A'
    const sendTime = new Date(formData?.sentAt).toLocaleString('en-US', {
      timeZone: 'America/New_York', // Convert to ET
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })

    // Format CSV content
    const exportData = [
      [
        'To',
        'From',
        'Subject',
        'Send Time',
        'Open Rate',
        'Click Rate',
        'Bounce Rate',
        'Unsubscribed',
        'Total Delieveries',
        'Total Clicks',
        'Total Unique Clicks'
      ],
      [
        `${toEmails} leads`,
        fromEmail,
        subject,
        sendTime,
        props?.campaignStats?.open_rate || 0,
        props?.campaignStats?.bounce_rate || 0,
        props?.campaignStats?.unsubscribed_rate || 0,
        props?.campaignStats?.total_deliveries || 0,
        props?.campaignStats?.total_clicks || 0,
        props?.campaignStats?.total_unique_clicks
      ]
    ]

    // Convert to CSV format
    const formattedData = exportData.map(row => row.join(',')).join('\n')
    const blob = new Blob([formattedData], {
      type: 'text/csv;charset=utf-8;'
    })

    // Save as CSV file
    saveAs(blob, 'campaign_data.csv')
  }

  return (
    <div className='p-6'>
      {isShowAnalyticsModal && (
        <ModalShareCampaignAnalytics
          onClose={() => setIsShowAnalyticsModal(false)}
          link={window.location.href}
          onCopyToClipboard={handleCopyToClipboard}
        />
      )}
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
        <div className='text-2xl font-semibold'>
          {props?.campaignDetail?.name}
        </div>
        <div className='flex space-x-2'>
          <Button
            type='button'
            onClick={() => setIsShowAnalyticsModal(true)}
            className='flex items-center space-x-2 rounded-[48px] border border-gray-200 bg-white px-4 py-2 text-[14px] text-sm font-medium text-gray-700 hover:bg-gray-50'
          >
            <Share2 size={18} />
            <div>Share Analytics</div>
          </Button>
          <Button
            onClick={handleNavigateFromAI}
            className='flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#2E6CFF,#5A41E1,#C140D1)] px-6 py-2 font-medium text-white shadow-md transition hover:opacity-90'
          >
            <Sparkles className='h-4 w-4' />
            AI Campaign
          </Button>

          <Button
            onClick={handleExportData}
            className='flex items-center gap-2 rounded-full bg-[#2E6CFF] px-4 text-white hover:bg-[#4169E1]/90'
          >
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
          <div className='mt-2 text-2xl font-semibold'>
            {props?.campaignDetail?.senderEmail || 'Waltz Ai'}
          </div>
          <Button
            onClick={props?.onPreviewTemplate}
            className='mt-5 flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-gray-700 hover:bg-[#4169E1]/90'
          >
            <Eye className='h-5 w-5' />
            Preview Campaign
          </Button>
        </div>
        <div className='space-y-4 text-xs lg:text-sm'>
          <div className='font-sm flex items-center justify-between'>
            <div>To</div>
            <div className='text-base text-[#646363]'>
              {props?.campaignDetail?.targetAudience?.emails?.length || 1} leads
            </div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>From</div>
            <div className='text-base text-[#646363]'>
              {props?.campaignDetail?.senderEmail || 'no-reply@email.wz.tc'}
            </div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>Subject</div>
            <div className='text-base text-[#646363]'>
              {props?.campaignDetail?.subject || 'New Consultation'}
            </div>
          </div>
          <div className='font-sm flex items-center justify-between'>
            <div>Send Time</div>
            <div className='text-base text-[#646363]'>
              {moment(props?.campaignDetail?.sendTime).format(
                'MMM DD, YYYY - hh:mm A [ET]'
              ) || 'Mar 10, 2025 - 05:51 PM ET'}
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
          value={props?.campaignStats?.total_opens || 0}
          count={props?.campaignStats?.total_opens || 0}
          countType='opened'
          percentage={`${props.campaignStats?.total_opens || 0}%`}
          isPositive={true}
          bgColor='bg-[#EAF0FF]'
          tooltipText='Open Rate'
        />

        <MetricCard
          title='Click Rate'
          value={props?.campaignStats?.click_rate || 0}
          count={props?.campaignStats?.click_rate || 0}
          countType='clicks'
          bgColor='bg-[#EEF7E8]'
          tooltipText='Click Rate'
        />

        <MetricCard
          title='Bounce Rate'
          value={props?.campaignStats?.bounce_rate || 0}
          count={props?.campaignStats?.bounce_rate || 0}
          countType='bounced'
          percentage={`${props.campaignStats?.bounce_rate || 0}%`}
          isPositive={false}
          bgColor='bg-[#F5EEFF]'
          tooltipText='Bounce Rate'
        />

        <MetricCard
          title='Unsubscribed Rate'
          value={props?.campaignStats?.unsubscribed_rate || 0}
          count={props?.campaignStats?.unsubscribed_rate || 0}
          countType='unsubscribed'
          percentage={`${props.campaignStats?.unsubscribed_rate || 0}%`}
          isPositive={false}
          bgColor='bg-[#FEF3E6]'
          tooltipText='Unsubscribed'
        />
      </div>
      <div className='mt-5 rounded-lg border border-gray-200'>
        <div className='border-b border-gray-200 px-5 py-3 text-base font-semibold'>
          General Information
        </div>
        <div className='grid gap-x-8 gap-y-6 px-8 py-4 pt-3 text-xs lg:grid-cols-2 lg:text-sm'>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Successful deliveries</div>
            <div>{props?.campaignStats?.total_deliveries || 0}</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Clicks per unique opens</div>
            <div>{props?.campaignStats?.clicks_rate || 0}%</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Total opens</div>
            <div>{props?.campaignStats?.total_opens || 0}</div>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 py-2'>
            <div>Total clicks</div>
            <div>{props?.campaignStats?.total_clicks || 0}</div>
          </div>
          <div className='flex items-center justify-between py-2'>
            <div>Last opened</div>
            <div>
              {moment(props?.campaignStats?.last_opened).format(
                'MMM DD, YYYY - hh:mm A [ET]'
              )}{' '}
            </div>
          </div>
          <div className='flex items-center justify-between py-2'>
            <div>Last clicked</div>
            <div>
              {moment(props?.campaignStats?.last_clicked).format(
                'MMM DD, YYYY - hh:mm A [ET]'
              )}{' '}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
