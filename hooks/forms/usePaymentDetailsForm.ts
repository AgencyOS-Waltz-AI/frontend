import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'

export const paymentDetailsFormSchema = z.object({
  email: z.string().email({ message: 'Enter a valid email address' }),
  cardholderName: z
    .string()
    .min(2, { message: 'Cardholder name must be at least 2 characters long' })
    .max(50, { message: 'Cardholder name must be less than 50 characters' })
    .regex(/^(?!.* {2,})[\p{L}\s'-]+$/u, {
      message:
        'Cardholder name can only contain letters, spaces, hyphens, or apostrophes and should not have consecutive spaces.'
    }),
  country: z.string().min(1, { message: 'Select a country' }),
  cardNumberComplete: z.boolean().refine(val => val === true, {
    message: 'Card number is incomplete or invalid'
  }),
  cardExpiryComplete: z.boolean().refine(val => val === true, {
    message: 'Card expiry is incomplete or invalid'
  }),
  cardCvcComplete: z.boolean().refine(val => val === true, {
    message: 'Card CVC is incomplete or invalid'
  })
})

export const usePaymentDetailsForm = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
    setError,
    clearErrors,
    setValue
  } = useForm({
    resolver: zodResolver(paymentDetailsFormSchema),
    defaultValues: {
      email: '',
      cardholderName: '',
      country: '',
      cardNumberComplete: false,
      cardExpiryComplete: false,
      cardCvcComplete: false
    }
  })

  const onSubmit = (cb: (data: FieldValues) => void) => {
    return handleSubmit((inputData: FieldValues) => {
      cb(inputData)
    })
  }

  return {
    register,
    errors,
    onSubmit,
    control,
    setError,
    clearErrors,
    setValue
  }
}
