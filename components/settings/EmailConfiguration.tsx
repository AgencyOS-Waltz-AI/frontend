'use client'

import { useState, useEffect } from 'react'
import { FeatureUnavailableMessage } from './EmailConfigurationNotAvailabel'
import EmailConfigurationUsage from './EmailConfigurationUsage'
import LimitExhausted from './LimitExhausted'
import SendGridAuthentification from './SendGridAuthentification'
import SubdomainAssignment from './SubdomainAssignment'
import { getEmailCredits, EmailCredits } from '@/lib/email-services'
import {
  getAgencyUserForm,
  getAuthenticatedDomainsByAgencyId
} from '@/lib/queries'

interface EmailConfigurationProps {
  handleUpgradeClick: () => void
  isFeatureAvailable: boolean
}

const EmailConfiguration: React.FC<EmailConfigurationProps> = ({
  handleUpgradeClick,
  isFeatureAvailable
}) => {
  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits | null>(null)
  const [status, setStatus] = useState('Pending')
  const [subDomain, setSubDomain] = useState('')
  const [loadingSubDomains, setLoadingSubDomains] = useState<boolean>(true)

  const fetchEmailCredits = async () => {
    if (isFeatureAvailable) {
      setLoading(true)
      try {
        const credits = await getEmailCredits()
        if (credits) {
          setEmailCredits(credits)
        }
      } catch (error) {
        console.error('Error fetching email credits:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    const getAuthDomain = async () => {
      const agency = await getAgencyUserForm()
      const response = await getAuthenticatedDomainsByAgencyId(
        agency.agencyUser?.agencyId || ''
      )
      if (response.success) {
        setStatus(response?.data?.status || '')
        setSubDomain(response?.data?.subdomain || '')
      }
      setLoadingSubDomains(false)
    }
    getAuthDomain()
  }, [])

  useEffect(() => {
    fetchEmailCredits()
  }, [isFeatureAvailable])

  if (!isFeatureAvailable) {
    return (
      <div className='flex flex-col gap-6'>
        <FeatureUnavailableMessage
          title='This feature is currently unavailable'
          message='Explore our subscription plans to unlock powerful features and enhance your experience. Upgrade now to get started!'
          buttonText='Upgrade Plan'
          onButtonClick={handleUpgradeClick}
        />
      </div>
    )
  }

  if (loading) {
    return (
      <div className='flex justify-center py-12'>
        <div className='h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-[#2E6CFF]'></div>
      </div>
    )
  }

  const isQuotaExhausted = (emailCredits?.emailRemaining ?? -1) <= 0

  // Otherwise, show the full email configuration UI
  return (
    <div className='flex flex-col gap-6'>
      {/* Only show the limit exhausted warning when quota is actually reached */}
      {emailCredits &&isQuotaExhausted && (
        <LimitExhausted
          title='Emails sending limit reached'
          description='You have used up your quota for sending emails this month. To continue sending emails, please request an increase to your limit.'
        />
      )}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        <div className='col-span-1 space-y-4 md:col-span-2'>
          <SubdomainAssignment
            loadingSubDomains={loadingSubDomains}
            emailCredits={emailCredits}
            status={status}
            subDomain={subDomain}
            fetchEmailCredits={fetchEmailCredits}
          />
          <SendGridAuthentification
            status={status}
            loadingSubDomains={loadingSubDomains}
          />
        </div>
        <EmailConfigurationUsage
          status={isQuotaExhausted ? 'Need More' : 'Normal'}
        />
      </div>
    </div>
  )
}

export default EmailConfiguration
