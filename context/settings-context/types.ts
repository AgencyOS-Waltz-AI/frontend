import { BillingInfoFormData } from '@/hooks/forms/useBillingInfoForm'
import { LoginProviders } from '@/types/projectTypes'
import { User } from '@prisma/client'
import { JsonValue } from '@prisma/client/runtime/library'
import { UserIdentity } from '@supabase/supabase-js'

export type SettingsAction =
  | { type: 'FETCH_USER_START' }
  | {
      type: 'FETCH_USER_SUCCESS'
      payload: SettingsState['user']['data']
    }
  | { type: 'FETCH_USER_ERROR'; error: string }
  | { type: 'UPDATE_NAMES_START' }
  | {
      type: 'UPDATE_NAMES_SUCCESS'
      payload: { firstName: string; lastName: string; avatarUrl: string | null }
    }
  | { type: 'UPDATE_NAMES_ERROR'; error: string }
  | { type: 'UPDATE_EMAIL_START' }
  | { type: 'UPDATE_EMAIL_SUCCESS'; payload: { email: string } }
  | { type: 'UPDATE_EMAIL_ERROR'; error: string }
  | { type: 'UPDATE_COMPANY_PROFILE_START' }
  | {
      type: 'UPDATE_COMPANY_PROFILE_SUCCESS'
      payload: { companyName: string; industry: string; employees: string }
    }
  | { type: 'UPDATE_COMPANY_PROFILE_ERROR'; error: string }
  | { type: 'FETCH_USER_PLAN_START' }
  | {
      type: 'FETCH_USER_PLAN_SUCCESS'
      payload: SettingsState['userPlan']['data']
    }
  | { type: 'FETCH_USER_PLAN_ERROR'; error: string }
  | { type: 'FETCH_BILLING_INFO_START' }
  | {
      type: 'FETCH_BILLING_INFO_SUCCESS'
      payload: SettingsState['billingInfo']['data']
    }
  | { type: 'FETCH_BILLING_INFO_ERROR'; error: string }
  | { type: 'UPDATE_BILLING_INFO_START' }
  | {
      type: 'UPDATE_BILLING_INFO_SUCCESS'
      payload: SettingsState['billingInfo']['data']
    }
  | { type: 'UPDATE_BILLING_INFO_ERROR'; error: string }
  | { type: 'UPDATE_USER_PLAN_START' }
  | {
      type: 'UPDATE_USER_PLAN_SUCCESS'
      payload: SettingsState['userPlan']['data']
    }
  | { type: 'UPDATE_USER_PLAN_ERROR'; error: string }
  | { type: 'FETCH_PLANS_START' }
  | {
      type: 'FETCH_PLANS_SUCCESS'
      payload: SettingsState['plans']['data']
    }
  | { type: 'FETCH_PLANS_ERROR'; error: string }
  | { type: 'FETCH_USER_INVOICES_START' }
  | { type: 'FETCH_USER_INVOICES_NEW_PAGE_START' }
  | {
      type: 'FETCH_USER_INVOICES_SUCCESS'
      payload: {
        data: SettingsState['userInvoices']['data']
        pagination: SettingsState['userInvoices']['pagination']
      }
    }
  | { type: 'FETCH_USER_INVOICES_ERROR'; error: string }
  | { type: 'FETCH_PLAN_UPDATE_START' }
  | {
      type: 'FETCH_PLAN_UPDATE_SUCCESS'
      payload: SettingsState['planUpdate']['data']
    }
  | { type: 'FETCH_PLAN_UPDATE_ERROR'; error: string }
  | { type: 'FETCH_USER_PROVIDERS_START' }
  | {
      type: 'FETCH_USER_PROVIDERS_SUCCESS'
      payload: SettingsState['userProviders']['data']
    }
  | { type: 'FETCH_USER_PROVIDERS_ERROR'; error: string }
  | {
      type: 'TOGGLE_USER_PROVIDER_START'
      payload: SettingsState['userProviders']['toggleUserProvider']['selectedProvider']
    }
  | {
      type: 'TOGGLE_USER_PROVIDER_SUCCESS'
      payload: SettingsState['userProviders']['data']
    }
  | { type: 'TOGGLE_USER_PROVIDER_ERROR'; error: string }
  | {
      type: 'SELECT_SUBSCRIPTION_PLAN'
      payload: SettingsState['selectedSubscriptionPlan']
    }
  | { type: 'CLEAR_SUBSCRIPTION_PLAN' }
  | { type: 'SELECT_MONTHLY_PAYMENT' }
  | { type: 'SELECT_ANNUAL_PAYMENT' }

interface UserPlanData {
  plan: string
  price: number | null
  billingFrequency: string
  nextCharge: string
  paymentMethod: {
    brand: string
    last4: string
    expMonth: number | null
    expYear: number | null
  }
  status: string
  autoRenews: boolean
  cancelAt: string | number | null
  hasSubscription: boolean
}

