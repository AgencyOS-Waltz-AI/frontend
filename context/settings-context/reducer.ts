import { SettingsAction, SettingsState } from './types'

export const settingsReducer = (
  state: SettingsState,
  action: SettingsAction
): SettingsState => {
  switch (action.type) {
    case 'FETCH_USER_START':
      return {
        ...state,
        user: {
          ...state.user,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_USER_SUCCESS':
      return {
        ...state,
        user: {
          ...state.user,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_USER_ERROR':
      return {
        ...state,
        user: {
          ...state.user,
          isFetching: false,
          error: action.error
        }
      }
    case 'UPDATE_NAMES_START':
      return {
        ...state,
        user: {
          ...state.user,
          updateNames: {
            isFetching: true,
            error: null
          }
        }
      }
    case 'UPDATE_NAMES_SUCCESS':
      return {
        ...state,
        user: {
          ...state.user,
          data: {
            ...state.user.data,
            firstName: action.payload.firstName,
            lastName: action.payload.lastName,
            avatarUrl: action.payload.avatarUrl
          },
          updateNames: {
            isFetching: false,
            error: null
          }
        }
      }
    case 'UPDATE_NAMES_ERROR':
      return {
        ...state,
        user: {
          ...state.user,
          updateNames: {
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'UPDATE_EMAIL_START':
      return {
        ...state,
        user: {
          ...state.user,
          updateEmail: {
            isFetching: true,
            error: null
          }
        }
      }
    case 'UPDATE_EMAIL_SUCCESS':
      return {
        ...state,
        user: {
          ...state.user,
          data: {
            ...state.user.data,
            email: action.payload.email
          },
          updateEmail: {
            isFetching: false,
            error: null
          }
        }
      }
    case 'UPDATE_EMAIL_ERROR':
      return {
        ...state,
        user: {
          ...state.user,
          updateEmail: {
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'UPDATE_COMPANY_PROFILE_START':
      return {
        ...state,
        user: {
          ...state.user,
          updateCompanyProfile: {
            isFetching: true,
            error: null
          }
        }
      }
    case 'UPDATE_COMPANY_PROFILE_SUCCESS':
      return {
        ...state,
        user: {
          ...state.user,
          data: {
            ...state.user.data,
            companyName: action.payload.companyName,
            industry: action.payload.industry,
            numOfEmployees: action.payload.employees
          },
          updateCompanyProfile: {
            isFetching: false,
            error: null
          }
        }
      }
    case 'UPDATE_COMPANY_PROFILE_ERROR':
      return {
        ...state,
        user: {
          ...state.user,
          updateCompanyProfile: {
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'FETCH_USER_PLAN_START':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_USER_PLAN_SUCCESS':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_USER_PLAN_ERROR':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          isFetching: false,
          error: action.error
        }
      }
    case 'FETCH_USER_INVOICES_START':
      return {
        ...state,
        userInvoices: {
          ...state.userInvoices,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_USER_INVOICES_NEW_PAGE_START':
      return {
        ...state,
        userInvoices: {
          ...state.userInvoices,
          isFetchingNewPage: true,
          error: null
        }
      }
    case 'FETCH_USER_INVOICES_SUCCESS':
      return {
        ...state,
        userInvoices: {
          ...state.userInvoices,
          isFetching: false,
          isFetchingNewPage: false,
          data: action.payload.data,
          pagination: action.payload.pagination,
          error: null
        }
      }
    case 'FETCH_USER_INVOICES_ERROR':
      return {
        ...state,
        userInvoices: {
          ...state.userInvoices,
          isFetching: false,
          error: action.error
        }
      }
    case 'FETCH_BILLING_INFO_START':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_BILLING_INFO_SUCCESS':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_BILLING_INFO_ERROR':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          isFetching: false,
          error: action.error
        }
      }
    case 'UPDATE_BILLING_INFO_START':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          updateBillingInfo: {
            isFetching: true,
            error: null
          }
        }
      }
    case 'UPDATE_BILLING_INFO_SUCCESS':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          data: action.payload,
          updateBillingInfo: {
            isFetching: false,
            error: null
          }
        }
      }
    case 'UPDATE_BILLING_INFO_ERROR':
      return {
        ...state,
        billingInfo: {
          ...state.billingInfo,
          updateBillingInfo: {
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'UPDATE_USER_PLAN_START':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          updateUserPlan: {
            isFetching: true,
            error: null
          }
        }
      }
    case 'UPDATE_USER_PLAN_SUCCESS':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          data: action.payload,
          updateUserPlan: {
            isFetching: false,
            error: null
          }
        }
      }
    case 'UPDATE_USER_PLAN_ERROR':
      return {
        ...state,
        userPlan: {
          ...state.userPlan,
          updateUserPlan: {
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'FETCH_PLANS_START':
      return {
        ...state,
        plans: {
          ...state.plans,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_PLANS_SUCCESS':
      return {
        ...state,
        plans: {
          ...state.plans,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_PLANS_ERROR':
      return {
        ...state,
        plans: {
          ...state.plans,
          isFetching: false,
          error: action.error
        }
      }
    case 'FETCH_PLAN_UPDATE_START':
      return {
        ...state,
        planUpdate: {
          ...state.planUpdate,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_PLAN_UPDATE_SUCCESS':
      return {
        ...state,
        planUpdate: {
          ...state.planUpdate,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_PLAN_UPDATE_ERROR':
      return {
        ...state,
        planUpdate: {
          ...state.planUpdate,
          isFetching: false,
          error: action.error
        }
      }
    case 'FETCH_USER_PROVIDERS_START':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_USER_PROVIDERS_SUCCESS':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_USER_PROVIDERS_ERROR':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          isFetching: false,
          error: action.error
        }
      }
    case 'TOGGLE_USER_PROVIDER_START':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          toggleUserProvider: {
            ...state.userProviders.toggleUserProvider,
            selectedProvider: action.payload,
            isFetching: true,
            error: null
          }
        }
      }
    case 'TOGGLE_USER_PROVIDER_SUCCESS':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          data: action.payload,
          toggleUserProvider: {
            ...state.userProviders.toggleUserProvider,
            selectedProvider: null,
            isFetching: false,
            error: null
          }
        }
      }
    case 'TOGGLE_USER_PROVIDER_ERROR':
      return {
        ...state,
        userProviders: {
          ...state.userProviders,
          toggleUserProvider: {
            ...state.userProviders.toggleUserProvider,
            selectedProvider: null,
            isFetching: false,
            error: action.error
          }
        }
      }
    case 'SELECT_SUBSCRIPTION_PLAN':
      return {
        ...state,
        selectedSubscriptionPlan: action.payload
      }
    case 'CLEAR_SUBSCRIPTION_PLAN':
      return {
        ...state,
        selectedSubscriptionPlan: null
      }
    case 'SELECT_MONTHLY_PAYMENT':
      return {
        ...state,
        isMonthlyPayment: true
      }
    case 'SELECT_ANNUAL_PAYMENT':
      return {
        ...state,
        isMonthlyPayment: false
      }
    case 'FETCH_USER_USAGE_START':
      return {
        ...state,
        userUsage: {
          ...state.userUsage,
          isFetching: true,
          error: null
        }
      }
    case 'FETCH_USER_USAGE_SUCCESS':
      return {
        ...state,
        userUsage: {
          ...state.userUsage,
          isFetching: false,
          data: action.payload,
          error: null
        }
      }
    case 'FETCH_USER_USAGE_ERROR':
      return {
        ...state,
        userUsage: {
          ...state.userUsage,
          isFetching: false,
          error: action.error
        }
      }
    default:
      return state
  }
}
