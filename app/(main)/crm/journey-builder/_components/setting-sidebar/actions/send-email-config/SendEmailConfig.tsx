import React from 'react'
import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { Header } from './Header'
import { TemplateSection } from './TemplateSection'
import { SenderSection } from './SenderSection'
import { SubjectSection } from './SubjectSection'
import { useEmailConfig } from './useEmailConfig'
import { SendEmailConfigProps } from './types'
import EmailCampaignModal from '../../modals/email-campaign-modal/EmailCampaignModal'
import LimitExhausted from '@/components/crm/LimitExhausted'

export const SendEmailConfig: React.FC<SendEmailConfigProps> = ({
  nodeId,
  initialSettings,
  onClose
}) => {
  const {
    isEmailModalOpen,
    setIsEmailModalOpen,
    settings,
    handleSettingsChange,
    senderEmails,
    selectedSenderEmail,
    setSelectedSenderEmail,
    selectedTemplate,
    handleTemplateSelect,
    handleTemplateDelete
  } = useEmailConfig(nodeId, initialSettings)

  const user = getUserData()
  const isEmailFeatureAvailable = user?.subscriptionStatus === 'ACTIVE'
  const handleSettingNavigate = () => {
    window.location.href = '/settings?tab=email_configuration'
  }

  return (
    <div className='flex h-full flex-col'>
      <Header nodeId={nodeId} onClose={onClose} />

      <div className='flex-1 overflow-y-auto p-6'>
        <div className='space-y-6'>
          <TemplateSection
            setIsEmailModalOpen={setIsEmailModalOpen}
            selectedTemplate={selectedTemplate}
            onDelete={handleTemplateDelete}
          />

          <div className='space-y-4'>
            <SenderSection
              settings={settings}
              selectedSenderEmail={selectedSenderEmail}
              senderEmails={senderEmails}
              onSenderEmailChange={(value) => {
                setSelectedSenderEmail(value)
                handleSettingsChange({ fromEmail: value })
              }}
              onSenderNameChange={(value) =>
                handleSettingsChange({ fromName: value })
              }
            />

            <SubjectSection
              subject={settings.subject}
              onSubjectChange={(value) => handleSettingsChange({ subject: value })}
            />
          </div>

          {isEmailFeatureAvailable && senderEmails.length === 0 && (
            <LimitExhausted
              title='No available email addresses'
              description={<>You haven&apos;t added any emails. Please navigate to 
              <span className="font-semibold"> Settings → Email Configuration</span> to add your email addresses.</>}
              buttonText='Go to email configuration'
              handleClick={handleSettingNavigate}
            />
          )}
        </div>
      </div>

      <div className='border-t bg-white p-4'>
        <div className='flex justify-end gap-3'>
          <button
            onClick={onClose}
            className='rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className='rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
          >
            Save
          </button>
        </div>
      </div>

      <EmailCampaignModal
        open={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        onSelect={handleTemplateSelect}
      />
    </div>
  )
}