export interface BaseNodeSettings {
  type: string
  }
  
  export interface ContactAddedToListSettings extends BaseNodeSettings {
  type: 'contact_added'
  listIds: string[]
}

export interface FormSubmissionSettings {
  type: 'form_submission'
  formId: string
}

export interface TagAddedRemovedSettings {
  type: 'tag_added_removed'
  tagId: string
  action: 'added' | 'removed'
}

export interface EmailOpenedSettings {
  type: 'email_opened'
  emailCampaignId: string
}

export interface EmailNotOpenedSettings {
  type: 'email_not_opened'
  emailCampaignId: string
  waitTime: number
  waitTimeUnit: 'hours' | 'days' | 'weeks'
}

export interface EmailLinkClickedSettings {
  type: 'link_clicked'
  emailCampaignId: string
  url: string
}

export interface EmailRepliedSettings {
  type: 'email_replied'
  emailCampaignId: string
}

export interface EmailNotDeliveredSettings {
  type: 'email_not_delivered'
  emailCampaignId: string
  bounceType: 'soft' | 'hard'
}

export interface EmailUnsubscribedSettings {
  type: 'email_unsubscribed'
  emailCampaignId: string
}

export interface SpecificDateSettings {
  type: 'specific_date'
  triggerType: 'birthday' | 'anniversary' | 'custom'
  dateTime: string
  timezone: string
}

export interface DelayedAfterActionSettings {
  type: 'delayed_after_action'
  actionType: string
  delayDuration: number
  delayUnit: 'minutes' | 'hours' | 'days' | 'weeks'
}

export interface RecurringScheduleSettings {
  type: 'recurring_schedule'
  frequency: 'daily' | 'weekly' | 'monthly'
  timing: string
}

export interface SendEmailSettings {
  type: 'send_email'
  templateId: string
  sender: {
    email: string
    name: string
  }
  subject: string
}

export interface TagUntagSettings {
  type: 'tag_untag'
  tagId: string
  action: 'added' | 'removed'
}

export interface UnsubscribeSettings {
  type: 'unsubscribe'
  action: 'unsubscribe'
}

export interface Condition {
  field: string
  operator: string
  value: string[]
}

export interface IfElseSettings {
  type: 'if_else'
  conditions: Condition[]
}

export interface ABSplitSettings {
  type: 'ab_split'
  splitPercentage: number // Value between 0-100 representing the A path percentage
}

export interface WaitForTriggerSettings {
  type: 'wait_for_trigger'
  triggerType: string
  timeLimit: {
    enabled: boolean
    duration: number
    unit: 'minutes' | 'hours' | 'days' | 'weeks'
  }
}

export interface TimeDelaySettings {
  type: 'time_delay'
  duration: number
  unit: 'minutes' | 'hours' | 'days' | 'weeks'
}

export interface ActionSettings {
  actionType: string
  nodeId: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export interface TriggerSettings {
  triggerType: string
  nodeId: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export interface RuleSettings {
  ruleType: string
  nodeId: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any
}

export type NodeSettings = TriggerSettings | ActionSettings | RuleSettings
