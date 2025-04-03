import { emailLogin, resendOTP, verifySignUpOTP } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRouter } from 'next/navigation';
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'

export const OTPFormSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be exactly 6 characters' })
})

export type OTPFormValues = z.infer<typeof OTPFormSchema>

// Define the expected response type from verifySignUpOTP
interface VerifyOTPResponse {
  success: boolean;
  error?: string;
  agencyId?: string;
  subaccountId?: string;
  landingId?: string;
  session?: {
    access_token: string;
    refresh_token: string;
  };
}

export const useOTPForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string>('')
  const router = useRouter();

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setError
  } = useForm({
    resolver: zodResolver(OTPFormSchema)
  })

  const onSubmitVerifySignUpOTP = async (email: string, token: string, firstStepData: FieldValues) => {
    setIsLoading(true)

    const response = await verifySignUpOTP(email, token) as VerifyOTPResponse
    if (response?.error) {
      setError('otp', { type: 'custom', message: response.error })
      setIsLoading(false)
      return { success: false }
    }

    if (response?.success) {
      // Use data directly from the response instead of querying Prisma on the client
      const subaccountId = response.subaccountId || DEFAULT_SUBACCOUNT_ID
      const landingId = response.landingId || DEFAULT_LANDING_ID

      if (firstStepData?.isInvitedUser && firstStepData?.agencyId) {
        // Invited users go to the subaccount landings path
        router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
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

    setSuccessMessage('');
    const formData = convertToFormData({ email })
    const response = await resendOTP(email)

    if (response?.error) {
      setSuccessMessage('');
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