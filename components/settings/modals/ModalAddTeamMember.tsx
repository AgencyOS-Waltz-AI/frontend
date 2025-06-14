'use client'

import React, { useState } from 'react'
import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import { Loader } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { useInviteTeamForm } from '@/hooks/forms/useInviteMemberForm'
import FormInput from '@/components/ui/Forms/FormInput'
import { Control, FieldValues } from 'react-hook-form'
import { z } from 'zod'

interface ModalAddTeamMemberProps {
  onClose: () => void
  onSuccess: () => void
}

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

export default function ModalAddTeamMember({
  onClose,
  onSuccess
}: ModalAddTeamMemberProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const roleOptions = [
    { value: 'SUBACCOUNT_USER', text: 'User' },
    { value: 'AGENCY_ADMIN', text: 'Admin' },
    { value: 'SUBACCOUNT_GUEST', text: 'Guest' },
    { value: 'AGENCY_OWNER', text: 'Owner' }
  ]

  const {
    register,
    handleSubmit,
    errors,
    isLoading,
    emails,
    handleAddNewEmail,
    onSubmit,
    successMessage,
    handleEditEmail,
    handleRemoveEmail,
    currentEmail,
    currentName,
    currentRole,
    control,
    handleSkip
  } = useInviteTeamForm()

  const handleFormSubmit = async (data: InviteTeamFormData) => {
    try {
      await onSubmit(data) // call original submit handler
      onSuccess() // refresh team members
      onClose() // close the modal
    } catch (err) {
      console.error('Error submitting form:', err)
      // Optionally show an error toast here
    }
  }

  return (
    <Modal
      title='Add new member'
      hideHeaderMargin
      className='max-w-[420px] md:max-w-[550px]'
      headerClassName='mb-8'
      onClose={onClose}
    >
      <div className='relative w-full'>
        <p className='font-regular mb-4 break-words text-base text-gray-500'>
          Enter the email address and full name of the person you want to
          invite. They will receive an invitation to join your team and create
          their account.
        </p>
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className='flex w-full flex-1 flex-col'
        >
          <div className='mb-4'>
            {/* Input fields for new email */}
            <div className='space-y-4'>
              <FormInput
                type='email'
                variant='primary'
                placeholder='company@domain.com'
                label='Enter Email Address'
                id='invite-email-current'
                labelClassName='text-ui-black'
                {...register('currentEmail')}
                error={errors.currentEmail?.message}
                disabled={isLoading}
              />

              <FormInput
                type='text'
                variant='primary'
                placeholder='Your Name'
                label='Enter Full Name'
                id='invite-name-current'
                labelClassName='text-ui-black'
                {...register('currentName')}
                error={errors.currentName?.message}
                disabled={isLoading}
              />

              <div>
                <label className='mb-1 block text-sm font-medium text-ui-black'>
                  Role
                </label>
                <FormSelect
                  id='invite-role-current'
                  options={roleOptions}
                  control={control as unknown as Control<FieldValues>}
                  name='currentRole'
                  error={errors.currentRole?.message}
                  labelClassName='text-ui-black'
                  disabled={isLoading}
                  placeholder='Select role'
                  isMulti={false}
                  selectionStyle='radio'
                />
              </div>
            </div>
          </div>
          {errors.emails && (
            <p className='mt-1 text-sm text-red-500'>{errors.emails.message}</p>
          )}

          <div className='mt-4 space-y-4'>
            <div className='flex justify-end gap-3'>
              <Button
                variant='plainOrangeOutlined'
                size='cta'
                onClick={onClose}
                className='w-full max-w-[150px]'
              >
                Cancel
              </Button>
              <Button
                variant='orange'
                size='primary'
                className='w-full max-w-[150px]'
                type='submit'
                disabled={
                  isLoading ||
                  (emails.length === 0 &&
                    (!currentEmail || !currentName || !currentRole))
                }
              >
                {isLoading ? 'Processing...' : 'Invite'}
              </Button>
            </div>

            {successMessage && (
              <p className='mt-4 text-center text-green-600'>
                {successMessage}
              </p>
            )}
          </div>
        </form>
      </div>
    </Modal>
  )
}
