import React from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { ContactAddedToListConfig } from './contact/ContactAddedToListConfig'
import { FormSubmissionConfig } from './contact/FormSubmissionConfig'
import { TagAddedRemovedConfig } from './contact/TagAddedAndRemovedConfig'
import { EmailOpenedConfig } from './email-activity/EmailOpenedConfig'
import { EmailNotOpenedConfig } from './email-activity/EmailNotOpenedConfig'
import { EmailLinkClickedConfig } from './email-activity/EmailLinkClickedConfig'
import { EmailRepliedConfig } from './email-activity/EmailRepliedConfig'
import { EmailNotDeliveredConfig } from './email-activity/EmailNotDeliveredConfig'
import { EmailUnsubscribedConfig } from './email-activity/EmailUnsubscribedConfig'
import { SpecificDateConfig } from './time-based/SpecificDateConfig'
import { DelayedAfterActionConfig } from './time-based/DelayedAfterActionConfig'
import { RecurringScheduleConfig } from './time-based/RecurringScheduleConfig'
import { SendEmailConfig } from './actions/SendEmailConfig'
import { TagUntagConfig } from './actions/TagUntagConfig'
import { UnsubscribeConfig } from './actions/UnsubscribeConfig'
import { IfElseConfig } from './rules/IfElseConfig'
import { ABSplitConfig } from './rules/ABSplitConfig'
import { WaitForTriggerConfig } from './rules/WaitForTriggerConfig'
import { TimeDelayConfig } from './rules/TimeDelayConfig'

export const NodeSettingsSidebar: React.FC = () => {
  const { selectedNode, setSelectedNode } = useJourney()
  console.log('selected Node: ', selectedNode)

  if (!selectedNode) return null

  const renderNodeSettings = () => {
    // Use label to determine which config to show
    switch (selectedNode?.data?.label) {
      case 'Contact added to list':
        return (
          <ContactAddedToListConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'User submit a form':
        return (
          <FormSubmissionConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Tag added/removed':
        return (
          <TagAddedRemovedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Email opened':
        return (
          <EmailOpenedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Email not opened':
        return (
          <EmailNotOpenedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Link clicked in an email':
        return (
          <EmailLinkClickedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Email replied':
        return (
          <EmailRepliedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Email not delivered':
        return (
          <EmailNotDeliveredConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Unsubscribed from emails':
        return (
          <EmailUnsubscribedConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Specific date':
        return (
          <SpecificDateConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Delayed after action':
        return (
          <DelayedAfterActionConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Recurring schedule':
        return (
          <RecurringScheduleConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Send an email':
        return (
          <SendEmailConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Tag/Untag':
        return (
          <TagUntagConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Unsubscribe':
        return (
          <UnsubscribeConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'If/Else':
        return (
          <IfElseConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'A/B Split':
        return (
          <ABSplitConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Wait for trigger':
        return (
          <WaitForTriggerConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      case 'Time delay':
        return (
          <TimeDelayConfig
            nodeId={selectedNode.id}
            initialSettings={selectedNode.data?.settings?.configuration}
            onClose={() => setSelectedNode(null)}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className='w-96 border-l border-gray-200 bg-white'>
      <div className='h-full overflow-y-auto'>{renderNodeSettings()}</div>
    </div>
  )
}
