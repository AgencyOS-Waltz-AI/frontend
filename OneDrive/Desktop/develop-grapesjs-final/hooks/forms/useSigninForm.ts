// useSigninForm.ts
import { emailLogin } from '@/app/(main)/agency/(auth)/actions'
import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { useOTPForm } from './useOTPForm'

export const signinFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  password: z
    .string()
    .min(4, 'Password length should be at least 4 characters')
    .max(24, 'Password cannot exceed more than 24 characters')
})

export type SigninFormValues = z.infer<typeof signinFormSchema>

export const useSigninForm = () => {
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

    const formData = convertToFormData(inputData)
    const response = await emailLogin(formData)

    if (response?.error) {
      if (response.error.toLowerCase().includes('not confirmed')) {
        goToOtp()
        resendSignupOTP(inputData.email)
      }
      setError('password', { type: 'custom', message: response.error })
    }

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
