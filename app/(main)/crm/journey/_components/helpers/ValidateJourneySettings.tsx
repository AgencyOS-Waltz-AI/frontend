// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function validateJourneySettings(payload: any): string | null {
  const triggerNodes = payload.steps.nodes.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (node: any) => node.type === 'triggerNode'
  )
  for (const triggerNode of triggerNodes) {
    const settings = triggerNode.settings

    // Contact added to list
    if (
      triggerNode.nodeType === 'CONTACT_ADDED' &&
      (!settings?.listIds || settings.listIds.length === 0)
    ) {
      return 'Please select a list for the "Contact added to list" trigger before activating the journey.'
    }

    // Tag added/removed
    if (
      triggerNode.nodeType === 'TAG_ADDED_REMOVED' &&
      (!settings?.tagId || !settings?.action)
    ) {
      return 'Please select a tag and action for the "Tag added/removed" trigger before activating the journey.'
    }

    // Specific date
    if (
      triggerNode.nodeType === 'SPECIFIC_DATE' &&
      (!settings?.dateTime ||
        settings.dateTime === '' ||
        !settings?.timezone ||
        settings?.timezone === '')
    ) {
      return 'Please select a date and time for the "Specific date" trigger before activating the journey.'
    }

    // Recurring schedule
    if (
      triggerNode.nodeType === 'RECURRING_SCHEDULE' &&
      (!settings?.frequency || !settings?.timing || !settings?.timezone)
    ) {
      return 'Please configure frequency, timing, and timezone for the "Recurring schedule" trigger before activating the journey.'
    }

    // Delayed after action
    if (
      triggerNode.nodeType === 'DELAYED_AFTER_ACTION' &&
      (!settings?.actionType ||
        !settings?.delay ||
        !settings?.delay.duration ||
        !settings?.delay.unit)
    ) {
      return 'Please configure the action and delay for the "Delayed after action" trigger before activating the journey.'
    }

    // Email not opened
    if (
      triggerNode.nodeType === 'EMAIL_NOT_OPENED' &&
      (!settings?.emailCampaignId ||
        !settings?.waitTime ||
        !settings?.waitTimeUnit)
    ) {
      return 'Please select an email campaign and wait time for the "Email not opened" trigger before activating the journey.'
    }

    // Email not delivered
    if (
      triggerNode.nodeType === 'EMAIL_BOUNCED' &&
      (!settings?.emailCampaignId || !settings?.bounceType)
    ) {
      return 'Please select an email campaign and bounce type for the "Email not delivered" trigger before activating the journey.'
    }

    // Email opened
    if (triggerNode.nodeType === 'EMAIL_OPENED' && !settings?.emailCampaignId) {
      return 'Please select an email campaign for the "Email opened" trigger before activating the journey.'
    }

    // Email replied
    if (
      triggerNode.nodeType === 'EMAIL_REPLIED' &&
      !settings?.emailCampaignId
    ) {
      return 'Please select an email campaign for the "Email replied" trigger before activating the journey.'
    }

    // Email unsubscribed
    if (
      triggerNode.nodeType === 'EMAIL_UNSUBSCRIBED' &&
      !settings?.emailCampaignId
    ) {
      return 'Please select an email campaign for the "Email unsubscribed" trigger before activating the journey.'
    }

    // Email link clicked
    if (
      triggerNode.nodeType === 'LINK_CLICKED' &&
      (!settings?.emailCampaignId || !settings?.url)
    ) {
      return 'Please select an email campaign for the "Email link clicked" trigger before activating the journey.'
    }
  }

  // Validate action nodes
  const actionNodes = payload.steps.nodes.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (node: any) => node.type === 'actionNode'
  )
  for (const actionNode of actionNodes) {
    const settings = actionNode.settings

    // Send Email
    if (
      actionNode.nodeType === 'SEND_EMAIL' &&
      (!settings?.fromEmail ||
        !settings?.fromName ||
        !settings?.templateId ||
        !settings?.subject)
    ) {
      return 'Please configure all required fields (from email, from name, template, and subject) for the "Send Email" action before activating the journey.'
    }

    // Tag/Untag
    if (
      actionNode.nodeType === 'TAG_UNTAG' &&
      (!settings?.tagId || !settings?.action)
    ) {
      return 'Please select a tag and action (add/remove) for the "Tag/Untag" action before activating the journey.'
    }
  }

  // Validate rule nodes
  const ruleNodes = payload.steps.nodes.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (node: any) => node.type === 'ruleNode'
  )
  for (const ruleNode of ruleNodes) {
    const settings = ruleNode.settings

    // If/Else
    if (
      ruleNode.nodeType === 'BRANCH_RULE' &&
      (!settings?.filterGroups ||
        settings.filterGroups.length === 0 ||
        !settings.filterGroups.some(
          (group: { conditions?: Array<unknown> }) =>
            group.conditions && group.conditions.length > 0
        ))
    ) {
      return 'Please configure at least one condition in the filter groups for the "If/Else" rule before activating the journey.'
    }

    // A/B Split
    if (
      ruleNode.nodeType === 'AB_SPLIT' &&
      (!settings?.splitRatio ||
        !settings.splitRatio.A ||
        !settings.splitRatio.B)
    ) {
      return 'Please configure a valid split percentage (1-100) for the "A/B Split" rule before activating the journey.'
    }

    // Time Delay
    if (
      ruleNode.nodeType === 'TIME_DELAY' &&
      (!settings?.delay || !settings?.delay.duration || !settings?.delay.unit)
    ) {
      return 'Please configure the delay duration and unit for the "Time Delay" rule before activating the journey.'
    }
  }

  return null
}
