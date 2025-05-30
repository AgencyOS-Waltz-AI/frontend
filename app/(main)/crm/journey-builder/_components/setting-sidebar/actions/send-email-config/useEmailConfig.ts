import { useState, useEffect } from 'react'
import { getSenderEmails, getEmailCredits } from '@/lib/crm-services'
import { SendEmailSettings, EmailObject } from './types'
import { useJourney } from '@/context/journey-builder/JourneyBuilder'

export const useEmailConfig = (nodeId: string, initialSettings?: SendEmailSettings) => {
  const { updateNodeSettings } = useJourney()
  const [showTemplate, setShowTemplate] = useState(false)
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false)
  const [settings, setSettings] = useState<SendEmailSettings>(
    initialSettings || {
      type: 'send_email',
      templateId: '',
      sender: { email: '', name: '' },
      subject: ''
    }
  )
  const [senderEmails, setSenderEmails] = useState<string[]>([])
  const [selectedSenderEmail, setSelectedSenderEmail] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSettingsChange = (newSettings: Partial<SendEmailSettings>) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)
    updateNodeSettings(nodeId, {
      actionType: 'send_email',
      nodeId,
      templateId: updatedSettings.templateId,
      fromEmail: updatedSettings.sender.email,
      fromName: updatedSettings.sender.name,
      subject: updatedSettings.subject
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const [emails] = await Promise.all([getSenderEmails(), getEmailCredits()])
        
        if (emails && Array.isArray(emails)) {
          const emailList = emails.map((emailObj: EmailObject) => emailObj.email)
          setSenderEmails(emailList)
          
          const defaultEmail = emailList[0] || ''
          setSelectedSenderEmail(defaultEmail)
          handleSettingsChange({ sender: { ...settings.sender, email: defaultEmail } })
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
    showTemplate,
    setShowTemplate,
    isEmailModalOpen,
    setIsEmailModalOpen,
    settings,
    handleSettingsChange,
    senderEmails,
    selectedSenderEmail,
    setSelectedSenderEmail,
    isLoading
  }
}