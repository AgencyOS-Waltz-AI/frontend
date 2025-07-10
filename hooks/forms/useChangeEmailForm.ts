// import { updateEmail } from '@/lib/queries'
import { updateEmail } from '@/lib/auth-service'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

export const changeEmailFormSchema = z.object({
  newEmail: z.string().email({ message: 'Enter a valid email' }),
  currentPassword: z
    .string()
    .min(6, 'Password length should be at least 6 characters')
})

export type ChangeEmailFormData = z.infer<typeof changeEmailFormSchema>

export const useChangeEmailForm = (
  successCb: () => void,
  errorCb: (error: string) => void
) => {
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    watch,
    reset
  } = useForm({
    values: {
      newEmail: '',
      currentPassword: ''
    },
    resolver: zodResolver(changeEmailFormSchema)
  })

  const [isLoading, setIsLoading] = useState(false)

  const onSubmit = async (data: FieldValues) => {
    try {
      setIsLoading(true)
      const response = await updateEmail(data.newEmail, data.currentPassword)

      if (response.success) {
        successCb()
      } else {
        errorCb(response.error || 'Error updating email')
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    register,
    errors,
    isSubmitting,
    isLoading,
    handleSubmit,
    onSubmit,
    watch,
    reset
  }
}
