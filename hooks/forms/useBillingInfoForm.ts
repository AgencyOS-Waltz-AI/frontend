import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

export const billingInfoFormSchema = z.object({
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
  zip: z
    .string()
    .min(3, 'ZIP/Postal code is too short')
    .max(10, 'ZIP/Postal code is too long')
    .regex(/^[A-Z0-9\s-]+$/i, 'Invalid ZIP/Postal code format'),
  country: z
    .string()
    .min(2, 'Country name is too short')
    .max(56, 'Country name is too long')
    .regex(
      /^[a-zA-Z\s-']+$/,
      'Country can only contain letters, spaces, hyphens and apostrophes'
    ),
  streetAddress: z
    .string()
    .min(5, 'Street address is too short')
    .max(100, 'Street address cannot exceed 100 characters')
    .regex(
      /^[a-zA-Z0-9\s,.-]+$/i,
      'Street address contains invalid characters'
    ),
  streetAddress2: z
    .string()
    .max(100, 'Additional address info cannot exceed 100 characters')
    .regex(/^[a-zA-Z0-9\s,.-]*$/i, 'Address contains invalid characters')
    .optional(),
  state: z
    .string()
    .min(2, 'State/Province name is too short')
    .max(50, 'State/Province name is too long')
    .regex(
      /^[a-zA-Z\s-']+$/,
      'State/Province can only contain letters, spaces, hyphens and apostrophes'
    ),
  city: z
    .string()
    .min(2, 'City name is too short')
    .max(50, 'City name is too long')
    .regex(
      /^[a-zA-Z\s-']+$/,
      'City can only contain letters, spaces, hyphens and apostrophes'
    )
})

export type BillingInfoFormData = z.infer<typeof billingInfoFormSchema>

export const useBillingInfoForm = (defaultValues: BillingInfoFormData) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset
  } = useForm<BillingInfoFormData>({
    resolver: zodResolver(billingInfoFormSchema),
    defaultValues
  })

  const onSubmit = (cb: (data: BillingInfoFormData) => void) => {
    return handleSubmit((inputData: BillingInfoFormData) => {
      cb(inputData)
    })
  }

  return {
    register,
    errors,
    onSubmit,
    reset
  }
}
