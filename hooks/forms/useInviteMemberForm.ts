'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { inviteTeamMembers } from '@/app/(main)/agency/(auth)/actions'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'

const inviteTeamSchema = z.object({
  emails: z.array(
    z.object({
      id: z.number(),
      email: z.string().email('Please enter a valid email')
    })
  )
})

type InviteTeamFormData = z.infer<typeof inviteTeamSchema>

export const useInviteTeamForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string>('')
  const router = useRouter()
  const params = useParams()
  const agencyId = params.agencyId as string

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    setError
  } = useForm<InviteTeamFormData>({
    resolver: zodResolver(inviteTeamSchema),
    defaultValues: {
      emails: [{ id: 1, email: '' }]
    }
  })

  const emails = watch('emails')

  const handleAddNewEmail = () => {
    setValue('emails', [...emails, { id: emails.length + 1, email: '' }])
  }

  const onSubmit = async (data: InviteTeamFormData) => {
    setIsLoading(true)
    try {
      const result = await inviteTeamMembers(data, agencyId)
      if (!result.success) {
        setError('root', {
          type: 'manual',
          message: result.error || 'Failed to send invitations'
        })

        // For specific email errors
        result.failedInvites?.forEach((invite, index) => {
          if ('error' in invite) {
            setError(`emails.${index}.email`, {
              type: 'manual',
              message: `${invite.error}`
            })
          }
        })
        return
      }

      setSuccessMessage('Invitations sent successfully!')
      setValue('emails', [{ id: 1, email: '' }])

      setTimeout(() => {
        router.push(`/agency/${result?.agencyId}/dashboard`)
      }, 1000)
    } catch (error) {
      setError('root', {
        type: 'manual',
        message:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return {
    register,
    handleSubmit,
    errors,
    isLoading,
    emails,
    handleAddNewEmail,
    onSubmit,
    setError,
    successMessage
  }
}
