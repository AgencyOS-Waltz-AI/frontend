'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { employeeValues, industryValues } from './useSignupForm'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp'
]

export const accountSettingsFormSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name cannot exceed 50 characters')
    .regex(
      /^[a-zA-Z\s-']+$/,
      'First name can only contain letters, spaces, hyphens and apostrophes'
    ),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name cannot exceed 50 characters')
    .regex(
      /^[a-zA-Z\s-']+$/,
      'Last name can only contain letters, spaces, hyphens and apostrophes'
    ),
  avatar: z
    .any()
    .refine(
      file => file.size <= MAX_FILE_SIZE,
      'File size must be less than 5MB'
    )
    .refine(
      file => ACCEPTED_IMAGE_TYPES.includes(file.type),
      'Only .jpg, .jpeg, .png, .gif and .webp formats are supported'
    )
    .optional()
})

export const companySettingsFormSchema = z.object({
  companyName: z
    .string()
    .min(1, { message: 'Company name is required' })
    .max(100, {
      message: 'Company name cannot exceed more than 100 characters'
    }),
  industry: z.enum(industryValues, {
    errorMap: () => ({ message: 'Please select a valid industry' })
  }),
  employees: z.enum(employeeValues, {
    errorMap: () => ({ message: 'Please select a valid number of employees' })
  })
})

export type AccountSettingsFormData = z.infer<typeof accountSettingsFormSchema>

export type CompanySettingsFormData = z.infer<typeof companySettingsFormSchema>

export const useAccountSettingsForm = (
  defaultValues: AccountSettingsFormData
) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<AccountSettingsFormData>({
    resolver: zodResolver(accountSettingsFormSchema),
    defaultValues
  })

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  return {
    register,
    onSubmit,
    setValue,
    errors
  }
}

export const useCompanySettingsForm = (
  defaultValues: CompanySettingsFormData
) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
    reset
  } = useForm<CompanySettingsFormData>({
    resolver: zodResolver(companySettingsFormSchema),
    defaultValues
  })

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  return { register, control, handleSubmit, onSubmit, errors, reset }
}
