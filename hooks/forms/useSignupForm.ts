import { signUp, completeSignup } from '@/lib/auth-service'
import { getUserByEmail } from '@/lib/user-service'
import { updateUserInfo } from '@/lib/user-service'
import {
  employeesOptions,
  industriesOptions,
  dataStorageLocationOptions
} from '@/utils/constants'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

export const passwordSchema = z
  .string()
  .min(8, 'Password length should be at least 8 characters')
  .max(24, 'Password cannot exceed more than 24 characters')
  .refine(value => /[a-z]/.test(value), {
    message: 'Password must contain at least one lowercase letter'
  })
  .refine(value => /[A-Z]/.test(value), {
    message: 'Password must contain at least one uppercase letter'
  })
  .refine(value => /[0-9]/.test(value), {
    message: 'Password must contain at least one digit'
  })
  .refine(value => /[^a-zA-Z0-9]/.test(value), {
    message: 'Password must contain at least one special character'
  })
  .refine(value => /[\W_]/.test(value), {
    message: 'Password must contain at least one special character'
  })

export const dataStorageLocationValues = dataStorageLocationOptions.map(
  option => option.value
) as [string, ...string[]]

export const signupFormSchemaFirstStep = z
  .object({
    email: z.string().email({ message: 'Enter a valid email' }),
    password: passwordSchema,
    confirmPassword: z.string(),

    dataStorageLocation: z.enum(dataStorageLocationValues, {
      errorMap: () => ({ message: 'Please select a data storage location' })
    })
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword']
  })
export type SignupFormFirstStepValues = z.infer<
  typeof signupFormSchemaFirstStep
>

export const industryValues = industriesOptions.map(
  industry => industry.value
) as [string, ...string[]]

export const employeeValues = employeesOptions.map(option => option.value) as [
  string,
  ...string[]
]

export const signupFormSchemaThirdStep = z.object({
  companyName: z
    .string()
    .min(1, { message: 'Company name is required' })
    .max(100, {
      message: 'Company name cannot exceed more than 100 characters'
    }),
  industry: z.enum(industryValues, {
    errorMap: () => ({ message: 'Please select a valid industry' })
  }),
  employees: z.enum(employeeValues, {
    errorMap: () => ({ message: 'Please select a valid number of employees' })
  }),
  aiUsageIntent: z
    .array(z.string())
    .min(1, { message: 'Please select at least one option' }),
  businessRole: z.string().min(1, { message: 'Please select your role' })
})

export type SignupFormThirdStepValues = z.infer<
  typeof signupFormSchemaThirdStep
>

export const signupFormSchemaSecondStep = z.object({
  firstName: z
    .string()
    .min(1, { message: 'First name is required' })
    .max(50, { message: 'First name cannot exceed 50 characters' }),
  lastName: z
    .string()
    .min(1, { message: 'Last name is required' })
    .max(50, { message: 'Last name cannot exceed 50 characters' })
})

export type SignupFormSecondStepValues = z.infer<
  typeof signupFormSchemaSecondStep
>

export const useSignupFormFirstStep = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    watch,
    setValue,
    clearErrors,
    control
  } = useForm({
    resolver: zodResolver(signupFormSchemaFirstStep),
    defaultValues: {
      dataStorageLocation: 'us-west-1',
      email: '',
      password: '',
      confirmPassword: ''
    } as FieldValues
  })

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  const checkEmailExistence = async (
    email: string
  ): Promise<{ success: boolean } | undefined> => {
    setIsLoading(true)

    try {
      const user = await getUserByEmail(email)
      setIsLoading(false)
      if (user.userId) {
        setError('email', {
          type: 'custom',
          message: 'Email is already associated with an existing account'
        })
        return {
          success: false
        }
      }
    } catch (error: any) {
      if (error?.message?.toLowerCase().includes('user not found')) {
        setIsLoading(false)
        return {
          success: true
        }
      } else {
        setError('email', {
          type: 'custom',
          message: error.message
        })
        return {
          success: false
        }
      }

      // return { success: false }
    }
    // if (response?.error) {
    //   setError('email', {
    //     type: 'custom',
    //     message: response.error
    //   })

    //   setIsLoading(false)
    //   return { success: false }
    // }

    // setIsLoading(false)
    // return { success: true }
  }

  return {
    register,
    errors,
    isLoading,
    onSubmit,
    checkEmailExistence,
    watch,
    setError,
    handleSubmit,
    setValue,
    clearErrors,
    control
  }
}

