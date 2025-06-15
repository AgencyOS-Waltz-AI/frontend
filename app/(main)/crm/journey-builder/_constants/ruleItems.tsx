export const RULES = [
  {
    id: 'if-else',
    label: 'If/Else',
    type: 'ruleNode' as const,
    icon: '/images/fork.svg',
    nodeType: 'BRANCH_RULE'
  },
  {
    id: 'ab-split',
    label: 'A/B Split',
    type: 'ruleNode' as const,
    icon: '/images/fork.svg',
    nodeType: 'AB_SPLIT'
  },
  // {
  //   id: 'wait-for-trigger',
  //   label: 'Wait for trigger',
  //   type: 'ruleNode' as const,
  //   icon: '/images/pause-circle.svg',
  //   nodeType: 'WAIT_FOR_TRIGGER'
  // },
  {
    id: 'time-delay',
    label: 'Time delay',
    type: 'ruleNode' as const,
    icon: '/images/clock-rule.svg',
    nodeType: 'TIME_DELAY'
  }
]
