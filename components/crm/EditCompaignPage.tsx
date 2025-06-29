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
      <div className='mb-3 text-xs lg:text-sm text-[#E3E5E8]'>
        <Link href='/crm/main' className='text-[#5C6167]'>
          CRM
        </Link>{' '}
        |{' '}
        <Link href='/crm/email-campaigns' className='text-[#5C6167]'>
          Email Campaign
        </Link>{' '}
        | <span className='text-[#FE6434]'>{props?.campaignDetail?.name}</span>
      </div>
      <div className='flex items-center justify-between flex-wrap gap-3'>
        <div className='text-2xl font-bold text-[#1D2126]'>
          {props?.campaignDetail?.name}
        </div>
        <div className='flex space-x-2 flex-wrap'>
          <Button
            type='button'
            onClick={() => setIsShowAnalyticsModal(true)}
            className='flex items-center space-x-2 rounded-[48px] border border-[#D3D6DA] bg-white px-4 py-2 text-[14px] text-sm font-medium text-[#5C6167] hover:bg-gray-50'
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
            className='flex items-center gap-2 rounded-full bg-[#FE6434] px-4 text-white hover:bg-[#FE6434]/90'
          >
            <Upload className='h-5 w-5' />
            Export
          </Button>
        </div>
      </div>
      <hr className='border-0.5 my-4 border-[#E3E5E8]' />

      <div className='mb-3 grid gap-4 rounded-lg border border-[#E3E5E8] px-5 py-6'>
        <div className='flex align-center justify-between flex-wrap gap-4'>
          <div>
            <div className='mt-2 text-2xl font-semibold text-[#1D2126]'>
              {props?.campaignDetail?.senderEmail || 'Waltz Ai'}
            </div>
            <div className='max-w-min rounded-md bg-[#EBF9ED] px-3 py-0.5 text-xs text-[#165020] lg:rounded-xl lg:text-sm'>
              {props?.campaignDetail?.status === 'SENT' ? 'Sent' : 'Draft'}
            </div>
          </div>
          <Button
            onClick={props?.onPreviewTemplate}
            className='mt-5 flex items-center gap-2 rounded-full border border-[#D3D6DA] bg-white px-4 py-1.5 text-[#5C6167] hover:bg-[#4169E1]/90'
          >
            <Eye className='h-5 w-5' />
            Preview Campaign
          </Button>
        </div>
        <hr className='border-0.5 my-4 border-[#E3E5E8]' />
        <div className="grid grid-cols-1 gap-4 space-y-4 text-xs lg:grid-cols-5 lg:text-sm">
          <div className='flex flex-col align-center gap-2'>
            <div className="text-[#5C6167] text-sm">To</div>
            <div className="font-semibold text-[#1D2126]">
              {props?.campaignDetail?.targetAudience?.emails?.length || 1} leads
            </div>
          </div>
          <div className='flex flex-col align-center gap-2'>
            <div className="text-[#5C6167] text-sm">From</div>
            <div className="font-semibold text-[#1D2126]">
              {props?.campaignDetail?.senderEmail || 'no-reply@email.wz.tc'}
            </div>
          </div>
          <div className='flex flex-col align-center gap-2'>
            <div className="text-[#5C6167] text-sm">Subject</div>
            <div className="font-semibold text-[#1D2126]">
              {props?.campaignDetail?.subject || 'New Consultation'}
            </div>
          </div>
          <div className='flex flex-col align-center gap-2'>
            <div className="text-[#5C6167] text-sm">Send Time</div>
            <div className="font-semibold text-[#1D2126]">
              {moment(props?.campaignDetail?.sentAt).format(
                'MMM DD YYYY, h:mm A'
              ) || 'Mar 10 2025, 5:51 PM'}
            </div>
          </div>
          <div className='flex flex-col align-center gap-2'>
            <div className="text-[#5C6167] text-sm">Email Link</div>
            <div className="font-semibold text-[#1D2126] underline break-words">
              {props?.campaignDetail?.emailLink || 'https://waltz.ai/'}
            </div>
          </div>
        </div>
      </div>

      <CRMFilter title='Campaigns' />
      <div className='grid grid-cols-1 gap-4 pb-4 md:grid-cols-2 lg:grid-cols-4'>
        <MetricCard
          title='Open Rate'
          value={`${props.campaignStats?.open_rate || 0}%`}
          count={props?.campaignStats?.total_opens || 0}
          countType='opened'
          percentage={`${props.campaignStats?.open_rate || 0}%`}
          isPositive={true}
          bgColor='bg-[#E5F1FF]'
          tooltipText='Open Rate'
        />

        <MetricCard
          title='Click Rate'
          value={`${props.campaignStats?.click_rate || 0}%`}
          count={props?.campaignStats?.total_clicks || 0}
          countType='clicks'
          percentage={`${props.campaignStats?.click_rate || 0}%`}
          isPositive={true}
          bgColor='bg-[#EBF9ED]'
          tooltipText='Click Rate'
        />

        <MetricCard
          title='Bounce Rate'
          value={`${props?.campaignStats?.bounce_rate || 0}%`}
          count={props?.campaignStats?.total_bounces || 0}
          countType='bounced'
          percentage={`${props.campaignStats?.bounce_rate || 0}%`}
          isPositive={false}
          bgColor='bg-[#ECE9FB]'
          tooltipText='Bounce Rate'
        />

        <MetricCard
          title='Unsubscribed Rate'
          value={`${props?.campaignStats?.unsubscribe_rate || 0}%`}
          count={props?.campaignStats?.total_unsubscribe || 0}
          countType='unsubscribed'
          percentage={`${props.campaignStats?.unsubscribe_rate || 0}%`}
          isPositive={false}
          bgColor='bg-[#FFFAE6]'
          tooltipText='Unsubscribed'
        />
      </div>
      <div className='mt-5'>
        <div className='px-5 py-3 text-[#1D2126] font-bold'>
          General Information
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 px-6 py-4'>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Successful deliveries</div>
            <div className='text-2xl text-[#1D2126] font-bold'>{props?.campaignStats?.total_deliveries || 0}</div>
          </div>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Total opens</div>
            <div className='text-2xl text-[#1D2126] font-bold'>{props?.campaignStats?.total_opens || 0}</div>
          </div>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Last opened</div>
            <div className='text-2xl text-[#1D2126] font-bold'>
              {props?.campaignStats?.last_opened_at
                ? moment(props.campaignStats.last_opened_at).format('MMM DD YYYY, h:mm A')
                : '-'}
            </div>
          </div>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Clicks per unique opens</div>
            <div className='text-2xl text-[#1D2126] font-bold'>{props?.campaignStats?.click_rate || 0}%</div>
          </div>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Total clicks</div>
            <div className='text-2xl text-[#1D2126] font-bold'>{props?.campaignStats?.total_clicks || 0}</div>
          </div>
          <div className='rounded-md border border-[#E3E5E8] p-4 text-sm'>
            <div className='text-[#5C6167] text-sm font-normal'>Last clicked</div>
            <div className='text-2xl text-[#1D2126] font-bold'>
              {props?.campaignStats?.last_clicked_at
                ? moment(props.campaignStats.last_clicked_at).format('MMM DD YYYY, h:mm A')
                : '-'}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
