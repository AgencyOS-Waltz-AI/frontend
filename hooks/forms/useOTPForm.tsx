import { emailLogin } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRouter } from 'next/navigation';
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { resendOTP, verifySignUpOTP } from '@/lib/auth-service'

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

    try {
      const response = await verifySignUpOTP({email, otp: token})
      if(response){
        localStorage.setItem('user', JSON.stringify(response))
        const subaccountId = response.agencyUser?.Permissions[0]?.subAccountId || DEFAULT_SUBACCOUNT_ID
        const landingId = response.landingId || DEFAULT_LANDING_ID

        const redirectUrl = `/subaccount/${subaccountId}/landings/${landingId}/landings`
        router.push(redirectUrl)

        if (firstStepData?.isInvitedUser && firstStepData?.agencyId) {
          // Invited users go to the subaccount landings path
          router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
        } else {
          // Regular users go to pricing
          router.push(`/agency/${response?.agencyUser?.agencyId}/pricing`)
        }
      }

      return {...response, success: true}
    } catch (error) {
      setIsLoading(false)
      setError('otp', { type: 'custom', message: error instanceof Error && typeof error.message === 'string'? error.message: "Something went wrong" })
      setIsLoading(false)
      return { success: false }
    }
  }

  const resendSignupOTP = async (email: string) => {
    setIsLoading(true)
    setSuccessMessage('');
    const formData = convertToFormData({ email })

    try {
      const response = await resendOTP(email)
      if(response){
        setSuccessMessage('OTP sent successfully')
      }
      setIsLoading(false)
      
    } catch (error) {
      setIsLoading(false)
      setSuccessMessage('');
      setError('otp', { type: 'custom', message: error instanceof Error && typeof error.message === 'string'? error.message: "Something went wrong" })
    }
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