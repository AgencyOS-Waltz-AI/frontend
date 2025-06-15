export const ACTIONS = [
  {
    id: 'send-email',
    label: 'Send an email',
    type: 'actionNode' as const,
    icon: '/images/mail-out.svg',
    nodeType: 'SEND_EMAIL'
  },
  {
    id: 'tag-untag',
    label: 'Tag/Untag',
    type: 'actionNode' as const,
    icon: '/images/tag-action.svg',
    nodeType: 'TAG_UNTAG'
  }
  // {
  //   id: 'unsubscribe',
  //   label: 'Unsubscribe',
  //   type: 'actionNode' as const,
  //   icon: '/images/mail-remove-action.svg',
  //   nodeType: 'UNSUBSCRIBED'
  // }
]
