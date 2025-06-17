import { useState, useEffect } from 'react'
import { getSenderEmails } from '@/lib/crm-services'
import { SendEmailSettings, EmailObject } from './types'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

export const useEmailConfig = (
  nodeId: string,
  initialSettings?: SendEmailSettings
) => {
  const { updateNodeSettings } = useJourney()
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    if (initialSettings?.templateId) {
      return { templateId: initialSettings?.templateId }
    }
    return null
  })
  const [settings, setSettings] = useState<SendEmailSettings>(
    initialSettings || {
      type: 'send_email',
      fromEmail: '',
      fromName: '',
      templateId: '',
      subject: '',
      trackClicks: false,
      trackOpens: false
    }
  )
  const [senderEmails, setSenderEmails] = useState<string[]>([])
  const [selectedSenderEmail, setSelectedSenderEmail] = useState<string>(
    initialSettings?.fromEmail || ''
  )
  const [isLoading, setIsLoading] = useState(false)

  const handleSettingsChange = (newSettings: Partial<SendEmailSettings>) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      actionType: 'send_email',
      nodeId,
      templateId: updatedSettings.templateId,
      fromEmail: updatedSettings.fromEmail,
      fromName: updatedSettings.fromName,
      subject: updatedSettings.subject
      // trackClicks: updatedSettings.trackClicks,
      // trackOpens: updatedSettings.trackOpens
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template)

    handleSettingsChange({
      templateId: template.id,
      subject: template.subject || settings.subject
    })

    setIsEmailModalOpen(false)
  }

  const handleTemplateDelete = () => {
    setSelectedTemplate(null)
    handleSettingsChange({
      templateId: undefined,
      subject: undefined
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [emails] = await Promise.all([getSenderEmails()])

        if (emails && Array.isArray(emails)) {
          const emailList = emails.map(
            (emailObj: EmailObject) => emailObj.email
          )
          setSenderEmails(emailList)

          if (!selectedSenderEmail) {
            const defaultEmail = emailList[0] || ''
            setSelectedSenderEmail(defaultEmail)
            handleSettingsChange({ fromEmail: defaultEmail })
          }
        } else {
          setSenderEmails([])
        }
      } catch (error) {
        console.error('Failed to fetch data:', error)
        setSenderEmails([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  return {
    isEmailModalOpen,
    setIsEmailModalOpen,
    settings,
    handleSettingsChange,
    senderEmails,
    selectedSenderEmail,
    setSelectedSenderEmail,
    isLoading,
    selectedTemplate,
    handleTemplateSelect,
    handleTemplateDelete
  }
}
