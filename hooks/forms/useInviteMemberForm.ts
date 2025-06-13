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
  invitations?: { email: string; fullName: string; roleName: string }[]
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
    // Create invitation list from form data
    const invitationList = data.emails.map(item => ({
      email: item.email,
      fullName: item.name,
      roleName: item.role
    }))

    // Add current invitation if all fields exist
    if (data.currentEmail?.trim() && data.currentName?.trim() && data.currentRole?.trim()) {
      invitationList.push({
        email: data.currentEmail.trim(),
        fullName: data.currentName.trim(),
        roleName: data.currentRole.trim()
      })
    }

    // Don't proceed if no invitations to send
    if (invitationList.length === 0) {
      setError('root', {
        type: 'manual',
        message: 'Please add at least one complete invitation (email, name, and role)'
      })
      return
    }

    setIsLoading(true)
    try {
      const result = (await inviteTeamMembers(invitationList)) as InviteTeamResponse
      
      // Always redirect after processing invitations, whether success or partial failure
      const subaccountId = result.subaccountId || DEFAULT_SUBACCOUNT_ID
      const landingId = result.landingId || DEFAULT_LANDING_ID

      if (!result.success) {
        // Show warning but still redirect
        const successfulInvites = result.invitations?.length || 0
        const failedInvites = result.failedInvites?.length || 0
        
        if (successfulInvites > 0) {
          setSuccessMessage(`${successfulInvites} invitation(s) sent successfully! ${failedInvites} failed.`)
        } else {
          setSuccessMessage('Invitation process completed. Redirecting...')
        }
      } else {
        // Full success
        const inviteCount = result.invitations?.length || invitationList.length
        setSuccessMessage(`${inviteCount} invitation(s) sent successfully!`)
      }

      // Redirect to main app after brief message display
      setTimeout(() => {
        router.push(
          `/subaccount/${subaccountId}/landings/${landingId}/landings`
        )
      }, 1500)
    } catch (error) {
      console.error('Error inviting team members:', error)
      
      // Show error but still redirect after a moment
      setSuccessMessage('There was an error processing invitations. Redirecting...')
      
      setTimeout(() => {
        router.push(
          `/subaccount/${DEFAULT_SUBACCOUNT_ID}/landings/${DEFAULT_LANDING_ID}/landings`
        )
      }, 2000)
    } finally {
      setIsLoading(false)
    }
  }

  // Handle skip functionality - redirect without inviting anyone
  const handleSkip = () => {
    setIsLoading(true)
    setSuccessMessage('Skipping team invitations...')
    
    // Use the same defaults as the invite function
    const subaccountId = DEFAULT_SUBACCOUNT_ID
    const landingId = DEFAULT_LANDING_ID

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
