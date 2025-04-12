import { zodResolver } from '@hookform/resolvers/zod'
import { FieldValues, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useState } from 'react'
import { provideSubscriptionCancellationReason } from '@/lib/services'

export const CancelSubscriptionSuccessFormSchema = z.object({
  reasonOfCancelation: z.preprocess(
    val => (typeof val === 'string' ? val : ''),
    z.string().min(1, { message: 'Reason of deletion is required' })
  )
})

export const useCancelSubscriptionSuccessForm = (
  subscriptionId: string,
  successCb: () => void,
  errorCb: (error: string) => void
) => {
  const {
    register,
    control,
    formState: { errors },
    handleSubmit
  } = useForm({
    resolver: zodResolver(CancelSubscriptionSuccessFormSchema)
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onSubmit = async (data: FieldValues) => {
    try {
      setIsLoading(true)
      if (subscriptionId) {
        await provideSubscriptionCancellationReason(
          subscriptionId,
          data.reasonOfCancelation
        )
      }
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
    handleSubmit,
    onSubmit,
    isLoading
  }
}
