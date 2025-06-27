import {
  getBillingInfo,
  getUserInvoices,
  getUserPlan,
  renewSubscription,
  ResponseGetBillingInfoData,
  updateBillingInfo,
  updatePaymentDetails,
  updateUserPlan
} from '@/lib/strip-service'
import { useSettings } from './SettingsContext'
import { Plan, userPlanDataInitialState } from './types'
import { User } from '@prisma/client'
import { StripeElements, Stripe } from '@stripe/stripe-js'
import { CardNumberElement } from '@stripe/react-stripe-js'
import { FieldValues } from 'react-hook-form'
import { LoginProviders } from '@/types/projectTypes'
import { UserIdentity } from '@supabase/supabase-js'
import { uploadAvatar } from '@/lib/avatarUpload'
import { getUserProviderIdentities, updateAvatar } from '@/app/(main)/agency/(auth)/helper'
import { getSubscriptionPlans } from '@/lib/strip-service'
import { getUserUsage,updateUserInfo,
  linkUserProvider,
  unlinkUserProvider
} from '@/lib/user-service'

interface DisconnectResponse {
  success: boolean
  message?: string
  error?: string
}

export interface CompanyProfileData {
  companyName: string
  industry: string
  employees: string
}

export interface UpdateCompanyProfileResponse {
  success: boolean
  error?: string
}

export interface UpdateUserNamesResponse {
  success: boolean
  error?: string
  avatarUrl: string | null
}

export interface UpdateBillingInfoResponse {
  success: boolean
  error?: string
}

interface UpdatePlanResponse {
  success: boolean
  message?: string
  error?: string
}

interface RenewSubscriptionResponse {
  success: boolean
  message?: string
  error?: string
}

