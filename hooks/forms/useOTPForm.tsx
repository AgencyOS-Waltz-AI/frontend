import { emailLogin, resendOTP, verifySignUpOTP } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useRouter } from 'next/navigation';
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const OTPFormSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be exactly 6 characters' })
})

export type OTPFormValues = z.infer<typeof OTPFormSchema>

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

    const response = await verifySignUpOTP(email, token)
    if (response?.error) {
      setError('otp', { type: 'custom', message: response.error })
      setIsLoading(false)
      return { success: false }
    }

    if (response?.success) {
      // Fetch user data with AgencyUser and Permissions
      const user = await prisma.user.findUnique({
        where: { email },
        include: {
          AgencyUser: {
            include: {
              Permissions: true
            }
          }
        }
      })

      // Determine subaccountId with proper null/undefined checks
      let subaccountId = DEFAULT_SUBACCOUNT_ID
      if (user && user.AgencyUser && user.AgencyUser.Permissions && user.AgencyUser.Permissions.length > 0) {
        subaccountId = user.AgencyUser.Permissions[0].subAccountId
      }

      // Determine landingId by fetching a landing page for the subaccount
      let landingId = DEFAULT_LANDING_ID
      const landing = await prisma.landing.findFirst({
        where: { subAccountId: subaccountId }
      })
      if (landing) {
        landingId = landing.id
      }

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