import {
  emailLogin,
  resendOTP,
  verifySignUpOTP
} from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRouter } from 'next/navigation'

export const OTPFormSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be exactly 6 characters' })
})

export type OTPFormValues = z.infer<typeof OTPFormSchema>

export const useOTPForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string>('')
  const router = useRouter()

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setError
  } = useForm({
    resolver: zodResolver(OTPFormSchema)
  })

  const onSubmitVerifySignUpOTP = async (
    email: string,
    token: string,
    firstStepData: FieldValues
  ) => {
    setIsLoading(true)

    const response = await verifySignUpOTP(email, token)
    if (response?.error) {
      setError('otp', { type: 'custom', message: response.error })
      setIsLoading(false)
      return { success: false }
    }

    if (response?.success) {
      if (firstStepData?.isInvitedUser && firstStepData?.agencyId) {
        // Invited users go to dashboard
        router.push(`/agency/${firstStepData?.agencyId}/dashboard`)
      } else {
        // Regular users go to pricing
        router.push(`/agency/${response?.agencyId}/pricing`)
      }
    }

    setIsLoading(false)
    return response
  }

  const resendSignupOTP = async (email: string) => {
    setIsLoading(true)

    setSuccessMessage('')
    const formData = convertToFormData({ email })
    const response = await resendOTP(email)

    // const response = await emailLogin(formData, true)
    console.log('response from resendSignupOTP', response)

    if (response?.error) {
      setSuccessMessage('')
      emailLogin(formData)
      setError('otp', { type: 'custom', message: response.error })
    }

    if (response?.success) {
      setSuccessMessage('OTP sent successfully')
    }

    setIsLoading(false)
  }

  return {
    isLoading,
    errors,
    register,
    handleSubmit,
    onSubmitVerifySignUpOTP,
    resendSignupOTP,
    reset,
    successMessage
  }
}
