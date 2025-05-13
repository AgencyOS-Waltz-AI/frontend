import { Info } from 'lucide-react'
import React from 'react'

interface SendGridAuthentificationProps {
  status: string
  loadingSubDomains: boolean
  sendgridStatus?: 'pending' | 'verified' | 'failed'
}

const SendGridAuthentification: React.FC<SendGridAuthentificationProps> = ({
  status,
  loadingSubDomains,
  sendgridStatus
}) => {
  const getStatusDisplay = () => {
    if (sendgridStatus) {
      switch (sendgridStatus) {
        case 'pending':
          return {
            text: 'Pending',
            bgColor: 'bg-[#FDF3B0]',
            textColor: 'text-[#AF5F01]',
            message: 'Authenticating with SendGrid. This typically completes within a few minutes but may take up to 48 hours.'
          }
        case 'verified':
          return {
            text: 'Authenticated',
            bgColor: 'bg-[#E3F5B8]',
            textColor: 'text-[#455D0B]',
            message: 'Successfully authenticated with SendGrid. Your emails will now be sent with improved deliverability.'
          }
        case 'failed':
          return {
            text: 'Failed',
            bgColor: 'bg-red-100',
            textColor: 'text-red-700',
            message: 'Failed to authenticate with SendGrid. Please try again or contact support.'
          }
      }
    }

    // Fallback to status-based display
    return {
      text: status !== 'VERIFIED' ? 'Pending' : 'Authenticated',
      bgColor: status !== 'VERIFIED' ? 'bg-[#FDF3B0]' : 'bg-[#E3F5B8]',
      textColor: status !== 'VERIFIED' ? 'text-[#AF5F01]' : 'text-[#455D0B]',
      message: status !== 'VERIFIED'
        ? 'Authenticating with SendGrid. This typically completes within a few minutes but may take up to 48 hours.'
        : 'Successfully authenticated with SendGrid. Your emails will now be sent with improved deliverability.'
    }
  }

  const statusDisplay = getStatusDisplay()

  return (
    <div className='w-full rounded-lg border border-gray-200 p-6'>
      {loadingSubDomains ? (
        <div className='flex justify-center py-12'>
          <div className='flex flex-col items-center space-y-2'>
            <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
            <div className='text-sm text-gray-500'>Authenticating subdomain...</div>
          </div>
        </div>
      ) : (
        <>
          <div className='flex items-center justify-between'>
            <div className='flex items-center space-x-2'>
              <div className='text-base font-semibold'>
                SendGrid Authentication
              </div>
              <div title='Authenticated'>
                <Info className='text-xs text-[#646363]' size={16} />
              </div>
            </div>
            <button
              className={`rounded-2xl px-4 py-1 text-xs ${statusDisplay.bgColor} ${statusDisplay.textColor} md:text-sm lg:text-base`}
            >
              {statusDisplay.text}
            </button>
          </div>
          <div
            className={`item-center mt-3 flex space-x-2 text-xs ${statusDisplay.textColor} lg:text-sm`}
          >
            {statusDisplay.message}
          </div>
        </>
      )}
    </div>
  )
}

export default SendGridAuthentification
