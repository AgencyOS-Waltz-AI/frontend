import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { FilterGroup } from '../../modals/contact-filters/types'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { InfoBox } from '../components/InfoBox'
import { ContactFiltersSection } from '../components/ContactFiltersSection'
import { EmailCampaignSelector } from '../components/EmailCampaignSelector'
import { EmailRepliedIcon } from './EmailRepliedicon'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'

interface EmailRepliedSettings {
  type: 'email_replied'
  emailCampaignId: string
  filterGroups?: FilterGroup[]
}

interface EmailRepliedConfigProps {
  nodeId: string
  initialSettings?: EmailRepliedSettings
  onClose: () => void
}

export const EmailRepliedConfig: React.FC<EmailRepliedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = useState<EmailRepliedSettings>(
    initialSettings || {
      type: 'email_replied',
      emailCampaignId: '',
      filterGroups: []
    }
  )
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleSettingsUpdate = (newSettings: Partial<EmailRepliedSettings>) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_replied',
      nodeId,
      emailCampaignId: updatedSettings.emailCampaignId,
      filterGroups: updatedSettings.filterGroups
    })
  }

  const handleFiltersApply = (filters: FilterGroup[]) => {
    updateFiltersForNode(nodeId, filters)
    handleSettingsUpdate({ filterGroups: filters })
    setIsFiltersModalOpen(false)
  }

  const handleDeleteFilters = () => {
    updateFiltersForNode(nodeId, [])
    handleSettingsUpdate({ filterGroups: [] })
  }

  return (
    <div className='flex h-full flex-col'>
      <Header
        nodeId={nodeId}
        onClose={onClose}
        title='Email replied'
        icon={<EmailRepliedIcon />}
      />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Starts this journey whenever a contact sends a reply to one of your
            emails.
          </p>

          <div className='space-y-4'>
            <EmailCampaignSelector
              value={settings.emailCampaignId}
              onChange={value =>
                handleSettingsUpdate({ emailCampaignId: value })
              }
              description='The email campaign to track replies for'
            />

            <ContactFiltersSection
              filterGroups={settings.filterGroups}
              onEditClick={() => setIsFiltersModalOpen(true)}
              onDeleteClick={handleDeleteFilters}
            />

            <InfoBox message='Set up filters for your email. Contacts matching these filters will take the Yes branch. Everyone else will take the No branch.' />
          </div>
        </div>
      </div>

      <Footer onClose={onClose} />

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={settings.filterGroups}
      />
    </div>
  )
}
