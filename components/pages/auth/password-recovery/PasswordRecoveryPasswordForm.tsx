'use client'

import Button from '@/components/ui/Button'
import FormInput from '@/components/ui/Forms/FormInput'
import { usePasswordRecoveryForm } from '@/hooks/forms/usePasswordRecoveryForm'
import { EyeOff } from 'lucide-react'

// interface IPasswordRecoveryPasswordFormProps {}

const PasswordRecoveryPasswordForm = () =>
  // {}:  IPasswordRecoveryPasswordFormProps
  {
    const { register, errors, onSubmit, handleSubmit, isLoading } =
      usePasswordRecoveryForm()

    return (
      <form onSubmit={handleSubmit(onSubmit)} className='mt-12'>
        <FormInput
          type='password'
          variant='black'
          placeholder='Enter Password'
          label='PASSWORD'
          id='passwordRecovery-form-newPassword'
          labelClassName='text-ui-black'
          icon={EyeOff}
          {...register('newPassword')}
          error={errors.newPassword?.message}
          disabled={isLoading}
        />
        <FormInput
          type='password'
          variant='black'
          placeholder='Enter Password'
          label='CONFIRM NEW PASSWORD'
          id='passwordRecovery-form-confirmNewPassword'
          labelClassName='text-ui-black'
          wrapperClassName='mt-5'
          icon={EyeOff}
          {...register('confirmNewPassword')}
          error={errors.confirmNewPassword?.message}
          disabled={isLoading}
        />
        <p className='mt-5 text-sm text-[#344054]'>
          Password must contain at least 8 characters, including a number and a
          special character
        </p>
        <Button
          type='submit'
          variant='black'
          size='black'
          className='mt-10 w-full'
          disabled={isLoading}
        >
          Reset Password
        </Button>
      </form>
    )
  }

export default PasswordRecoveryPasswordForm
