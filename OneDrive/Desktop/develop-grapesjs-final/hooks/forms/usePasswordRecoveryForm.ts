// import { convertToFormData } from '@/utils/formDataConverter'
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { passwordSchema } from './useSignupForm'

export const passwordRecoveryEmailFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' })
})

export const passwordRecoveryFormSchema = z
  .object({
    newPassword: passwordSchema,
    confirmNewPassword: passwordSchema
  })
  .refine(data => data.newPassword === data.confirmNewPassword, {
    path: ['confirmNewPassword'],
    message: 'Passwords do not match'
  })

export type PasswordRecoveryEmailFormValues = z.infer<
  typeof passwordRecoveryEmailFormSchema
>

export type PasswordRecoveryFormValues = z.infer<
  typeof passwordRecoveryFormSchema
>

export const usePasswordRecoveryEmailForm = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit
    // setError
  } = useForm({
    resolver: zodResolver(passwordRecoveryEmailFormSchema)
  })

  const onSubmit = async (inputData: FieldValues) => {
    setIsLoading(true)

    // const formData = convertToFormData(inputData)
    // const response = await emailLogin(formData)

    // if (response?.error) {
    //   setError('email', { type: 'custom', message: response.error })
    // }
    console.log(inputData)

    setIsLoading(false)
  }

  return { register, errors, handleSubmit, onSubmit, isLoading }
}

export const usePasswordRecoveryForm = () => {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset
    // setError
  } = useForm({
    resolver: zodResolver(passwordRecoveryFormSchema)
  })

  const onSubmit = async (inputData: FieldValues) => {
    setIsLoading(true)

    // const formData = convertToFormData(inputData)
    // const response = await emailLogin(formData)

    // if (response?.error) {
    //   setError('confirmNewPassword', { type: 'custom', message: response.error })
    // }
    console.log(inputData)

    setIsLoading(false)
  }

  return { isLoading, errors, register, handleSubmit, onSubmit, reset }
}
