'use client'

import { useSettings } from '@/context/settings-context/SettingsContext'
import {
  billingInfoDataInitialState,
  userInvoicesPaginationDataInitialState,
  userPlanDataInitialState
} from '@/context/settings-context/types'
import {
  getSubscriptionPlans,
  getUserPersonalInfo,
  getUserProviderIdentities
} from '@/lib/queries'
import { getBillingInfo, getUserInvoices, getUserPlan } from '@/lib/services'
import { User } from '@prisma/client'
import { useCallback, useEffect } from 'react'

const useFetchUser = () => {
  const { settingsState, settingsDispatch } = useSettings()

  const fetchBillingInfo = async (user: User) => {
    settingsDispatch({ type: 'FETCH_BILLING_INFO_START' })

    const billingResponse = await getBillingInfo(user.userId, user.email)
    if (billingResponse) {
      const {
        first_name,
        last_name,
        zip_code,
        country,
        street_address,
        street_address_2,
        state,
        city
      } = billingResponse.data

      settingsDispatch({
        type: 'FETCH_BILLING_INFO_SUCCESS',
        payload: {
          firstName: first_name,
          lastName: last_name,
          zip: zip_code,
          country,
          streetAddress: street_address,
          streetAddress2: street_address_2,
          state,
          city
        }
      })
    } else {
      settingsDispatch({
        type: 'FETCH_BILLING_INFO_ERROR',
        error: 'Billing info not found'
      })
    }
  }

  const fetchUserPlan = async (user: User) => {
    settingsDispatch({ type: 'FETCH_USER_PLAN_START' })

    const userPlanResponse = await getUserPlan(user.userId)
    if (userPlanResponse.data) {
      if ('has_subscription' in userPlanResponse.data) {
        settingsDispatch({
          type: 'FETCH_USER_PLAN_SUCCESS',
          payload: userPlanDataInitialState
        })
      } else {
        settingsDispatch({
          type: 'FETCH_USER_PLAN_SUCCESS',
          payload: {
            plan: userPlanResponse.data.plan,
            price: userPlanResponse.data.price,
            billingFrequency: userPlanResponse.data.billing_frequency,
            nextCharge: userPlanResponse.data.next_charge,
            paymentMethod: {
              brand: userPlanResponse.data.payment_method.brand,
              last4: userPlanResponse.data.payment_method.last4,
              expMonth: userPlanResponse.data.payment_method.exp_month,
              expYear: userPlanResponse.data.payment_method.exp_year
            },
            status: userPlanResponse.data.status,
            autoRenews: userPlanResponse.data.auto_renews,
            cancelAt: userPlanResponse.data.cancel_at,
            hasSubscription: true
          }
        })
      }
    } else {
      settingsDispatch({
        type: 'FETCH_USER_PLAN_ERROR',
        error: 'User plan not found'
      })
    }
  }

  const fetchUserInvoices = async (user: User) => {
    settingsDispatch({ type: 'FETCH_USER_INVOICES_START' })

    const userInvoicesResponse = await getUserInvoices(user.userId)
    if (userInvoicesResponse.data) {
      settingsDispatch({
        type: 'FETCH_USER_INVOICES_SUCCESS',
        payload: {
          data: userInvoicesResponse.data.map(invoice => ({
            invoiceNumber: invoice.invoice_number,
            date: invoice.date,
            productName: invoice.product_name,
            amount: invoice.amount,
            pdfUrl: invoice.pdf_url
          })),
          pagination: {
            currentPage: userInvoicesResponse.pagination.current_page,
            itemsPerPage: userInvoicesResponse.pagination.items_per_page,
            totalPages: userInvoicesResponse.pagination.total_pages,
            hasMore: userInvoicesResponse.pagination.has_more
          }
        }
      })
    } else {
      settingsDispatch({
        type: 'FETCH_USER_INVOICES_ERROR',
        error: 'User invoices not found'
      })
    }
  }

  const fetchPlans = async () => {
    settingsDispatch({ type: 'FETCH_PLANS_START' })

    const plansResponse = await getSubscriptionPlans()
    if (!plansResponse) {
      settingsDispatch({
        type: 'FETCH_PLANS_ERROR',
        error: 'Plans not found'
      })
      return
    }

    settingsDispatch({
      type: 'FETCH_PLANS_SUCCESS',
      payload: plansResponse
    })
  }

  const fetchUserProviders = async () => {
    settingsDispatch({ type: 'FETCH_USER_PROVIDERS_START' })

    const { identitiesData, error } = await getUserProviderIdentities()
    if (!identitiesData) {
      settingsDispatch({
        type: 'FETCH_USER_PROVIDERS_ERROR',
        error: `An error occured during getting providers: ${error}`
      })
      return
    }

    settingsDispatch({
      type: 'FETCH_USER_PROVIDERS_SUCCESS',
      payload: identitiesData
    })
  }

  const fetchUser = useCallback(async () => {
    try {
      settingsDispatch({ type: 'FETCH_USER_START' })

      const currentUser = await getUserPersonalInfo()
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

      await fetchUserProviders()

      if (currentUser.roleName === 'AGENCY_OWNER') {
        await Promise.all([
          fetchBillingInfo(currentUser),
          fetchUserPlan(currentUser),
          fetchUserInvoices(currentUser),
          fetchPlans()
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
