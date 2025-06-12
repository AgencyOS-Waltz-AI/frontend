export interface EmailObject {
    email: string
  }
  
  export interface SendEmailSettings {
    type: 'send_email'
    fromEmail: string
    fromName: string
    templateId: string
    subject: string
  }
  
  export interface SendEmailConfigProps {
    nodeId: string
    initialSettings?: SendEmailSettings
    onClose: () => void
  }

  export interface EmailTemplate {
    id: string;
    name: string;
    subject?: string;
    image?: string;
    content?: string;
  }