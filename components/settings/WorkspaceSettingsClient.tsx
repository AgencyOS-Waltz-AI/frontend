'use client'

// import Loader from '@/components/ui/loader'
import WorkspaceSettingsTabsWrapper from '@/components/settings/WorkspaceSettingsTabsWrapper'
import useFetchUser from '@/hooks/business-logic-hooks/useFetchUser'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { useToast } from '@/hooks/use-toast'
import { useEffect, useState } from 'react'
import AlertBanner from '@/components/shared/AlertBanner'
// import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import { useSettingsWebSocket } from '@/hooks/useSettingsWebSocket'
// import { getAgencyUser } from '@/app/(main)/agency/(auth)/actions'
import { getAgencyUserData } from '../../app/(main)/agency/(auth)/helper'
import { getAuthenticatedDomainsByAgencyId } from '@/lib/services'
import GetMoreCredits from '@/components/settings/GetMoreCredits'
import { useSearchParams } from 'next/navigation'
import Loader from '../shared/Loader/Loader'

export default function WorkspaceSettingsClient() {
  const {
    userDataIsFetching,
    billingInfoIsFetching,
    userPlanIsFetching,
    plansIsFetching,
    userInvoicesAreFetching,
    userProvidersAreFetching,
    userDataError,
    billingInfoError,
    userPlanError,
    updateEmailError,
    updateNamesError,
    updateBillingInfoError,
    plansError,
    userInvoicesError,
    planUpdateError,
    userProvidersError
  } = useFetchUser()

  const { toast } = useToast()
  const [hasDomain, setHasDomain] = useState(false)
  const { domainStatus, error, statusMessage, isConnected, handleMessage } =
    useSettingsWebSocket()
  const searchParams = useSearchParams()
  const view = searchParams.get('view')

  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
  )

  const isFetchingTabsData =
    userDataIsFetching ||
    billingInfoIsFetching ||
    userPlanIsFetching ||
    plansIsFetching ||
    userInvoicesAreFetching ||
    userProvidersAreFetching

  useEffect(() => {
    const checkDomain = async () => {
      const agencyUser = getAgencyUserData()
      if (agencyUser && agencyUser?.agencyId) {
        const response = await getAuthenticatedDomainsByAgencyId(
          agencyUser?.agencyId
        )
        if (response) {
          setHasDomain(response.success && !!response.data)
        }
      }
    }
    checkDomain()
  }, [])

  useEffect(() => {
    if (error) {
      toast({
        title: 'Error',
        description: error,
        variant: 'destructive',
        duration: 5000
      })
    }
  }, [error, toast])

  useEffect(() => {
    if (statusMessage) {
      toast({
        title: 'Domain Status',
        description: statusMessage,
        duration: 5000
      })
    }
  }, [statusMessage, toast])

  useEffect(() => {
    if (
      userDataError ||
      billingInfoError ||
      userPlanError ||
      plansError ||
      userInvoicesError ||
      planUpdateError ||
      userProvidersError
    ) {
      toast({
        title: 'Error',
        description: 'There was an error fetching user data',
        variant: 'destructive',
        duration: 5000
      })
    }
    if (updateEmailError || updateNamesError || updateBillingInfoError) {
      toast({
        title: 'Error',
        description: 'There was an error updating user data',
        variant: 'destructive',
        duration: 5000
      })
    }
  }, [
    userDataError,
    billingInfoError,
    userPlanError,
    plansError,
    userInvoicesError,
    planUpdateError,
    userProvidersError,
    updateEmailError,
    updateNamesError,
    updateBillingInfoError
  ])

  if (isFetchingTabsData) {
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <Loader />
      </div>
    )
  }

  if (view === 'credits') {
    return <GetMoreCredits />
  }

  return (
    <Elements stripe={stripePromise}>
      <div className='flex-1 space-y-4 p-8 pb-32 pt-6'>
        {!hasDomain && (
          <AlertBanner
            message='Email features are inactive. Set up your domain to start sending.'
            buttonText='Set Up Email Domain'
            buttonLink='/settings/workspace?tab=email_configuration'
          />
        )}
        {!isConnected && (
          <AlertBanner
            message='Real-time updates are currently unavailable. Please refresh the page to see the latest status.'
            variant='warning'
          />
        )}
        <WorkspaceSettingsTabsWrapper domainStatus={domainStatus} />
      </div>
    </Elements>
  )
}
