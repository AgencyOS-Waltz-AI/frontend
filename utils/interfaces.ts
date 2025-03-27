export interface EmailCampaignData {
    id?: string | number;
    name: string | undefined;
    description?: string;
    subject?: string;
    variables: JSON | null | object | string
    content?: JSON | null | object | string
    contentHtml: JSON | null | object | string
    scheduled: boolean | string
    scheduledAt: string // ISO 8601 date string
    isSentAll: boolean
    status: 'IN_PROGRESS' | 'SENT' | 'DRAFT' | 'CREATED' 
    numberOfEmailsOpened: number;
    numberOfLeadsCame: number;
    numberOfEmailsWhenSending: number;
    campaignType: "Email";
    targetAudience: {
      emails: string[]
      exclude_tags: string[]
      exclude_emails: string[]
      tags: string[]
    },
    sentAt: string; // ISO 8601 date string
    agencyUserId?: string;
    emailCampaignTagId?: string;
    startDate: string; // ISO 8601 date string
    template_id?: string
    senderName?: string
    senderEmail?: string
    trackClick?: boolean,
    trackOpen?: boolean

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any
  }

  export interface TemplateDetail {
    content: JSON | null | object | string
    variables: JSON | null | object | string
    contentHtml: JSON | null | object | string
    isSentAll?: boolean
  }
  
export interface TooltipProps {
    tooltipText: string;
    children: React.ReactNode;
  }