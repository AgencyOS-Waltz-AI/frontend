import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { employeeValues } from './useSignupForm'
import { useState } from 'react'
import { sendContactUsData } from '@/lib/services'

const phoneRegex = /^\+?[1-9]\d{0,14}$/

export const ContactUsFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email' }),
  firstName: z
    .string()
    .min(1, { message: 'First name is required' })
    .max(50, { message: 'First name cannot exceed 50 characters' }),
  lastName: z
    .string()
    .min(1, { message: 'Last name is required' })
    .max(50, { message: 'Last name cannot exceed 50 characters' }),
  phoneNumber: z
    .string()
    .min(6, { message: 'Phone number is required' })
    .regex(phoneRegex, { message: 'Invalid phone number format' }),
  companyName: z
    .string()
    .max(100, {
      message: 'Company name cannot exceed more than 100 characters'
    })
    .optional(),
  employees: z
    .enum(employeeValues, {
      errorMap: () => ({ message: 'Please select a valid number of employees' })
    })
    .optional(),
  country: z.string().min(1, { message: 'Select a country' }).optional(),
  roleInCompany: z
    .string()
    .max(100, {
      message: 'Role cannot exceed more than 100 characters'
    })
    .optional(),
  message: z
    .string()
    .max(1000, { message: 'Message cannot exceed more than 100 characters' })
})

export type IContactUsFormData = z.infer<typeof ContactUsFormSchema>

export const useContactUsForm = (
  userId: string,
  successCb: () => void,
  errorCb: (error: string) => void
) => {
  const {
    register,
    control,
    formState: { errors, isSubmitting },
    handleSubmit
  } = useForm<IContactUsFormData>({
    resolver: zodResolver(ContactUsFormSchema)
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onSubmit = async (data: IContactUsFormData) => {
    try {
      setIsLoading(true)
      await sendContactUsData(userId, data)
      successCb()
    } catch (error) {
      // console.log(error)
      errorCb(error as string)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    register,
    control,
    errors,
    isSubmitting,
    handleSubmit,
    onSubmit,
    isLoading
  }
}