export const userPlanDataInitialState: UserPlanData = {
  plan: '',
  price: null,
  billingFrequency: '',
  nextCharge: '',
  paymentMethod: {
    brand: '',
    last4: '',
    expMonth: null,
    expYear: null
  },
  status: '',
  autoRenews: false,
  cancelAt: null,
  hasSubscription: false
}

export const billingInfoDataInitialState: BillingInfoFormData = {
  firstName: '',
  lastName: '',
  zip: '',
  country: '',
  streetAddress: '',
  streetAddress2: '',
  state: '',
  city: ''
}

export const userInvoicesPaginationDataInitialState = {
  currentPage: 1,
  itemsPerPage: 10,
  totalPages: 1,
  hasMore: false
}

export interface SubscriptionPlan {
  id: string
  name: string
  features: JsonValue
  basePrice: string
  stripeProductId: string
  active: boolean
  annualCost: number
  monthlyCost: number
  description: string
  createdAt: Date
  updatedAt: Date
}

export interface UserInvoicesData {
  invoiceNumber: string
  date: string
  productName: string
  amount: number
  pdfUrl: string
}

export interface UserInvoicesPagination {
  currentPage: number
  itemsPerPage: number
  totalPages: number
  hasMore: boolean
}

export interface SettingsState {
  user: {
    data: User
    isFetching: boolean
    error: string | null
    updateNames: {
      isFetching: boolean
      error: string | null
    }
    updateEmail: {
      isFetching: boolean
      error: string | null
    }
    updateCompanyProfile: {
      isFetching: boolean
      error: string | null
    }
  }
  userPlan: {
    data: UserPlanData
    isFetching: boolean
    error: string | null
    updateUserPlan: {
      isFetching: boolean
      error: string | null
    }
  }
  billingInfo: {
    data: BillingInfoFormData
    isFetching: boolean
    error: string | null
    updateBillingInfo: {
      isFetching: boolean
      error: string | null
    }
  }
  plans: {
    data: SubscriptionPlan[]
    isFetching: boolean
    error: string | null
  }
  planUpdate: {
    data: {
      subscription_id: string
      plan_type: string
      period: string
      current_period_end: string
    }
    isFetching: boolean
    error: string | null
  }
  userProviders: {
    data: UserIdentity[]
    isFetching: boolean
    error: string | null
    toggleUserProvider: {
      isFetching: boolean
      selectedProvider: LoginProviders | null
      error: string | null
    }
  }
  userInvoices: {
    data: UserInvoicesData[]
    pagination: UserInvoicesPagination
    isFetching: boolean
    isFetchingNewPage: boolean
    error: string | null
  }
  selectedSubscriptionPlan: SubscriptionPlan | null
  isMonthlyPayment: boolean
}

export const initialSettingsState: SettingsState = {
  user: {
    data: {
      userId: '',
      agreeToTerms: false,
      industry: '',
      numOfEmployees: '',
      firstName: null,
      lastName: null,
      email: '',
      phone: null,
      subscriptionId: null,
      companyName: '',
      address: null,
      city: '',
      state: '',
      country: '',
      cardHolderName: '',
      cardNumber: '',
      cardCvc: '',
      validUpTo: null,
      status: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      agencyId: null,
      avatarUrl: null,
      roleName: null,
      isResetPasswordCodeExpired: null,
      resetPasswordCode: null,
      stripeCustomerId: null,
      subscriptionStatus: null,
      aiUsageIntent: [],
      businessRole: null
    },
    isFetching: true,
    error: null,
    updateNames: {
      isFetching: false,
      error: null
    },
    updateEmail: {
      isFetching: false,
      error: null
    },
    updateCompanyProfile: {
      isFetching: false,
      error: null
    }
  },
  userPlan: {
    data: userPlanDataInitialState,
    isFetching: true,
    error: null,
    updateUserPlan: {
      isFetching: false,
      error: null
    }
  },
  billingInfo: {
    data: billingInfoDataInitialState,
    updateBillingInfo: {
      isFetching: false,
      error: null
    },
    isFetching: true,
    error: null
  },
  plans: {
    data: [],
    isFetching: true,
    error: null
  },
  planUpdate: {
    data: {
      subscription_id: '',
      plan_type: '',
      period: '',
      current_period_end: ''
    },
    isFetching: false,
    error: null
  },
  userProviders: {
    data: [],
    isFetching: true,
    error: null,
    toggleUserProvider: {
      isFetching: false,
      selectedProvider: null,
      error: null
    }
  },
  userInvoices: {
    data: [],
    pagination: userInvoicesPaginationDataInitialState,
    isFetching: true,
    isFetchingNewPage: false,
    error: null
  },
  selectedSubscriptionPlan: null,
  isMonthlyPayment: true
}