export const useSignupFormThirdStep = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    control,
    reset,
    watch
  } = useForm({
    resolver: zodResolver(signupFormSchemaThirdStep),
    defaultValues: {
      companyName: '',
      industry: '',
      employees: '',
      aiUsageIntent: [],
      businessRole: ''
    }
  })

  const onSubmit = async (
    firstStepData: FieldValues,
    inputData: FieldValues
  ) => {
    setIsLoading(true)

    try {
      const signupStep = sessionStorage.getItem('signupStep')
      const urlParams = new URLSearchParams(window.location.search)
      const fromPricing = urlParams.get('from') === 'pricing'
      const isUpdating = fromPricing

      // Check if this is an OAuth user completing company info
      const isOAuthUser = firstStepData?.isOAuthUser || false

      if (isUpdating || isOAuthUser) {
        const response = await updateUserInfo({
          companyName: inputData.companyName,
          industry: inputData.industry,
          numOfEmployees: inputData.employees,
          aiUsageIntent: inputData.aiUsageIntent,
          businessRole: inputData.businessRole
        })

        setIsLoading(false)

        if (response?.success) {
          const userData = localStorage.getItem('user')
          if (userData) {
            const user = JSON.parse(userData)
            if (user.userInfo?.user) {
              user.userInfo.user = {
                ...user.userInfo.user,
                companyName: inputData.companyName,
                industry: inputData.industry,
                numOfEmployees: inputData.employees,
                aiUsageIntent: inputData.aiUsageIntent,
                businessRole: inputData.businessRole
              }
              localStorage.setItem('user', JSON.stringify(user))
            }
          }
          return response
        } else {
          setError('companyName', {
            type: 'custom',
            message: response?.error || 'Failed to update user information'
          })
          return response
        }
      } else {
        const combinedData = {
          ...firstStepData,
          ...inputData,
          firstName:
            inputData.firstName || sessionStorage.getItem('firstName') || '',
          lastName:
            inputData.lastName || sessionStorage.getItem('lastName') || ''
        }
        const formData = convertToFormData(combinedData)
        // console.log('🔧 useSignupForm: Calling completeSignup with formData keys:', Object.keys(combinedData))
        const response = await completeSignup(formData)
        // console.log('🔧 useSignupForm: completeSignup response:', response)

        setIsLoading(false)
        if (response?.success && response?.agencyId) {
          try {
            // Check if response includes full user data (like sign_in_user does)
            if (response.userInfo) {
              // Set Supabase session for email signup users
              if (response.userInfo.session) {
                const { createClient } = await import('@/utils/supabase/client')
                const supabase = createClient()
                await supabase.auth.setSession({
                  access_token: response.userInfo.session.access_token,
                  refresh_token: response.userInfo.session.refresh_token
                })
                await supabase.auth.updateUser({
                  data: {
                    has_subscription: false,
                    AgencyId: response.agencyId || null
                  }
                })
                await supabase.auth.refreshSession()
              }

              // Response includes full user session data
              const updatedUserData = {
                userInfo: response.userInfo,
                agencyIds: response.agencyIds || [],
                agencyUser: response.agencyUser,
                landingId: response.landingId
              }
              localStorage.setItem('user', JSON.stringify(updatedUserData))
            } else {
              // console.log('🔧 useSignupForm: Fallback - updating existing user data')
              const userData = localStorage.getItem('user')
              if (userData) {
                const user = JSON.parse(userData)

                if (response.user) {
                  user.userInfo.user = response.user
                  user.agencyUser = response.agencyUser
                  localStorage.setItem('user', JSON.stringify(user))
                } else {
                  // console.warn('No user object in response')
                }
              } else {
                // console.warn(
                //   'No user data found in localStorage during signup completion'
                // )
              }
            }
          } catch (error) {
            // console.error('Error updating localStorage:', error)
          }

          return response
        } else if (response?.success && !response?.agencyId) {
          // console.warn('Signup successful but no agencyId in response')
          const userData = localStorage.getItem('user')
          let fallbackAgencyId = null

          if (userData) {
            try {
              const user = JSON.parse(userData)
              fallbackAgencyId =
                user.agencyUser?.agencyId ||
                user.userInfo?.user?.agencyId ||
                user.agencyId
            } catch (error) {
              // console.error('Error parsing user data from localStorage:', error)
            }
          }

          return {
            ...response,
            agencyId: fallbackAgencyId
          }
        } else {
          // console.error('Signup failed:', response)
          const userData = localStorage.getItem('user')
          if (userData) {
            try {
              const user = JSON.parse(userData)
              const existingAgencyId =
                user.agencyUser?.agencyId ||
                user.userInfo?.user?.agencyId ||
                user.agencyId

              if (existingAgencyId) {
                return {
                  success: true,
                  agencyId: existingAgencyId,
                  message: 'Signup completed successfully'
                }
              }
            } catch (error) {
              // console.error('Error parsing user data from localStorage:', error)
            }
          }

          return response || { success: false, error: 'Signup failed' }
        }
      }
    } catch (error: any) {
      setIsLoading(false)

      // console.error('Error in onSubmit:', error)
      let errorMessage = 'Sign-up failed'

      if (error instanceof Error) {
        errorMessage = error.message
      } else if (error?.response?.data?.detail) {
        if (typeof error.response.data.detail === 'string') {
          errorMessage = error.response.data.detail
        } else if (Array.isArray(error.response.data.detail)) {
          errorMessage = error.response.data.detail
            .map((err: any) => err.msg || err.message)
            .join(', ')
        }
      } else if (error?.message) {
        errorMessage = error.message
      }
      const userData = localStorage.getItem('user')
      if (userData) {
        try {
          const user = JSON.parse(userData)
          const existingAgencyId =
            user.agencyUser?.agencyId ||
            user.userInfo?.user?.agencyId ||
            user.agencyId

          if (existingAgencyId) {
            return {
              success: true,
              agencyId: existingAgencyId,
              message: 'Signup completed successfully'
            }
          }
        } catch (parseError) {
          // console.error(
          //   'Error parsing user data from localStorage:',
          //   parseError
          // )
        }
      }

      setError('companyName', {
        type: 'custom',
        message: errorMessage
      })

      return { success: false, error: errorMessage }
    }
  }

  return {
    register,
    control,
    handleSubmit,
    onSubmit,
    isLoading,
    errors,
    reset,
    watch
  }
}

export const useSignupFormSecondStep = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
    setError
  } = useForm({
    resolver: zodResolver(signupFormSchemaSecondStep)
  })

  const onSubmit = async (
    previousStepData: FieldValues,
    inputData: FieldValues
  ) => {
    setIsLoading(true)

    const combinedData = { ...previousStepData, ...inputData }
    const formData = convertToFormData(combinedData)
    setIsLoading(false)
    return { success: true }
  }

  return {
    register,
    errors,
    handleSubmit,
    onSubmit,
    isLoading,
    watch,
    setError
  }
}
