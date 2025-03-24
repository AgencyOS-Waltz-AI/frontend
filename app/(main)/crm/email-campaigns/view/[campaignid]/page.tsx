'use client'
import { EditCompaignPage } from '@/components/crm/EditCompaignPage'
import { getSingleEmailCampaign } from '@/lib/crm-services'
import React from 'react'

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

  React.useEffect(() => {
    if (params.campaignid) {
      onGetCampaignDetail()
    }
  }, [params.campaignid])

  const onGetCampaignDetail = async () => {
    try {
      const response = await getSingleEmailCampaign({
        campaign_id: params.campaignid
      })
      if (response) {
        setFormData(response)
      }
    } catch (error) {
      console.log(error, 'error')
    }
  }

  return (
    <EditCompaignPage
      campaignDetail={formData ?? ({} as AddCampaignFormData)}
    />
  )
}
