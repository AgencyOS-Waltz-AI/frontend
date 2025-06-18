import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { FilterGroup } from '../../modals/contact-filters/types'
import { Header } from '../../components/Header'
import { EmailCampaignSelector } from '../components/EmailCampaignSelector'
import { UrlInput } from './UrlInput'
import { ContactFiltersSection } from '../components/ContactFiltersSection'
import { InfoBox } from '../../components/InfoBox'
import { Footer } from '../../components/Footer'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { useEmailCampaigns } from '@/hooks/business-logic-hooks/useEmailCampaign'
import SidebarLoader from '../../Loader'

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
  const { emailCampaigns, isCampaignLoaded } = useEmailCampaigns(true)

  // Temporary settings for editing
  const [tempSettings, setTempSettings] = useState<EmailLinkClickedSettings>(
    initialSettings || {
      type: 'email_link_clicked',
      emailCampaignId: '',
      url: '',
      filterGroups: []
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { getFiltersForNode, updateFiltersForNode } = useNodeFilters(
    nodeId,
    tempSettings.filterGroups
  )

  const handleSettingsUpdate = (
    newSettings: Partial<EmailLinkClickedSettings>
  ) => {
    const updatedSettings = { ...tempSettings, ...newSettings }
    setTempSettings(updatedSettings)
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

  const handleSave = () => {
    // Only save settings to backend when Save is clicked
    updateNodeSettings(nodeId, {
      triggerType: 'email_link_clicked',
      nodeId,
      emailCampaignId: tempSettings.emailCampaignId,
      url: tempSettings.url,
      filterGroups: tempSettings.filterGroups
    })
    onClose()
  }

  const handleCancel = () => {
    // Discard changes by not saving them
    onClose()
  }

  return (
    <div className='flex h-full flex-col'>
      <Header
        onClose={handleCancel}
        title='Link clicked in an email'
        icon='/images/mail-tick.svg'
      />

      {isCampaignLoaded ? (
        <div className='flex-1'>
          <SidebarLoader message='Loading email campaigns...' />
        </div>
      ) : (
        <>
          <div className='flex-1 overflow-y-auto p-6'>
            <div className='space-y-6'>
              <p className='text-base text-gray-600'>
                Kick off this journey whenever a contact clicks a link in one of
                your emails.
              </p>

              <div className='space-y-4'>
                <EmailCampaignSelector
                  value={tempSettings.emailCampaignId}
                  onChange={value =>
                    handleSettingsUpdate({ emailCampaignId: value })
                  }
                  description='The email campaign to track link clicks for'
                  isCampaignLoaded={isCampaignLoaded}
                  emailCampaigns={emailCampaigns}
                />

                <UrlInput
                  url={tempSettings.url}
                  onUrlChange={value => handleSettingsUpdate({ url: value })}
                />

                <ContactFiltersSection
                  filterGroups={tempSettings.filterGroups}
                  onEditClick={() => setIsFiltersModalOpen(true)}
                  onDeleteClick={handleDeleteFilters}
                />

                <InfoBox message='Set up filters for your email. Contacts matching these filters will take the Yes branch. Everyone else will take the No branch.' />
              </div>
            </div>
          </div>

          <Footer onClose={handleCancel} onSave={handleSave} />
        </>
      )}

      <ContactFiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        onApply={handleFiltersApply}
        initialFilters={getFiltersForNode(nodeId)}
      />
    </div>
  )
}
