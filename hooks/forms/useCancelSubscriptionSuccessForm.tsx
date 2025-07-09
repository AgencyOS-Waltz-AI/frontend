import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { provideSubscriptionCancellationReason } from '@/lib/strip-service'

export const CancelSubscriptionSuccessFormSchema = z
  .object({
    reasonOfCancelation: z
      .string()
      .min(1, { message: 'Please select a reason' }),
    otherReason: z.string().optional()
  })
  .refine(
    data => {
      if (data.reasonOfCancelation === 'other') {
        return data.otherReason && data.otherReason.length > 0
      }
      return true
    },
    {
      message: 'Please specify your reason',
      path: ['otherReason']
    }
  )

export const useCancelSubscriptionSuccessForm = (
  subscriptionId: string,
  successCb: () => void,
  errorCb: (error: string) => void
) => {
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    setValue
  } = useForm({
    resolver: zodResolver(CancelSubscriptionSuccessFormSchema)
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onSubmit = async (data: FieldValues) => {
    try {
      setIsLoading(true)
      if (subscriptionId) {
        const reason =
          data.reasonOfCancelation === 'other'
            ? `Other: ${data.otherReason}`
            : data.reasonOfCancelation
        await provideSubscriptionCancellationReason(subscriptionId, reason)
      }
      successCb()
    } catch (error) {
      console.error(error)
      errorCb(error as string)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    register,
    control,
    errors,
    handleSubmit,
    onSubmit,
    isLoading,
    setValue
  }
}
