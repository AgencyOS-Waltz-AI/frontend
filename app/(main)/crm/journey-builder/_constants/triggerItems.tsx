export const TRIGGERS = [
  {
    groupLabel: 'CONTACT',
    items: [
      {
        id: 'contact-added',
        label: 'Contact added to list',
        type: 'triggerNode' as const,
        icon: '/images/user-add.svg'
      },
      {
        id: 'user-submit-form',
        label: 'User submit a form',
        type: 'triggerNode' as const,
        icon: '/images/user-tick.svg'
      },
      {
        id: 'tag-added-removed',
        label: 'Tag added/removed',
        type: 'triggerNode' as const,
        icon: '/images/tag.svg'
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
        icon: '/images/mail.svg'
      },
      {
        id: 'email-not-opened',
        label: 'Email not opened',
        type: 'triggerNode' as const,
        icon: '/images/mail.svg'
      },
      {
        id: 'link-clicked',
        label: 'Link clicked in an email',
        type: 'triggerNode' as const,
        icon: '/images/mail-tick.svg'
      },
      {
        id: 'email-replied',
        label: 'Email replied',
        type: 'triggerNode' as const,
        icon: '/images/mail-replied.svg'
      },
      {
        id: 'email-not-delivered',
        label: 'Email not delivered',
        type: 'triggerNode' as const,
        icon: '/images/mail-cross.svg'
      },
      {
        id: 'unsubscribed',
        label: 'Unsubscribed from emails',
        type: 'triggerNode' as const,
        icon: '/images/mail-remove.svg'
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
        icon: '/images/calendar-alt.svg'
      },
      {
        id: 'delayed-after-action',
        label: 'Delayed after action',
        type: 'triggerNode' as const,
        icon: '/images/clock.svg'
      },
      {
        id: 'recurring-schedule',
        label: 'Recurring schedule',
        type: 'triggerNode' as const,
        icon: '/images/calendar-sync.svg'
      }
    ]
  }
]
