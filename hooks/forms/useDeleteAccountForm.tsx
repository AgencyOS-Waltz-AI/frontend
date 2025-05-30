// useDeleteAccountConfirmForm.ts
import { FieldValues, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { deleteUser } from '@/lib/user-service'
// import { deleteUser } from '@/app/(main)/agency/(auth)/actions'

export const DeleteAccountConfirmSchema = z.object({
  confirm: z.string().refine(val => val === 'DELETE', {
    message: 'To confirm this, type “DELETE”'
  })
})

export const DeletionReasonFormSchema = z
  .object({
    reasonOfDeletion: z.preprocess(
      val => (typeof val === 'string' ? val : ''),
      z.string().min(1, { message: 'Reason of deletion is required' })
    ),
    otherReason: z
      .preprocess(val => (typeof val === 'string' ? val : ''), z.string())
      .optional()
  })
  .superRefine((data, ctx) => {
    if (
      data.reasonOfDeletion === 'Other' &&
      (!data.otherReason || data.otherReason.trim() === '')
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Please specify the reason',
        path: ['otherReason']
      })
    }
  })

export const useDeleteAccountConfirmForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(DeleteAccountConfirmSchema)
  })

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting
  }
}

export const useDeletionReasonForm = (
  email: string,
  successCb: () => void,
  errorCb: (error: string) => void
) => {
  const {
    register,
    control,
    formState: { errors, isSubmitting },
    handleSubmit
  } = useForm({
    resolver: zodResolver(DeletionReasonFormSchema)
  })

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const onSubmit = async (data: FieldValues) => {
    try {
      setIsLoading(true)
      const reasonOfDeletion =
        data.reasonOfDeletion === 'Other'
          ? `Other: ${data.otherReason}`
          : data.reasonOfDeletion
      const response = await deleteUser(email, reasonOfDeletion)
      if (response.success) {
        successCb()
      }
    } catch (error) {
      console.log(error)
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
