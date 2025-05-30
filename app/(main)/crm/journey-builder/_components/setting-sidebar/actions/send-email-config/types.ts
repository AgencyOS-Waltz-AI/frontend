export interface EmailObject {
    email: string
  }
  
  export interface SendEmailSettings {
    type: 'send_email'
    templateId: string
    sender: {
      email: string
      name: string
    }
    subject: string
  }
  
  export interface SendEmailConfigProps {
    nodeId: string
    initialSettings?: SendEmailSettings
    onClose: () => void
  }