'use client'

import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { usePasswordRecoveryEmailForm } from '@/hooks/forms/usePasswordRecoveryForm'
import { Mail } from 'lucide-react'

interface IPasswordRecoveryEmailFormProps {
  handleGoToOTP: () => void
}

const PasswordRecoveryEmailForm = ({
  handleGoToOTP
}: IPasswordRecoveryEmailFormProps) => {
  const {
    register,
    errors,
    //  onSubmit,
    handleSubmit,
    isLoading
  } = usePasswordRecoveryEmailForm()

  return (
    <form onSubmit={handleSubmit(handleGoToOTP)} className='mt-12'>
      <FormInput
        type='email'
        variant='black'
        placeholder='Enter Email'
        label='EMAIL ADDRESS'
        id='passwordRecovery-form-email'
        labelClassName='text-ui-black'
        icon={Mail}
        {...register('email')}
        error={errors.email?.message}
        disabled={isLoading}
      />
      <Button
        type='submit'
        variant='black'
        size='black'
        className='mt-7 w-full'
        disabled={isLoading}
      >
        Next
      </Button>
    </form>
  )
}

export default PasswordRecoveryEmailForm
