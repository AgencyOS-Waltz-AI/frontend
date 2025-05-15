'use client'
// useSigninForm.ts
import { emailLogin } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { useOTPForm } from './useOTPForm'
import { signInWithEmail } from '@/lib/auth-service'
import { DEFAULT_LANDING_ID, DEFAULT_SUBACCOUNT_ID } from '@/utils/constants'
import { useRouter } from 'next/navigation'
import { useSearchParams } from 'next/navigation'

export const signinFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  password: z
    .string()
    .min(4, 'Password length should be at least 4 characters')
    .max(24, 'Password cannot exceed more than 24 characters')
})

export type SigninFormValues = z.infer<typeof signinFormSchema>

export const useSigninForm = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const { resendSignupOTP } = useOTPForm()

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    getValues,
    watch
  } = useForm({
    resolver: zodResolver(signinFormSchema)
  })

  const onSubmit = async (inputData: FieldValues, goToOtp: () => void) => {
    setIsLoading(true)

    try {
      const response = await signInWithEmail({
        email: inputData.email,
        password: inputData.password
      })
      if (response) {
        localStorage.setItem('user', JSON.stringify(response))

        const plansParam = searchParams.get('plans')
        if (plansParam === 'purchase') {
          // Redirect to settings with active-plans=true
          router.push('/settings?tab=upgrade_plan')
          return
        }

        let subaccountId = DEFAULT_SUBACCOUNT_ID
        let landingId = DEFAULT_LANDING_ID
        if (response.agencyUser.Permissions.length > 0 && response.landingId) {
          subaccountId = response.agencyUser.Permissions[0].subAccountId
          landingId = response.landingId
        }
        const redirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
        router.push(redirectUrl)
      }
    } catch (error: any) {
      console.error('Error during login:', error.message)
      if (
        error.message
          .toLowerCase()
          .includes('invalid login credentials'.toLowerCase())
      ) {
        setError('password', { type: 'custom', message: error.message })
      } else if (
        error.message.toLowerCase().includes('user not found'.toLowerCase())
      ) {
        setError('password', { type: 'custom', message: error.message })
      } else {
        setError('password', {
          type: 'custom',
          message: 'Something went wrong.'
        })
      }
    }

    // router.push('/crm/main')
    // const formData = convertToFormData(inputData)
    // const response = await emailLogin(formData)

    // if (response?.error) {
    //   if (response.error.toLowerCase().includes('not confirmed')) {
    //     goToOtp()
    //     resendSignupOTP(inputData.email)
    //   }
    //   setError('password', { type: 'custom', message: response.error })
    // }

    setIsLoading(false)
  }

  return {
    register,
    errors,
    handleSubmit,
    onSubmit,
    isLoading,
    getValues,
    watch
  }
}
