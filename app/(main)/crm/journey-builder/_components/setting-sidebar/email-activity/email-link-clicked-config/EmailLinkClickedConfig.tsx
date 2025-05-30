import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { FilterGroup } from '../../modals/contact-filters/types'
import { Header } from '../components/Header'
import { EmailCampaignSelector } from '../components/EmailCampaignSelector'
import { UrlInput } from './UrlInput'
import { ContactFiltersSection } from '../components/ContactFiltersSection'
import { InfoBox } from '../components/InfoBox'
import { Footer } from '../components/Footer'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'

interface EmailLinkClickedSettings {
  type: 'email_link_clicked'
  emailCampaignId: string
  url: string
  filterGroups?: FilterGroup[]
}

interface EmailLinkClickedConfigProps {
  nodeId: string
  initialSettings?: EmailLinkClickedSettings
  onClose: () => void
}

export const EmailLinkClickedConfig: React.FC<EmailLinkClickedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const [settings, setSettings] = React.useState<EmailLinkClickedSettings>(
    initialSettings || {
      type: 'email_link_clicked',
      emailCampaignId: '',
      url: '',
      filterGroups: []
    }
  )
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleSettingsUpdate = (
    newSettings: Partial<EmailLinkClickedSettings>
  ) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      nodeId,
      triggerType: 'email_link_clicked',
      emailCampaignId: updatedSettings.emailCampaignId,
      url: updatedSettings.url,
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

  const linkClickedIcon = (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
    >
      {/* Your SVG path for link clicked icon */}
    </svg>
  )

  return (
    <div className='flex h-full flex-col'>
      <Header
        nodeId={nodeId}
        onClose={onClose}
        title='Link clicked in an email'
        icon={linkClickedIcon}
      />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <p className='text-base text-gray-600'>
            Kick off this journey whenever a contact clicks a specific link
            inside one of your emails
          </p>

          <div className='space-y-4'>
            <EmailCampaignSelector
              value={settings.emailCampaignId}
              onChange={value =>
                handleSettingsUpdate({ emailCampaignId: value })
              }
              description='The email campaign linked'
            />

            <UrlInput
              value={settings.url}
              onChange={value => handleSettingsUpdate({ url: value })}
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
