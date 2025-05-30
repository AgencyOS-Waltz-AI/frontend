export const ACTIONS = [
  {
    id: 'send-email',
    label: 'Send an email',
    type: 'actionNode' as const,
    icon: '/images/mail-out.svg'
  },
  {
    id: 'tag-untag',
    label: 'Tag/Untag',
    type: 'actionNode' as const,
    icon: '/images/tag-action.svg'
  },
  {
    id: 'unsubscribe',
    label: 'Unsubscribe',
    type: 'actionNode' as const,
    icon: '/images/mail-remove-action.svg'
  }
];