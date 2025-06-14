// app/(main)/crm/journey-builder/_components/setting-sidebar/modals/if-else-filters-modal/constants.ts
import { FieldOption } from "./types"

export const FIELD_OPTIONS: FieldOption[] = [
    // Contact Details Group
    {
      value: 'firstName',
      label: 'First Name',
      type: 'contact',
      group: 'Contact Details'
    },
    {
      value: 'lastName',
      label: 'Last Name',
      type: 'contact',
      group: 'Contact Details'
    },
    {
      value: 'userEmail',
      label: 'Email Address',
      type: 'contact',
      group: 'Contact Details'
    },
    {
      value: 'phoneNumber',
      label: 'Mobile Phone Number',
      type: 'contact',
      group: 'Contact Details'
    },
    {
      value: 'updateAt',
      label: 'Edit Date',
      type: 'contact',
      group: 'Contact Details'
    },
    {
      value: 'createdAt',
      label: 'Creation Date',
      type: 'contact',
      group: 'Contact Details'
    },
  
    // Email Group
    {
      value: 'email_campaign_subscriptions',
      label: 'Email Campaign Subscriptions',
      type: 'email',
      group: 'Email'
    },
    { value: 'email_sent', label: 'Email Sent', type: 'email', group: 'Email' },
    {
      value: 'email_received',
      label: 'Email Received',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'email_opened',
      label: 'Email Opened',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'link_clicked',
      label: 'Link Clicked in an Email',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'unsubscribed',
      label: 'Unsubscribed from Email',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'soft_bounce',
      label: 'Email Classed as Soft Bounce',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'hard_bounce',
      label: 'Email Classed as Hard Bounce',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'email_not_sent',
      label: 'Email Not Sent',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'email_not_received',
      label: 'Email Not Received',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'email_not_opened',
      label: 'Email Not Opened',
      type: 'email',
      group: 'Email'
    },
    {
      value: 'link_not_clicked',
      label: 'Link Not Clicked in an Email',
      type: 'email',
      group: 'Email'
    }
  ]
  
  export const EMAIL_OPERATORS = [
    { value: 'any_type', label: 'Any Type of Email' },
    { value: 'campaign', label: 'Email Campaign' }
  ]
  
  export const TIME_OPERATORS = [
    { value: 'exactly', label: 'Exactly' },
    { value: 'not_equal', label: 'Is Not Equal To' },
    { value: 'at_least', label: 'At Least' },
    { value: 'more_than', label: 'More Than' },
    { value: 'less_than', label: 'Less Than' }
  ]
  
  export const TIME_PERIODS = [
    { value: 'overall', label: 'Over All Time' },
    { value: 'exact_date', label: 'Exact Date' },
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
    { value: 'fixed_period', label: 'Fixed Period' }
  ]
  
  export const CONTACT_OPERATORS = [
    { value: 'is_equal_to', label: 'Is Equal To' },
    { value: 'is_not_equal_to', label: 'Is Not Equal To' },
    { value: 'contains', label: 'Contains' },
    { value: 'does_not_contain', label: 'Does Not Contain' },
    { value: 'is_empty', label: 'Is Empty' },
    { value: 'has_any_value', label: 'Has Any Value' }
  ]