export const useSettingsActions = () => {
  const { settingsDispatch } = useSettings()

  const fetchUserPlan = async (userId: string) => {
    settingsDispatch({ type: 'FETCH_USER_PLAN_START' })

    const userPlanResponse = await getUserPlan(userId)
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

  const fetchUserNewPlan = async (userId: string) => {
    try {
      settingsDispatch({ type: 'UPDATE_USER_PLAN_START' })
      const getUserPlanResponse = await getUserPlan(userId)
      if ('has_subscription' in getUserPlanResponse.data) {
        settingsDispatch({
          type: 'UPDATE_USER_PLAN_SUCCESS',
          payload: userPlanDataInitialState
        })
      } else {
        settingsDispatch({
          type: 'UPDATE_USER_PLAN_SUCCESS',
          payload: {
            plan: getUserPlanResponse.data.plan,
            price: getUserPlanResponse.data.price,
            billingFrequency: getUserPlanResponse.data.billing_frequency,
            nextCharge: getUserPlanResponse.data.next_charge,
            paymentMethod: {
              brand: getUserPlanResponse.data.payment_method.brand,
              last4: getUserPlanResponse.data.payment_method.last4,
              expMonth: getUserPlanResponse.data.payment_method.exp_month,
              expYear: getUserPlanResponse.data.payment_method.exp_year
            },
            status: getUserPlanResponse.data.status,
            autoRenews: getUserPlanResponse.data.auto_renews,
            cancelAt: getUserPlanResponse.data.cancel_at,
            hasSubscription: true
          }
        })
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      settingsDispatch({
        type: 'UPDATE_USER_PLAN_ERROR',
        error: error.message || 'An error occurred during plan info update'
      })
      throw new Error('An error occurred during plan info update', error)
    }
  }

  const selectAnnualPayment = () => {
    settingsDispatch({
      type: 'SELECT_ANNUAL_PAYMENT'
    })
  }

  const selectMonthlyPayment = () => {
    settingsDispatch({
      type: 'SELECT_MONTHLY_PAYMENT'
    })
  }

  const selectSubscriptionPlan = (plan: Plan) => {
    settingsDispatch({
      type: 'SELECT_SUBSCRIPTION_PLAN',
      payload: plan
    })
  }

  const clearSelectedSubscriptionPlan = () => {
    settingsDispatch({
      type: 'CLEAR_SUBSCRIPTION_PLAN'
    })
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
      payload: (plansResponse as any[]).map(plan => ({
        id: plan.id,
        name: plan.name,
        features: plan.features,
        basePrice: plan.basePrice,
        stripeProductId: plan.stripeProductId,
        active: plan.active,
        annualCost: plan.annualCost ? parseFloat(plan.annualCost) : null,
        monthlyCost: plan.monthlyCost ? parseFloat(plan.monthlyCost) : null,
        description: plan.description ?? '',
        createdAt: plan.createdAt ?? null,
        updatedAt: plan.updatedAt ?? null
      }))
    })
  }

  const fetchInvoicesNewPage = async (
    userId: string,
    page: number,
    limit: number
  ) => {
    settingsDispatch({ type: 'FETCH_USER_INVOICES_NEW_PAGE_START' })
    try {
      const userInvoicesResponse = await getUserInvoices(userId, page, limit)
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
    } catch (error) {
      console.error('Error fetching invoices:', error)
      settingsDispatch({
        type: 'FETCH_USER_INVOICES_ERROR',
        error: `Error fetching invoices: ${error}`
      })
    }
  }

  const fetchUserProviders = async () => {
    settingsDispatch({ type: 'FETCH_USER_PROVIDERS_START' })

    const identitiesData = getUserProviderIdentities()
    if (!identitiesData) {
      // For OAuth users, we don't have provider identities in session, so use empty array
      settingsDispatch({
        type: 'FETCH_USER_PROVIDERS_SUCCESS',
        payload: []
      })
      return
    }

    settingsDispatch({
      type: 'FETCH_USER_PROVIDERS_SUCCESS',
      payload: identitiesData
    })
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

  const fetchBillingInfo = async (user: User): Promise<void> => {
    settingsDispatch({ type: 'FETCH_BILLING_INFO_START' })

    const billingResponse = await getBillingInfo(user.userId, user.email, user.stripeCustomerId)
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

  const setPaymentMethod = async ({
    stripe,
    elements,
    data,
    userId,
    onClose
  }: {
    stripe: Stripe | null
    elements: StripeElements | null
    data: FieldValues
    userId: string
    onClose: () => void
  }) => {
    if (!stripe || !elements) {
      throw new Error(
        'Stripe has not been initialized. Please try again later.'
      )
    }

    const cardElement = elements.getElement(CardNumberElement)
    if (!cardElement) {
      throw new Error('Could not retrieve card details.')
    }

    settingsDispatch({ type: 'UPDATE_USER_PLAN_START' })

    const result = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        email: data.email,
        name: data.cardholderName,
        address: { country: data.country }
      }
    })

    if (result.error) {
      settingsDispatch({
        type: 'UPDATE_USER_PLAN_ERROR',
        error: result.error.message || 'Error saving card details'
      })
      throw new Error(result.error.message || 'Error saving card details')
    }

    const paymentMethod = result.paymentMethod
    const response = await updatePaymentDetails(userId, paymentMethod.id)

    if (!response) {
      throw new Error('Failed to update payment details')
    }

    await fetchUserNewPlan(userId)
    onClose()

    return 'Payment details saved successfully'
  }

  const connectUserProvider = async (provider: LoginProviders) => {
    settingsDispatch({ type: 'TOGGLE_USER_PROVIDER_START', payload: provider })
    const payload={provider:provider}
    
    
    const result = await linkUserProvider(payload)
    if (result && (result.data.error || !result.data?.url)) {
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: `Connect error for ${provider}: ${result.data.error}`
      })
    }
    return result
  }

  const disconnectUserProvider = async (
    provider: LoginProviders,
    identities: UserIdentity[]
  ): Promise<DisconnectResponse> => {
    settingsDispatch({ type: 'TOGGLE_USER_PROVIDER_START', payload: provider })

    const identity = identities.find(id => id.provider === provider)

    if (!identity) {
      const errorMsg = `There's no attached identity for provider ${provider}`
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: errorMsg
      })
      return { success: false, error: errorMsg }
    }

    const { unlinkError } = await unlinkUserProvider(identity)

    if (unlinkError) {
      const errorMsg = `Disconnect error for ${provider}: ${unlinkError}`

      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_ERROR',
        error: errorMsg
      })

      return { success: false, error: errorMsg }
    } else {
      const updatedIdentities = identities.filter(
        id => id.provider !== provider
      )
      settingsDispatch({
        type: 'TOGGLE_USER_PROVIDER_SUCCESS',
        payload: updatedIdentities
      })

      return {
        success: true,
        message: `${provider} successfully disconnected.`
      }
    }
  }

  const updateCompanyProfile = async (
    data: FieldValues
  ): Promise<UpdateCompanyProfileResponse> => {
    settingsDispatch({ type: 'UPDATE_COMPANY_PROFILE_START' })

    // const response = await updateCompanyProfileInfo(
    //   data.companyName,
    //   data.industry,
    //   data.employees
    // )
    const response = await updateUserInfo({
      companyName: data.companyName,
      industry: data.industry,
      numOfEmployees: data.employees, 
    });
    

    if (response.success) {
      settingsDispatch({
        type: 'UPDATE_COMPANY_PROFILE_SUCCESS',
        payload: {
          companyName: data.companyName,
          industry: data.industry,
          employees: data.employees
        }
      })
      return { success: true }
    } else {
      settingsDispatch({
        type: 'UPDATE_COMPANY_PROFILE_ERROR',
        error: response.error || 'Unknown error occurred'
      })
      return { success: false, error: response.error || 'Unknown error occurred' }
    }
  }

  const updateUserProfile = async (
    userId: string,
    data: FieldValues
  ): Promise<UpdateUserNamesResponse> => {
    settingsDispatch({ type: 'UPDATE_NAMES_START' })

    let avatarUrl: string | null = null

    if (data.avatar) {
      const uploadedUrl = await uploadAvatar(userId, data.avatar)
      if (uploadedUrl) {
        avatarUrl = uploadedUrl
      }
    }

    // const response = await updateUserPersonalInfo(
    //   data.firstName,
    //   data.lastName,
    //   avatarUrl
    // )
    const response = await updateUserInfo({
      firstName: data.firstName,
      lastName: data.lastName,
      avatarUrl: avatarUrl,
    });
    

    if (response.success) {
      settingsDispatch({
        type: 'UPDATE_NAMES_SUCCESS',
        payload: {
          firstName: data.firstName,
          lastName: data.lastName,
          avatarUrl
        }
      })
      if(response.data.avatarUrl)
      {
        updateAvatar(response.data.avatarUrl);
      }
      return { success: true, avatarUrl }
    } else {
      settingsDispatch({ type: 'UPDATE_NAMES_ERROR', error: response.error || 'Unknown error occurred' })
      return { success: false, error: response.error || 'Unknown error occurred', avatarUrl }
    }
  }

  const updateBillingInfoAction = async (
    userId: string,
    billingInfo: ResponseGetBillingInfoData
  ): Promise<UpdateBillingInfoResponse> => {
    settingsDispatch({ type: 'UPDATE_BILLING_INFO_START' })
    try {
      const response = await updateBillingInfo(userId, billingInfo)

      if (response?.status === 'success') {
        settingsDispatch({
          type: 'UPDATE_BILLING_INFO_SUCCESS',
          payload: {
            firstName: billingInfo.first_name,
            lastName: billingInfo.last_name,
            zip: billingInfo.zip_code,
            country: billingInfo.country,
            streetAddress: billingInfo.street_address,
            streetAddress2: billingInfo.street_address_2,
            state: billingInfo.state,
            city: billingInfo.city
          }
        })

        return { success: true }
      } else {
        settingsDispatch({
          type: 'UPDATE_BILLING_INFO_ERROR',
          error: 'Something went wrong'
        })

        return { success: false, error: 'Something went wrong' }
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      settingsDispatch({
        type: 'UPDATE_BILLING_INFO_ERROR',
        error: error.message || 'Something went wrong'
      })

      return { success: false, error: error.message || 'Something went wrong' }
    }
  }

  const updatePlanAction = async (
    userId: string,
    selectedPlanType: string,
    period: string
  ): Promise<UpdatePlanResponse> => {
    settingsDispatch({ type: 'FETCH_PLAN_UPDATE_START' })

    try {
      const updateUserPlanResponse = await updateUserPlan(
        userId,
        selectedPlanType,
        period
      )

      if (!updateUserPlanResponse || !updateUserPlanResponse.status) {
        throw new Error('An error occurred during plan update')
      }

      await fetchUserNewPlan(userId)
      settingsDispatch({
        type: 'FETCH_PLAN_UPDATE_SUCCESS',
        payload: updateUserPlanResponse.data
      })

      return {
        success: true,
        message: updateUserPlanResponse.message
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      settingsDispatch({
        type: 'FETCH_PLAN_UPDATE_ERROR',
        error: String(error)
      })
      return { success: false, error: String(error) }
    }
  }

  const renewSubscriptionAction = async (
    userId: string
  ): Promise<RenewSubscriptionResponse> => {
    settingsDispatch({ type: 'UPDATE_USER_PLAN_START' })

    try {
      const renewSubscriptionResponse = await renewSubscription(userId)

      if (!renewSubscriptionResponse) {
        throw new Error('Failed to renew subscription')
      }

      await fetchUserNewPlan(userId)

      return {
        success: true,
        message:
          renewSubscriptionResponse.message ||
          'Subscription renewed successfully'
      }
    } catch (error) {
      settingsDispatch({
        type: 'UPDATE_USER_PLAN_ERROR',
        error: String(error) || 'An error occurred during subscription renewal'
      })

      return {
        success: false,
        error: String(error) || 'An error occurred during subscription renewal'
      }
    }
  }

  const fetchUserUsage = async () => {
    settingsDispatch({ type: 'FETCH_USER_USAGE_START' })

    try {
      const userUsageResponse = await getUserUsage()

      if (userUsageResponse) {
        settingsDispatch({
          type: 'FETCH_USER_USAGE_SUCCESS',
          payload: userUsageResponse
        })
      } else {
        settingsDispatch({
          type: 'FETCH_USER_USAGE_ERROR',
          error: 'User usage data not found'
        })
      }
    } catch (error) {
      console.error('Error fetching user usage:', error)
      settingsDispatch({
        type: 'FETCH_USER_USAGE_ERROR',
        error: `Error fetching user usage: ${error}`
      })
    }
  }

  return {
    fetchUserPlan,
    fetchUserNewPlan,
    selectAnnualPayment,
    selectMonthlyPayment,
    fetchPlans,
    selectSubscriptionPlan,
    clearSelectedSubscriptionPlan,
    fetchInvoicesNewPage,
    fetchUserInvoices,
    fetchUserProviders,
    fetchBillingInfo,
    setPaymentMethod,
    connectUserProvider,
    disconnectUserProvider,
    updateCompanyProfile,
    updateUserProfile,
    updateBillingInfoAction,
    updatePlanAction,
    renewSubscriptionAction,
    fetchUserUsage
  }
}
