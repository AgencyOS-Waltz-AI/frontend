'use client'

import { getUserData } from '@/app/(main)/agency/(auth)/helper'
import { useSettingsActions } from '@/context/settings-context/actions'
import { useSettings } from '@/context/settings-context/SettingsContext'
import {
  billingInfoDataInitialState,
  userInvoicesPaginationDataInitialState,
  userPlanDataInitialState,
  userUsageDataInitialState
} from '@/context/settings-context/types'
// import { getUserPersonalInfo } from '@/lib/queries'
import { useCallback, useEffect } from 'react'

const useFetchUser = () => {
  const { settingsState, settingsDispatch } = useSettings()
  const {
    fetchUserPlan,
    fetchUserProviders,
    fetchUserInvoices,
    fetchPlans,
    fetchBillingInfo,
    fetchUserUsage
  } = useSettingsActions()

  const fetchUser = useCallback(async () => {
    try {
      settingsDispatch({ type: 'FETCH_USER_START' })

      const currentUser = getUserData()
      if (!currentUser) {
        settingsDispatch({
          type: 'FETCH_USER_ERROR',
          error: 'User not found'
        })
        return
      }

      settingsDispatch({
        type: 'FETCH_USER_SUCCESS',
        payload: currentUser
      })

      fetchUserProviders()
      
      if (currentUser.roleName === 'AGENCY_OWNER') {
        await Promise.all([
          fetchBillingInfo(currentUser),
          fetchUserPlan(currentUser.userId),
          fetchUserInvoices(currentUser),
          fetchPlans(),
          fetchUserUsage()
        ])
      } else {
        settingsDispatch({
          type: 'FETCH_BILLING_INFO_SUCCESS',
          payload: billingInfoDataInitialState
        })
        settingsDispatch({
          type: 'FETCH_USER_PLAN_SUCCESS',
          payload: userPlanDataInitialState
        })
        settingsDispatch({
          type: 'FETCH_USER_INVOICES_SUCCESS',
          payload: {
            data: [],
            pagination: userInvoicesPaginationDataInitialState
          }
        })
        settingsDispatch({
          type: 'FETCH_PLANS_SUCCESS',
          payload: []
        })
        settingsDispatch({
          type: 'FETCH_USER_USAGE_SUCCESS',
          payload: userUsageDataInitialState
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      settingsDispatch({
        type: 'FETCH_USER_ERROR',
        error: error.message
      })
    }
  }, [settingsDispatch])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  return {
    user: settingsState.user.data,
    userDataIsFetching: settingsState.user.isFetching,
    userDataError: settingsState.user.error,
    updateNamesIsFetching: settingsState.user.updateNames.isFetching,
    updateNamesError: settingsState.user.updateNames.error,
    updateEmailIsFetching: settingsState.user.updateEmail.isFetching,
    updateEmailError: settingsState.user.updateEmail.error,
    billingInfoIsFetching: settingsState.billingInfo.isFetching,
    billingInfoError: settingsState.billingInfo.error,
    updateBillingInfoIsFetching:
      settingsState.billingInfo.updateBillingInfo.isFetching,
    updateBillingInfoError: settingsState.billingInfo.updateBillingInfo.error,
    userPlanIsFetching: settingsState.userPlan.isFetching,
    userPlanError: settingsState.userPlan.error,
    userInvoicesAreFetching: settingsState.userInvoices.isFetching,
    userInvoicesError: settingsState.userInvoices.error,
    plans: settingsState.plans.data,
    plansIsFetching: settingsState.plans.isFetching,
    plansError: settingsState.plans.error,
    isMonthlyPayment: settingsState.isMonthlyPayment,
    planUpdateIsFetching: settingsState.planUpdate.isFetching,
    planUpdateError: settingsState.planUpdate.error,
    userProviders: settingsState.userProviders.data,
    userProvidersAreFetching: settingsState.userProviders.isFetching,
    userProvidersError: settingsState.userProviders.error,
    refetch: fetchUser
  }
}

export default useFetchUser
