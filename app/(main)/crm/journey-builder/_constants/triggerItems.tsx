export const TRIGGERS = [
  {
    groupLabel: 'CONTACT',
    items: [
      {
        id: 'contact-added',
        label: 'Contact added to list',
        type: 'triggerNode' as const,
        icon: '/images/user-add.svg',
        nodeType: 'CONTACT_ADDED'
      },
      // {
      //   id: 'user-submit-form',
      //   label: 'User submit a form',
      //   type: 'triggerNode' as const,
      //   icon: '/images/user-tick.svg',
      //   nodeType: 'FORM_SUBMISSION'
      // },
      {
        id: 'tag-added-removed',
        label: 'Tag added/removed',
        type: 'triggerNode' as const,
        icon: '/images/tag.svg',
        nodeType: 'TAG_ADDED_REMOVED'
      }
    ]
  },
  {
    groupLabel: 'EMAIL ACTIVITY',
    items: [
      {
        id: 'email-opened',
        label: 'Email opened',
        type: 'triggerNode' as const,
        icon: '/images/mail.svg',
        nodeType: 'EMAIL_OPENED'
      },
      {
        id: 'email-not-opened',
        label: 'Email not opened',
        type: 'triggerNode' as const,
        icon: '/images/mail.svg',
        nodeType: 'EMAIL_NOT_OPENED'
      },
      {
        id: 'link-clicked',
        label: 'Link clicked in an email',
        type: 'triggerNode' as const,
        icon: '/images/mail-tick.svg',
        nodeType: 'LINK_CLICKED'
      },
      {
        id: 'email-replied',
        label: 'Email replied',
        type: 'triggerNode' as const,
        icon: '/images/mail-replied.svg',
        nodeType: 'EMAIL_REPLIED'
      },
      {
        id: 'email-not-delivered',
        label: 'Email not delivered',
        type: 'triggerNode' as const,
        icon: '/images/mail-cross.svg',
        nodeType: 'EMAIL_BOUNCED'
      },
      {
        id: 'unsubscribed',
        label: 'Unsubscribed from emails',
        type: 'triggerNode' as const,
        icon: '/images/mail-remove.svg',
        nodeType: 'EMAIL_UNSUBSCRIBED'
      }
    ]
  },
  {
    groupLabel: 'TIME BASED',
    items: [
      {
        id: 'specific-date',
        label: 'Specific date',
        type: 'triggerNode' as const,
        icon: '/images/calendar-alt.svg',
        nodeType: 'SPECIFIC_DATE'
      },
      {
        id: 'delayed-after-action',
        label: 'Delayed after action',
        type: 'triggerNode' as const,
        icon: '/images/clock.svg',
        nodeType: 'DELAYED_AFTER_ACTION'
      },
      {
        id: 'recurring-schedule',
        label: 'Recurring schedule',
        type: 'triggerNode' as const,
        icon: '/images/calendar-sync.svg',
        nodeType: 'RECURRING_SCHEDULE'
      }
    ]
  }
]
