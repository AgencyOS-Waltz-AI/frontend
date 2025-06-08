'use client'

import Modal from '@/components/shared/Modal'
import Button from '@/components/ui/Button'
import FormError from '@/components/ui/Forms/FormError'
import FormInput from '@/components/ui/Forms/FormInput'
import FormRadioGroup from '@/components/ui/Forms/FormRadioGroup'
import { useSettings } from '@/context/settings-context/SettingsContext'
import { reasonsOfDeletion } from '@/utils/constants'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import {
  useDeletionReasonForm,
  useDeleteAccountConfirmForm
} from '@/hooks/forms/useDeleteAccountForm'

interface IModalDeleteAccountProps {
  onClose: () => void
}

const ModalDeleteAccount: React.FC<IModalDeleteAccountProps> = ({
  onClose
}: IModalDeleteAccountProps) => {
  const { toast } = useToast()
  const { settingsState } = useSettings()
  const { email } = settingsState.user.data
  const [isFirstStepVisible, setFirstStepVisible] = useState<boolean>(true)

  const successCb = () => {
    window.location.href = '/account-deleted'
  }

  const errorCb = (error: string) => {
    // console.log(`Failed to delete account, error: ${error}`)
    toast({
      variant: 'destructive',
      description: 'Failed to delete account',
      duration: 3000
    })
  }

  const {
    register: registerConfirm,
    handleSubmit: handleSubmitConfirm,
    errors: errorsConfirm
  } = useDeleteAccountConfirmForm()

  const {
    register: registerReason,
    control,
    errors: errorsReason,
    handleSubmit,
    onSubmit,
    isLoading
  } = useDeletionReasonForm(email, successCb, errorCb)

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isFirstStepVisible) {
      handleSubmitConfirm(() => {
        setFirstStepVisible(false)
      })()
    } else {
      handleSubmit(onSubmit)()
    }
  }

  const renderFirstStep = () => (
    <FormInput
      type='text'
      placeholder='DELETE'
      label='To confirm this, type “DELETE”'
      id='passwordRecovery-form-email'
      wrapperClassName='mt-6'
      variant='plain'
      autoComplete={false}
      labelClassName='text-ui-grey-900 font-normal'
      className='border-gray-200 focus:border-ui-black [&>span]:text-sm'
      {...registerConfirm('confirm')}
      error={errorsConfirm.confirm?.message}
    />
  )

  const renderSecondStep = () => (
    <>
      <FormRadioGroup
        id='modalDeleteAccount-reason-radios'
        options={reasonsOfDeletion}
        control={control}
        name='reasonOfDeletion'
        label='Select reason for deletion'
        error={errorsReason.reasonOfDeletion?.message}
        wrapperClassName='mt-10'
        labelClassName='text-ui-grey-900 font-semibold text-lg'
        disabled={isLoading}
        register={registerReason}
      />
      {errorsReason.otherReason?.message && (
        <FormError
          wrapperClassName='mt-2'
          text={errorsReason.otherReason?.message}
        />
      )}
    </>
  )

  const renderButton = () =>
    isFirstStepVisible ? (
      <Button variant='oppositeDanger' size='plain'>
        Delete Account
      </Button>
    ) : (
      <Button
        variant='plainOrange'
        size='plain'
        disabled={isLoading}
      >
        {isLoading ? 'Submitting...' : 'Submit'}
      </Button>
    )

  return (
    <Modal headerClassName='!mb-4' onClose={onClose} title={'Delete Account'}>
      <form onSubmit={handleSubmitForm}>
        <p className='text-sm text-neutral-700'>
          Sad news! Deleting your account will remove all of your information
          from Waltz. <br />
          This action can not be undone.
        </p>
        {isFirstStepVisible ? renderFirstStep() : renderSecondStep()}
        <div className='flex items-center justify-end gap-4 mt-5'>
          <Button
            onClick={onClose}
            variant='plainOrangeOutlined'
            className='w-full max-w-[110px]'
            size='plain'
            disabled={isLoading}
          >
            Cancel
          </Button>
          {renderButton()}
        </div>
      </form>
    </Modal>
  )
}

export default ModalDeleteAccount
