import React from 'react'
import { Header } from '../components/Header'
import { TemplateSection } from './TemplateSection'
import { SenderSection } from './SenderSection'
import { SubjectSection } from './SubjectSection'
import { useEmailConfig } from './useEmailConfig'
import { SendEmailConfigProps } from './types'
import EmailCampaignModal from '../../modals/email-campaign-modal/EmailCampaignModal'
import Footer from '../components/Footer'
import SidebarLoader from '../../Loader'
// import { TrackingSection } from './TrackingSection'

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
    handleTemplateDelete,
    isLoading
  } = useEmailConfig(nodeId, initialSettings)

  return (
    <div className='flex h-full flex-col'>
      <Header
        title='Send an Email'
        icon='/images/mail-out.svg'
        onClose={onClose}
      />

      {isLoading ? (
        <div className='flex-1'>
          <SidebarLoader message='Loading email configuration...' />
        </div>
      ) : (
        <>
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
                  onSenderEmailChange={value => {
                    setSelectedSenderEmail(value)
                    handleSettingsChange({ fromEmail: value })
                  }}
                  onSenderNameChange={value =>
                    handleSettingsChange({ fromName: value })
                  }
                />

                <SubjectSection
                  subject={settings.subject}
                  onSubjectChange={value =>
                    handleSettingsChange({ subject: value })
                  }
                />

                {/* <TrackingSection
                  settings={settings}
                  handleSettingsChange={handleSettingsChange}
                /> */}
              </div>
            </div>
          </div>
          <Footer onClose={onClose} />
        </>
      )}

      <EmailCampaignModal
        open={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        onSelect={handleTemplateSelect}
      />
    </div>
  )
}
