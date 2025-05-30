import React, { useState } from 'react'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'
import { useNodeFilters } from '@/hooks/journey/use-node-filters/useNodeFilters'
import { FilterGroup } from '../../modals/contact-filters/types'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { InfoBox } from '../components/InfoBox'
import { ContactFiltersSection } from '../components/ContactFiltersSection'
import { EmailCampaignSelector } from '../components/EmailCampaignSelector'
import { WaitTimeSelector } from './WaitTimeSelector'
import { ContactFiltersModal } from '../../modals/contact-filters/ContactFiltersModal'
import { EmailNotOpenedIcon } from './EmailNotOpenedIcon'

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
  const [settings, setSettings] = useState<EmailNotOpenedSettings>(
    initialSettings || {
      type: 'email_not_opened',
      emailCampaignId: '',
      waitTime: 1,
      waitTimeUnit: 'hours',
      filterGroups: []
    }
  )
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false)
  const { updateFiltersForNode } = useNodeFilters(nodeId, settings.filterGroups)

  const handleSettingsUpdate = (
    newSettings: Partial<EmailNotOpenedSettings>
  ) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      triggerType: 'email_not_opened',
      nodeId,
      emailCampaignId: updatedSettings.emailCampaignId,
      waitTime: updatedSettings.waitTime,
      waitTimeUnit: updatedSettings.waitTimeUnit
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
        title='Email not opened'
        icon={<EmailNotOpenedIcon />}
      />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <div>
            <h3 className='text-base font-medium text-gray-900'>
              Unopened wait time
            </h3>
            <p className='text-base text-gray-600'>
              If a contact does not open the email before the wait time expires,
              they will promptly proceed to the next step in their journey.
            </p>
          </div>

          <div className='space-y-4'>
            <EmailCampaignSelector
              value={settings.emailCampaignId}
              onChange={value =>
                handleSettingsUpdate({ emailCampaignId: value })
              }
              description='The email campaign not opened'
            />

            <WaitTimeSelector
              waitTime={settings.waitTime}
              waitTimeUnit={settings.waitTimeUnit}
              onWaitTimeChange={value =>
                handleSettingsUpdate({ waitTime: value })
              }
              onWaitTimeUnitChange={value =>
                handleSettingsUpdate({ waitTimeUnit: value })
              }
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
