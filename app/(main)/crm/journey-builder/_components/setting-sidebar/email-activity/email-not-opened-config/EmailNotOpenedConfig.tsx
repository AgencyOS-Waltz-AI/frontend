import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { FilterGroup } from '../../modals/contact-filters/types'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { InfoBox } from '../../components/InfoBox'
import { ContactFiltersSection } from '../components/ContactFiltersSection'
import { EmailCampaignSelector } from '../components/EmailCampaignSelector'
import { WaitTimeSelector } from './WaitTimeSelector'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { useEmailCampaigns } from '@/hooks/business-logic-hooks/useEmailCampaign'
import SidebarLoader from '../../Loader'

interface EmailNotOpenedSettings {
  type: 'email_not_opened'
  emailCampaignId: string
  waitTime: number
  waitTimeUnit: 'hours' | 'days' | 'weeks'
  filterGroups?: FilterGroup[]
}

interface EmailNotOpenedConfigProps {
  nodeId: string
  initialSettings?: EmailNotOpenedSettings
  onClose: () => void
}

export const EmailNotOpenedConfig: React.FC<EmailNotOpenedConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const { updateNodeSettings } = useJourney()
  const { emailCampaigns, isCampaignLoaded } = useEmailCampaigns()

  // Temporary settings for editing
  const [tempSettings, setTempSettings] = useState<EmailNotOpenedSettings>(
    initialSettings || {
      type: 'email_not_opened',
      emailCampaignId: '',
      waitTime: 1,
      waitTimeUnit: 'hours',
      filterGroups: []
    }
  )

  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(
    nodeId,
    tempSettings.filterGroups
  )

  const handleSettingsUpdate = (
    newSettings: Partial<EmailNotOpenedSettings>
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
    // Only save to backend when Save is clicked
    updateNodeSettings(nodeId, {
      triggerType: 'email_not_opened',
      nodeId,
      emailCampaignId: tempSettings.emailCampaignId,
      waitTime: tempSettings.waitTime,
      waitTimeUnit: tempSettings.waitTimeUnit,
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
        title='Email not opened'
        icon='/images/mail.svg'
      />

      {isCampaignLoaded ? (
        <div className='flex-1'>
          <SidebarLoader message='Loading email campaigns...' />
        </div>
      ) : (
        <>
          <div className='flex-1 overflow-y-auto p-6'>
            <div className='space-y-6'>
              <div>
                <h3 className='text-base font-medium text-gray-900'>
                  Unopened wait time
                </h3>
                <p className='text-base text-gray-600'>
                  If a contact does not open the email before the wait time
                  expires, they will promptly proceed to the next step in their
                  journey.
                </p>
              </div>

              <div className='space-y-4'>
                <EmailCampaignSelector
                  value={tempSettings.emailCampaignId}
                  onChange={value =>
                    handleSettingsUpdate({ emailCampaignId: value })
                  }
                  description='The email campaign not opened'
                  isCampaignLoaded={isCampaignLoaded}
                  emailCampaigns={emailCampaigns}
                />

                <WaitTimeSelector
                  waitTime={tempSettings.waitTime}
                  waitTimeUnit={tempSettings.waitTimeUnit}
                  onWaitTimeChange={value =>
                    handleSettingsUpdate({ waitTime: value })
                  }
                  onWaitTimeUnitChange={value =>
                    handleSettingsUpdate({ waitTimeUnit: value })
                  }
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
        initialFilters={tempSettings.filterGroups}
      />
    </div>
  )
}
