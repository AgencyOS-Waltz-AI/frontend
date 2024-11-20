import { emailLogin, verifySignUpOTP } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

export const OTPFormSchema = z.object({
  otp: z.string().length(6, { message: 'OTP must be exactly 6 charsacters' })
})

export type OTPFormValues = z.infer<typeof OTPFormSchema>

export const useOTPForm = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    setError
  } = useForm({
    resolver: zodResolver(OTPFormSchema)
  })

  const onSubmitVerifySignUpOTP = async (email: string, token: string) => {
    setIsLoading(true)

    const response = await verifySignUpOTP(email, token)

    if (response?.error) {
      setError('otp', { type: 'custom', message: response.error })
    }

    setIsLoading(false)
  }

  const resendSignupOTP = async (email: string) => {
    setIsLoading(true)

    const formData = convertToFormData({ email })
    const response = await emailLogin(formData, true)

    if (response?.error) {
      emailLogin(formData, true)
      setError('otp', { type: 'custom', message: response.error })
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
    reset
  }
}
