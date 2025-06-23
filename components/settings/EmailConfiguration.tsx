'use client'

import React, { useEffect, useState } from 'react'
import { FeatureUnavailableMessage } from './EmailConfigurationNotAvailabel'
import EmailConfigurationUsage from './EmailConfigurationUsage'
import LimitExhausted from './LimitExhausted'
import SendGridAuthentification from './SendGridAuthentification'
import SubdomainAssignment from './SubdomainAssignment'
import { getEmailCredits } from '@/lib/crm-services'
import { EmailCredits } from '@/lib/email-services'
import CustomEmailInput from './CustomEmailInput'
import {
  getAgencyUserData,
  getUserData,
  updateSubscriptionStatus
} from '@/app/(main)/agency/(auth)/helper'
import { getAuthenticatedDomainsByAgencyId } from '@/lib/services'
import { getSubscriptionPlans } from '@/lib/strip-service'
import { getUserByEmail } from '@/lib/user-service'
import { Loading } from '../calcom/ui/loading'
import { useCredits } from '@/context/credits-context/Credits-context'

interface EmailConfigurationProps {
  handleUpgradeClick: () => void
  isFeatureAvailable: boolean
  domainStatus?: 'pending' | 'verified' | 'failed'
}

const EmailConfiguration: React.FC<EmailConfigurationProps> = ({
  handleUpgradeClick,
  isFeatureAvailable,
  domainStatus
}) => {
  const [loading, setLoading] = useState(true)
  const [emailCredits, setEmailCredits] = useState<EmailCredits | null>(null)
  const [status, setStatus] = useState('PENDING_DNS')
  const [subDomain, setSubDomain] = useState('')
  const [loadingSubDomains, setLoadingSubDomains] = useState<boolean>(true)
  const [subscriptionStatus, setSubscriptionStatus] = useState<string>('')

  const { creditsSummary } = useCredits()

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

  const fetchDomainStatus = async () => {
    try {
      const agencyUser = getAgencyUserData()
      const response = await getAuthenticatedDomainsByAgencyId(
        agencyUser?.agencyId || ''
      )

      if (response?.success) {
        setStatus(response?.data?.status || '')
        setSubDomain(response?.data?.subdomain || '')
      }
      setLoadingSubDomains(false)
    } catch (error) {
      console.error('Error fetching domain status:', error)
      setLoadingSubDomains(false)
    }
  }

  const getSubscriptionStatus = async () => {
    try {
      const user = getUserData()
      if (user?.email) {
        const response = await getUserByEmail(user?.email)
        if (response?.subscriptionStatus) {
          setSubscriptionStatus(response.subscriptionStatus)
          updateSubscriptionStatus(response?.subscriptionStatus)
        }
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getSubscriptionStatus()
    fetchDomainStatus()
  }, [])

  useEffect(() => {
    fetchEmailCredits()
  }, [isFeatureAvailable])

  // Update status based on WebSocket updates
  useEffect(() => {
    if (domainStatus) {
      switch (domainStatus) {
        case 'pending':
          setStatus('PENDING_DNS')
          break
        case 'verified':
          setStatus('VERIFIED')
          break
        case 'failed':
          setStatus('ERROR')
          break
      }
    }
  }, [domainStatus])

  // Poll for domain status updates when in PENDING_DNS or VERIFYING state
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let intervalId: any

    if (status === 'PENDING_DNS' || status === 'VERIFYING') {
      intervalId = setInterval(fetchDomainStatus, 30000) // Poll every 30 seconds
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [status])

  if (!isFeatureAvailable && subscriptionStatus !== 'ACTIVE') {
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

  // Loading state
  if (loading) {
    return <Loading />
  }

  const isQuotaExhausted =  !creditsSummary || creditsSummary?.remaining <= 0 

  const domainVerified = status === 'VERIFIED'
  const domainPending = status === 'PENDING_DNS'
  const domainVerifying = status === 'VERIFYING'
  const domainError = status === 'ERROR'

  // Otherwise, show the full email configuration UI
  return (
    <div className='flex flex-col gap-6'>
      {/* Only show the limit exhausted warning when quota is actually reached */}
      {isQuotaExhausted && (
        <LimitExhausted
          title='Emails sending limit reached'
          description='You have used up your quota for sending emails this month. To continue sending emails, please request an increase to your limit.'
        />
      )}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2'>
        <div className='col-span-1 h-full space-y-4 md:col-span-2'>
          {domainVerified || domainVerifying || domainPending ? (
            <>
              <SubdomainAssignment
                loadingSubDomains={loadingSubDomains}
                emailCredits={emailCredits}
                status={status}
                subDomain={subDomain}
                fetchEmailCredits={fetchEmailCredits}
                fetchDomainConfig={fetchDomainStatus}
              />
              <SendGridAuthentification
                status={status}
                loadingSubDomains={loadingSubDomains}
              />
            </>
          ) : (
            <div className='h-full rounded-lg border border-gray-40 p-6'>
              <CustomEmailInput
                onSubdomainSubmit={subdomain => {}}
                onRefresh={fetchDomainStatus}
              />
            </div>
          )}
        </div>
        {/* <EmailConfigurationUsage
          status={isQuotaExhausted ? 'Need More' : 'Normal'}
        /> */}
      </div>
    </div>
  )
}

export default EmailConfiguration
