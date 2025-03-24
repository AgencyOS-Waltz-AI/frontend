export interface EmailCampaignData {
    id?: string | number;
    name: string;
    description: string;
    subject: string;
    variables: Record<string, any>;
    content: Record<string, any>;
    scheduled: boolean;
    scheduledAt: string; // ISO 8601 date string
    isSentAll: boolean;
    status: "CREATED" | "SENT" | "FAILED" | "CANCELLED"; // Possible status values
    numberOfEmailsOpened: number;
    numberOfLeadsCame: number;
    numberOfEmailsWhenSending: number;
    campaignType: "Email";
    targetAudience: Record<string, any>;
    sentAt: string; // ISO 8601 date string
    agencyUserId: string;
    emailCampaignTagId: string;
    startDate: string; // ISO 8601 date string
    template_id?: string
    senderName?: string
    trackClicks?: boolean,
    trackOpens?: boolean
  }