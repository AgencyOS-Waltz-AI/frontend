'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { inviteTeamMembers } from '@/lib/auth-service'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { EmailItem } from '@/components/pages/auth/EmailListTable'

// Define the schema for the form
const inviteTeamSchema = z.object({
  currentEmail: z.string().email('Please enter a valid email').optional(),
  currentName: z.string().min(1, 'Name is required').optional(),
  currentRole: z.string().min(1, 'Role is required').optional(),
  emails: z.array(
    z.object({
      id: z.number(),
      email: z.string().email('Please enter a valid email'),
      name: z.string().min(1, 'Name is required'),
      role: z.string().min(1, 'Role is required')
    })
  )
})

type InviteTeamFormData = z.infer<typeof inviteTeamSchema>

// Define the expected return type from inviteTeamMembers
interface InviteTeamResponse {
  success: boolean
  error?: string
  failedInvites?: { success: boolean; email: string; error?: string }[]
  agencyId?: string
  subaccountId?: string
  landingId?: string
}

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
    setError,
    control,
    reset,
    trigger
  } = useForm<InviteTeamFormData>({
    resolver: zodResolver(inviteTeamSchema),
    defaultValues: {
      emails: [],
      currentEmail: '',
      currentName: '',
      currentRole: 'Admin'
    }
  })

  const emails = watch('emails')
  const currentEmail = watch('currentEmail')
  const currentName = watch('currentName')
  const currentRole = watch('currentRole')

  const handleAddNewEmail = async () => {
    // Validate current inputs before adding
    const isValid = await trigger([
      'currentEmail',
      'currentName',
      'currentRole'
    ])

    if (!isValid || !currentEmail || !currentName || !currentRole) {
      return
    }

    // Add current inputs to emails array
    setValue('emails', [
      ...emails,
      {
        id: emails.length + 1,
        email: currentEmail,
        name: currentName,
        role: currentRole
      }
    ])

    // Clear current inputs
    reset({
      ...watch(),
      currentEmail: '',
      currentName: '',
      currentRole: 'Admin'
    })
  }

  const handleRemoveEmail = (id: number) => {
    setValue(
      'emails',
      emails.filter(email => email.id !== id)
    )
  }

  const handleEditEmail = (email: EmailItem) => {
    // Set current inputs to the selected email
    setValue('currentEmail', email.email)
    setValue('currentName', email.name)
    setValue('currentRole', email.role)

    // Remove from emails array
    handleRemoveEmail(email.id)
  }

  const onSubmit = async (data: InviteTeamFormData) => {
    // Create email list from form data (simplified for FastAPI backend)
    const emailList = data.emails.map(item => item.email).filter(email => email.trim())

    // Add current email if it exists
    if (data.currentEmail?.trim()) {
      emailList.push(data.currentEmail.trim())
    }

    // Don't proceed if no emails to invite
    if (emailList.length === 0) {
      setError('root', {
        type: 'manual',
        message: 'Please add at least one email to invite'
      })
      return
    }

    setIsLoading(true)
    try {
      const result = (await inviteTeamMembers(emailList)) as InviteTeamResponse
      
      if (!result.success) {
        setError('root', {
          type: 'manual',
          message: result.error || 'Failed to send invitations'
        })

        // Handle specific failed invites
        if (result.failedInvites) {
          result.failedInvites.forEach((invite, index) => {
            if (!invite.success && invite.error) {
              setError(`emails.${index}.email`, {
                type: 'manual',
                message: invite.error
              })
            }
          })
        }
        return
      }

      // Success - show message and redirect to main app
      setSuccessMessage('Invitations sent successfully!')
      
      // Use subaccountId and landingId from result, with fallbacks
      const subaccountId = result.subaccountId || DEFAULT_SUBACCOUNT_ID
      const landingId = result.landingId || DEFAULT_LANDING_ID

      // Redirect to main app after brief success message display
      setTimeout(() => {
        router.push(
          `/subaccount/${subaccountId}/landings/${landingId}/landings`
        )
      }, 1500) // Slightly longer to show success message
    } catch (error) {
      console.error('Error inviting team members:', error)

      const errorMessage = error instanceof Error 
        ? error.message 
        : 'An unexpected error occurred while sending invitations'

      setError('root', {
        type: 'manual',
        message: errorMessage
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle skip functionality - redirect without inviting anyone
  const handleSkip = () => {
    setIsLoading(true)
    
    // Get user data from localStorage to determine redirect
    const userData = localStorage.getItem('user')
    let subaccountId = DEFAULT_SUBACCOUNT_ID
    let landingId = DEFAULT_LANDING_ID

    if (userData) {
      try {
        const user = JSON.parse(userData)
        if (user.agencyUser?.Permissions?.[0]?.subAccountId) {
          subaccountId = user.agencyUser.Permissions[0].subAccountId
        }
        // Try to get landingId from user data if available
        if (user.landingId) {
          landingId = user.landingId
        }
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }

    // Redirect to main app
    router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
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
    successMessage,
    handleEditEmail,
    handleRemoveEmail,
    currentEmail,
    currentName,
    currentRole,
    control,
    handleSkip
  }
}
