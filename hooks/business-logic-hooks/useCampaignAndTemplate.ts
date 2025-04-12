import { sendBulkEmails, sendSingleEmails } from '@/lib/crm-services'

export const useCampaignAndTemplate = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sendEmailCampaign = async (emailContent: string) => {
    // console.log(emailContent, 'emailContent')
    // // return
    const response = await fetch('http://localhost:5000/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        to: 'muhammad.bilal@codefinitysol.com',
        subject: 'Custom Styled Email',
        text: 'Your email client does not support HTML emails.',
        html: emailContent
      })
    })

    if (response) {
      // console.log('Email campaign sent successfully:', response)
    } else {
      console.error('Failed to send email campaign')
    }
  }
  const sendBulkEmailCampaign = async (emailContent: string) => {
    const payload = {
      name: 'new campaign',
      description: 'This is a test email campaign',
      subject: 'New Campaign Working',
      senderEmail: 'notyourtestuser@gmail.com',
      senderName: 'SirBuland',
      variables: {},
      content: {
        html: emailContent
      },
      scheduled: false,
      isSentAll: true,
      status: 'CREATED',
      campaignType: 'Email',
      targetAudience: {
        emails: ['red@mailinator.com']
      },
      trackClicks: true,
      trackOpens: true
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response = await sendBulkEmails(payload)

    if (response) {
      // console.log('Email campaign sent successfully:', response)
    } else {
      console.error('Failed to send email campaign')
    }
  }
  const sendSingleEmailCampaign = async (emailContent: string) => {
    const payload = {
      senderEmail: 'notyourtestuser@gmail.com',
      senderName: 'SirBuland',
      subject: 'New Campaign Working',
      toEmail: 'red@mailinator.com',
      content: {
        html: emailContent
      }
    }

    const response = await sendSingleEmails(payload)
    if (response) {
      // console.log('Email campaign sent successfully:', response)
    } else {
      console.error('Failed to send email campaign')
    }
  }

  return {
    sendEmailCampaign,
    sendBulkEmailCampaign,
    sendSingleEmailCampaign
  }
}
