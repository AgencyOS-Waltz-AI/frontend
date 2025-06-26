import React from 'react'
import { useInviteTeamForm } from '@/hooks/forms/useInviteMemberForm'
import FormInput from '@/components/ui/Forms/FormInput'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { useParams } from 'next/navigation'
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '@/utils/constants'
import EmailListTable from './EmailListTable'
import FormSelect from '@/components/ui/Forms/FormSelect'
import { Control, FieldValues } from 'react-hook-form'
import { useToast } from '@/hooks/use-toast'

const roleOptions = [
  { value: 'SUBACCOUNT_USER', text: 'User' },
  { value: 'AGENCY_ADMIN', text: 'Admin' },
  { value: 'SUBACCOUNT_GUEST', text: 'Guest' },
  { value: 'AGENCY_OWNER', text: 'Owner' }
]

const InviteTeamMembers: React.FC = () => {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  // const agencyId = params.agencyId as string
  const subaccountId = (params.subaccountId as string) || DEFAULT_SUBACCOUNT_ID
  const landingId = (params.landingId as string) || DEFAULT_LANDING_ID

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
    handleSkip,
    isSkipping,
    isNavigating
  } = useInviteTeamForm()

  // Show toast notifications for success/error messages
  React.useEffect(() => {
    if (successMessage) {
      toast({
        title: "Success",
        description: successMessage,
        variant: "success",
      })
    }
  }, [successMessage, toast])

  React.useEffect(() => {
    if (errors.root?.message) {
      toast({
        title: "Error",
        description: errors.root.message,
        variant: "destructive",
      })
    }
  }, [errors.root?.message, toast])

  return (
    <div className='w-full px-[26px] sm:mt-0 sm:max-w-[47%] sm:px-0'>
      <div className='mb-8'>
        <h1 className='font-figtree mb-2 text-[32px] font-semibold leading-[40px] text-[#101928]'>
          Invite Team members to your workspace
        </h1>
        <p className='font-inter text-[16px] font-normal leading-[24px] text-[#404040]'>
          Input your team members email and send an invite to them to join your
          workspace
        </p>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex w-full flex-1 flex-col'
      >
        <div className='mb-4'>
          <h3 className='mb-2 text-lg font-medium'>Join your workspace</h3>

          {/* Display added emails as rows */}
          <EmailListTable
            emails={emails}
            onEdit={handleEditEmail}
            onRemove={handleRemoveEmail}
            disabled={isLoading || isSkipping || isNavigating}
          />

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
              disabled={isLoading || isSkipping || isNavigating}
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
              disabled={isLoading || isSkipping || isNavigating}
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
                disabled={isLoading || isSkipping || isNavigating}
                placeholder='Select role'
                isMulti={false}
                selectionStyle='radio'
              />
            </div>
          </div>
        </div>

        <button
          type='button'
          onClick={handleAddNewEmail}
          className={`my-4 flex items-center gap-2 ${
            !currentEmail || !currentName || !currentRole || isLoading || isSkipping || isNavigating
              ? 'cursor-not-allowed text-gray-400 opacity-50'
              : 'text-[#FE6434]'
          }`}
          disabled={isLoading || isSkipping || isNavigating || !currentEmail || !currentName || !currentRole}
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
          >
            <path
              d='M12 4V20'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
            <path
              d='M4 12H20'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
          Add New
        </button>
        
        {/* Display form errors */}
        {errors.emails && (
          <p className='mt-1 text-sm text-red-500'>
            {typeof errors.emails === 'string' 
              ? errors.emails 
              : errors.emails.message || 'Please check your email entries'}
          </p>
        )}

        <div className='mt-4 space-y-4'>
          <Button
            variant='orange'
            size='primary'
            className='mt-7 w-full'
            type='submit'
            disabled={
              isLoading ||
              isSkipping ||
              isNavigating ||
              (emails.length === 0 &&
                (!currentEmail || !currentName || !currentRole))
            }
          >
            {isLoading ? 'Sending invites...' : isNavigating ? 'Redirecting...' : 'Invite'}
          </Button>
          
          <Button
            variant='secondary'
            size='primary'
            className='w-full'
            type='button'
            disabled={isLoading || isSkipping || isNavigating}
            onClick={handleSkip}
          >
            {isSkipping || isNavigating ? 'Redirecting...' : 'Skip'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default InviteTeamMembers
