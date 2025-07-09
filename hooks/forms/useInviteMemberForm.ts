'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { inviteTeamMembers } from '@/lib/invitations-service'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import { EmailItem } from '@/components/pages/auth/EmailListTable'
import { useToast } from '@/hooks/use-toast'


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
  invitations?: { email: string; fullName: string; roleName: string }[]
}

export const useInviteTeamForm = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isSkipping, setIsSkipping] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string>('')
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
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
      currentRole: 'SUBACCOUNT_USER'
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
      currentRole: 'SUBACCOUNT_USER'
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
    // Construct the invitations array
    const invitations = []

    // Add the additional emails (if any)
    if (Array.isArray(data.emails)) {
      data.emails.forEach(item => {
        if (item.email?.trim()) {
          invitations.push({
            email: item.email.trim(),
            full_name: item.name?.trim() || '',
            roleName: item.role || 'SUBACCOUNT_USER'
          })
        }
      })
    }

    // Add the current user if they exist
    if (data.currentEmail?.trim()) {
      invitations.push({
        email: data.currentEmail.trim(),
        full_name: data.currentName?.trim() || '',
        roleName: data.currentRole || 'AGENCY_ADMIN'
      })
    }

    // Don't proceed if no invitations
    if (invitations.length === 0) {
      setError('root', {
        type: 'manual',
        message: 'Please add at least one email to invite'
      })
      return
    }

    setIsLoading(true)

    try {
      const result = await inviteTeamMembers(invitations)
      // console.log('📧 Invitation result:', result)
      // console.log('📧 Result type:', typeof result)
      // console.log('📧 Result.success:', result?.success)
      // console.log('📧 Result.successfulInvites:', result?.successfulInvites)
      // console.log('📧 Result.failedInvites:', result?.failedInvites)

      // Check if we have a valid result
      if (!result) {
        throw new Error('No response from server')
      }

      // Handle successful invitations (check for success field or successful invites)
      const hasSuccessfulInvites = result.successfulInvites && result.successfulInvites.length > 0
      const isOverallSuccess = result.success === true || (result.success !== false && hasSuccessfulInvites)
      
      // console.log('📧 hasSuccessfulInvites:', hasSuccessfulInvites)
      // console.log('📧 isOverallSuccess:', isOverallSuccess)

      if (isOverallSuccess) {
        const successCount = result.successfulInvites?.length || invitations.length
        setSuccessMessage(
          successCount === 1 
            ? 'Invitation sent successfully!' 
            : `${successCount} invitations sent successfully!`
        )
        // Get user data safely for redirect
        const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null
        let subaccountId = DEFAULT_SUBACCOUNT_ID
        let landingId = DEFAULT_LANDING_ID

        if (userData) {
          try {
            const user = JSON.parse(userData)
            // Safely access user properties with fallbacks
            const permissions = user?.agencyUser?.Permissions
            if (permissions && Array.isArray(permissions) && permissions.length > 0) {
              subaccountId = permissions[0]?.subAccountId || DEFAULT_SUBACCOUNT_ID
            } else {
              subaccountId = user?.subaccountId || DEFAULT_SUBACCOUNT_ID
            }
            landingId = user?.landingId || DEFAULT_LANDING_ID
          } catch (error) {
            console.error('Error parsing user data for invite redirect:', error)
            // Use defaults if parsing fails
          }
        }

        // Use result data if available, otherwise use extracted user data
        const finalSubaccountId = result?.subaccountId || subaccountId
        const finalLandingId = result?.landingId || landingId

        setTimeout(() => {
          router.push(
            `/subaccount/${finalSubaccountId}/landings/${finalLandingId}/landings`
          )
        }, 1500)
        return
      }

      // Handle failed invitations
      if (result.failedInvites && result.failedInvites.length > 0) {
        // Show errors for specific failed invites
        result.failedInvites.forEach(
          (
            invite: { success: boolean; email: string; error?: string },
            index: number
          ) => {
            if (!invite.success && invite.error) {
              setError(`emails.${index}.email`, {
                type: 'manual',
                message: invite.error
              })
            }
          }
        )
        
        // Set overall error message
        const failedCount = result.failedInvites.length
        setError('root', {
          type: 'manual',
          message: `${failedCount} invitation(s) failed to send`
        })

        toast({
          title: 'Error',
          description: result.failedInvites[0].error, 
          variant: 'destructive',    
        })

      } else {
        // Generic failure message
        setError('root', {
          type: 'manual',
          message: result?.error || 'Failed to send invitations'
        })
        
        toast({
          title: 'Error',
          description: result?.error || 'Failed to send invitations', 
          variant: 'destructive',    
        })
      }
    } catch (error) {
      console.error('Error inviting team members:', error)
      setError('root', {
        type: 'manual',
        message:
          error instanceof Error
            ? error.message
            : 'An unexpected error occurred while sending invitations'
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle skip functionality - redirect without inviting anyone
  const handleSkip = () => {
    setIsSkipping(true)
    setSuccessMessage('Skipping team invitations...')

    // Get user's actual subaccount and landing IDs safely
    const userData = typeof window !== 'undefined' ? localStorage.getItem('user') : null
    let subaccountId = DEFAULT_SUBACCOUNT_ID
    let landingId = DEFAULT_LANDING_ID

    if (userData) {
      try {
        const user = JSON.parse(userData)
        // Safely access user properties with fallbacks
        const permissions = user?.agencyUser?.Permissions
        if (permissions && Array.isArray(permissions) && permissions.length > 0) {
          subaccountId = permissions[0]?.subAccountId || DEFAULT_SUBACCOUNT_ID
        } else {
          subaccountId = user?.subaccountId || DEFAULT_SUBACCOUNT_ID
        }
        landingId = user?.landingId || DEFAULT_LANDING_ID
      } catch (error) {
        console.error('Error parsing user data for skip redirect:', error)
        // Use defaults if parsing fails
      }
    }

    // Redirect to main app immediately
    setTimeout(() => {
      router.push(`/subaccount/${subaccountId}/landings/${landingId}/landings`)
    }, 500)
  }

  return {
    register,
    handleSubmit,
    errors,
    isLoading,
    isSkipping,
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
