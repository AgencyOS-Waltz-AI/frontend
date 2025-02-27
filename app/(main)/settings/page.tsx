'use client'

import Loader from '@/components/ui/loader'
import SettingsTabsWrapper from '@/components/settings/SettingsTabsWrapper'
import useFetchUser from '@/hooks/business-logic-hooks/useFetchUser'
import { loadStripe } from '@stripe/stripe-js'
import { Elements } from '@stripe/react-stripe-js'
import { useToast } from '@/hooks/use-toast'
import { useEffect } from 'react'

export default function Settings() {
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
    return <Loader className='mt-24' />
  }

  return (
    <Elements stripe={stripePromise}>
      <div className='flex-1 space-y-4 p-8 pb-32 pt-6'>
        <SettingsTabsWrapper />
      </div>
    </Elements>
  )
}
